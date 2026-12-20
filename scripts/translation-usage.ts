/** Daily Codex accounting is local to this user, shared by all worktrees. */
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { comparable, identify, measure, rollouts, summarize, total, type Run } from './lib/translation-usage.ts';

const home = process.env.CODEX_HOME || join(homedir(), '.codex');
const dir = join(process.env.XDG_STATE_HOME || join(homedir(), '.local/state'), 'gitlab-handbook-ja/translation-usage');

function save(run: Run) {
  if (!/^[a-f0-9-]{36}$/.test(run.turn)) throw new Error('ターン ID が不正です');
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const name = join(dir, run.turn + '.json');
  const tmp = name + '.' + process.pid;
  writeFileSync(tmp, JSON.stringify(run, null, 2) + '\n', { mode: 0o600, flag: 'wx' });
  renameSync(tmp, name);
}

function count(value: string | undefined, flag: string) {
  if (value === undefined || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new Error(`--${flag} に件数を指定してください`);
  }
  return Number(value);
}

function date(run: Run) {
  return new Date(Date.parse(run.started) + 9 * 3600_000).toISOString().slice(0, 10);
}

function describe(run: Run) {
  const t = total(run.breakdown);
  const state = { pending: '暫定', partial: '欠測', final: '確定' }[run.state];
  const name = `${date(run)} ${run.kind}${run.pr ? ' #' + run.pr : ''} ${state}${run.complete ? '' : '・未完了'}`;
  const pages = `更新 ${run.updated} 新規 ${run.created}`;
  if (!run.breakdown.length) return `${name} ${pages} 使用量不明`;
  return `${name} ${pages} 合計 ${t.total} 入力 ${t.input}（キャッシュ ${t.cached}）出力 ${t.output}（推論 ${t.reasoning}）`;
}

function report(runs: Run[], json: boolean, summaryOnly = false) {
  const eligible = runs.filter(comparable);
  const before = summarize(eligible.filter(r => r.baseline));
  const after = summarize(eligible.filter(r => !r.baseline));
  const compare = (a: number | null, b: number | null) => a && b !== null ? (b / a - 1) * 100 : null;
  const changePercent = {
    perPage: compare(before.perPage, after.perPage),
    nonCachedPerPage: compare(before.nonCachedPerPage, after.nonCachedPerPage),
    outputPerPage: compare(before.outputPerPage, after.outputPerPage),
  };
  if (json) {
    console.log(JSON.stringify({ before, after, changePercent, runs: runs.map(({ thread, turn, ...rest }) => rest) }, null, 2));
    return;
  }
  if (!summaryOnly) for (const r of runs.slice(-14)) console.log(describe(r));
  console.log(`全 ${runs.length} 回のうち比較対象は確定済みの新規バッチ ${eligible.length} 回`);
  for (const [label, stats] of [['改善前', before], ['改善後', after]] as const) {
    if (!stats.runs) { console.log(label + ' 比較データなし'); continue; }
    console.log(`${label} ${stats.runs} 回（更新 ${stats.updated} 新規 ${stats.created}）1 ページ当たり` +
      ` 合計 ${Math.round(stats.perPage!)} 非キャッシュ入力 ${Math.round(stats.nonCachedPerPage!)} 出力 ${Math.round(stats.outputPerPage!)}`);
  }
  if (changePercent.perPage !== null) {
    const pct = (v: number | null) => v === null ? '算出不可' : v.toFixed(1) + '%';
    console.log(`改善前比 合計 ${pct(changePercent.perPage)} 非キャッシュ入力 ${pct(changePercent.nonCachedPerPage)} 出力 ${pct(changePercent.outputPerPage)}`);
  }
}

