/** Local batch preparation and verification. Never commits or publishes. */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { readManifest } from './lib/manifest.ts';
import { git, pullUpstream, upstreamHead } from './lib/translation-source.ts';
import { watchPR } from './lib/translation-pr.ts';
import { checkPages } from './lib/check-pages.ts';
import {
  makePlan, manifestFile, prepareTracking, requireCleanInputs, songbook, sourceContext, verifyManifest, type Plan,
} from './lib/translation-batch.ts';

const dir = '.cache/translation-batch';
const cache = dir + '/plan.json';

function save(file: string, text: string) {
  const temporary = `${file}.${process.pid}.tmp`;
  writeFileSync(temporary, text, { flag: 'wx' });
  renameSync(temporary, file);
}

function loadPlan(): Plan {
  const plan: Plan = JSON.parse(readFileSync(cache, 'utf8'));
  if (plan.base !== git('rev-parse', 'HEAD').trim() || plan.target !== upstreamHead()) {
    throw new Error('HEAD または upstream が計画から変わっています');
  }
  for (const { file } of plan.groups.flat()) {
    if (!/^content\/handbook\/[^\\\r\n]+\.md$/.test(file) || file.split('/').includes('..') || file === songbook) {
      throw new Error(`不正な訳文パス: ${file}`);
    }
  }
  return plan;
}

async function main() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      pull: { type: 'boolean' }, translator: { type: 'string' }, model: { type: 'string' },
      unchanged: { type: 'string', multiple: true }, exclude: { type: 'string', multiple: true },
      list: { type: 'boolean' }, watch: { type: 'boolean' },
    },
  });
  const [action, number] = positionals;
  if (action === 'pr') return watchPR(number, !!values.watch);
  if (!['plan', 'context', 'track', 'verify'].includes(action) || positionals.length > 2) {
    throw new Error('npm run batch -- plan [--pull] | context N [--list] | track N --translator <name> --model <model> | verify | pr N [--watch]');
  }
  if (!existsSync(manifestFile)) throw new Error(`${manifestFile} がありません`);
  if (action === 'plan') {
    if (values.pull) {
      requireCleanInputs();
      pullUpstream();
    }
    const manifest = await readManifest();
    const plan = makePlan(manifest, values.exclude);
    mkdirSync(dir, { recursive: true });
    save(cache, JSON.stringify(plan, null, 2) + '\n');
    const pages = plan.groups.flat();
    save(dir + '/paths', pages.map(page => page.file + '\0').join(''));
    const modified = pages.filter(p => p.previous).length;
    console.log(`upstream ${plan.target}、manifest ${Object.keys(manifest.entries).length} 件`);
    console.log(`更新 ${modified} 件、新規 ${pages.length - modified} 件、保留 ${plan.skipped.length} 件、除外 ${plan.excluded.length} 件、次回 ${plan.remaining} 件`);
    if (pages.length) console.log(`グループ 1〜${plan.groups.length} の件数 [${plan.groups.map(g => g.length).join(', ')}]  ${cache}`);
    for (const item of plan.skipped) console.error(`保留 ${item.file}: ${item.reason}`);
    if (plan.skipped.length) process.exitCode = 1;
    return;
  }

  const plan = loadPlan();
  if (action === 'verify') {
    const files = plan.groups.flat().map(p => p.file);
    if (!files.length) throw new Error('翻訳対象がありません');
    verifyManifest(plan, await readManifest(), values.translator, values.model);
    execFileSync('npm', ['run', '--silent', 'check:translations', '--', '--base', plan.base, '--target', plan.target, ...files], { stdio: 'inherit' });
    return;
  }
  const pages = plan.groups[Number(number) - 1];
  if (!pages) throw new Error('計画にあるグループ番号を指定してください');
  if (action === 'context') {
    console.log(`base ${plan.base} → upstream ${plan.target}`);
    for (const page of pages) {
      const previous = page.previous ? `${page.previous.sha}:${page.previous.source}` : 'NEW';
      console.log(`${page.file}  ${previous} → upstream/${page.source}`);
      if (!values.list) console.log(sourceContext(page, plan.target));
    }
    return;
  }

  for (const { file } of pages) {
    if (realpathSync(file) !== resolve(file)) throw new Error(`${file}: シンボリックリンクは更新できません`);
  }
  const manifest = await readManifest();
  const drafts = prepareTracking(plan, pages, manifest, values.translator ?? '', values.model ?? '', values.unchanged ?? []);
  const files = pages.map(p => p.file);
  const failed = checkPages(files, manifest, plan.base, drafts, plan.target);
  if (failed) throw new Error(`要確認・未検証 ${failed} 件。追跡情報は書き込んでいません`);
  if (drafts.size) {
    for (const [file, text] of drafts) save(file, text);
    save(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
  }
  console.log(`グループ ${number}: 検証 ${files.length} 件、追跡情報更新 ${drafts.size} 件、manifest ${Object.keys(manifest.entries).length} 件`);
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