async function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    thread: { type: 'string' }, turn: { type: 'string' }, kind: { type: 'string' }, pr: { type: 'string' },
    updated: { type: 'string' }, new: { type: 'string' }, incomplete: { type: 'boolean' }, json: { type: 'boolean' },
  } });
  const [action] = positionals;
  if (!['start', 'finish', 'baseline', 'report'].includes(action) || positionals.length !== 1) {
    throw new Error('npm run usage:translations -- start | finish --kind batch|handoff|noop | baseline | report [--json]');
  }

  const files = rollouts(home);
  const runs: Run[] = existsSync(dir) ? readdirSync(dir).filter(f => /^[a-f0-9-]{36}\.json$/.test(f))
    .map(f => JSON.parse(readFileSync(join(dir, f), 'utf8'))) : [];
  if (action === 'start' || action === 'report') {
    // The final reply is logged only after finish returns. Refresh on the
    // next invocation, retaining the last snapshot if the log disappeared.
    for (const run of runs.filter(r => r.state !== 'final')) {
      try {
        const latest = await measure(files, run);
        if (total(latest.breakdown).total < total(run.breakdown).total) throw new Error('ログが欠落しています');
        Object.assign(run, latest);
        save(run);
      } catch {
        run.state = 'partial';
        save(run);
        console.error(`${date(run)} の使用量が未確定です。ログを確認してください`);
      }
    }
    if (action === 'report') return report(runs.sort((a, b) => a.started.localeCompare(b.started)), !!values.json);
  }

  const baseline = action === 'baseline';
  const thread = baseline ? values.thread : (process.env.CODEX_THREAD_ID || process.env.CODEX_SESSION_ID);
  if (!thread || (baseline && !values.turn)) throw new Error('Codex のスレッド ID と対象ターンを確認してください');
  const key = await identify(files, thread, baseline ? values.turn : undefined);
  const previous = runs.find(r => r.turn === key.turn);
  if (previous && previous.baseline !== baseline) throw new Error('記録済みの比較区分を変更できません');
  if (action === 'start') {
    if (!previous) save({ ...key, baseline, kind: 'unknown', state: 'pending', complete: false, updated: 0, created: 0, breakdown: [] });
    console.log('計測開始。前回までの集計');
    report(runs, false, true);
    return;
  }
  const kind = baseline ? 'batch' : values.kind;
  if (kind !== 'batch' && kind !== 'handoff' && kind !== 'noop') throw new Error('--kind batch|handoff|noop を指定してください');
  const updated = count(values.updated ?? (kind === 'noop' ? '0' : undefined), 'updated');
  const created = count(values.new ?? (kind === 'noop' ? '0' : undefined), 'new');
  const pr = values.pr === undefined ? undefined : count(values.pr, 'pr');
  if (kind === 'noop' ? (updated + created > 0 || pr !== undefined) :
      !values.incomplete && (!pr || (kind === 'batch' && !updated && !created))) {
    throw new Error('PR 番号と翻訳件数を確認してください');
  }
  const draft: Run = { ...key, baseline, kind, pr, updated, created,
    complete: !values.incomplete, state: 'pending', breakdown: previous?.breakdown ?? [] };
  // Keep the page counts for a later retry even if an agent's log is unavailable.
  if (!baseline) save(draft);
  const run = await measure(files, draft);
  if (total(run.breakdown).total < total(draft.breakdown).total) throw new Error('ログが欠落しています');
  if (baseline && run.state !== 'final') throw new Error('比較用ログの不足または実行中のターンです');
  save(run);
  console.log(describe(run));
  if (run.kind === 'batch' && run.complete && run.state !== 'partial') {
    const stats = summarize([run]);
    console.log(`今回の 1 ページ当たり 合計 ${Math.round(stats.perPage!)} 非キャッシュ入力 ${Math.round(stats.nonCachedPerPage!)} 出力 ${Math.round(stats.outputPerPage!)}`);
  }
  for (const row of run.breakdown) console.log(`  ${row.role} ${row.model} ${row.total}`);
}

main().catch(err => {
  console.error('計測できませんでした。' + (err instanceof SyntaxError ? '記録形式を確認してください' : err.message));
  process.exitCode = 1;
});
