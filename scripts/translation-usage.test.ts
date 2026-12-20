import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { type TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';
import { comparable, summarize, type Run } from './lib/translation-usage.ts';

const root = 'a'.repeat(36);
const turn = 'b'.repeat(36);
const old = 'c'.repeat(36);
const translator = 'd'.repeat(36);
const reviewer = 'e'.repeat(36);
const start = (turn_id: string) => ({ type: 'event_msg', payload: { type: 'task_started', turn_id } });
const end = (turn_id: string) => ({ type: 'event_msg', payload: { type: 'task_complete', turn_id } });
const reply = (author: string) => ({ type: 'response_item', payload: { type: 'agent_message', author, content: 'PRIVATE' } });

function usage(id: string, response: string, parentTurn = turn, count = 1) {
  return { type: 'token_usage_record', payload: {
    root_turn_id: parentTurn, thread_id: id, turn_id: id === root ? parentTurn : id, response_id: response, model: 'test',
    usage: { input_tokens: 100, cached_input_tokens: 70, output_tokens: 20, reasoning_output_tokens: 5, total_tokens: 120 },
    turn_token_usage: { total_tokens: 120 * count },
  } };
}

function fixture(t: TestContext) {
  const home = mkdtempSync(join(tmpdir(), 'translation-usage-'));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const state = join(home, 'gitlab-handbook-ja/translation-usage');
  const timestamp = '2026-11-01T15:30:00Z';
  const write = (id: string, ...events: object[]) => {
    const date = id === reviewer ? '2026-11-03' : '2026-11-02';
    const folder = join(home, 'sessions', date.replaceAll('-', '/'));
    mkdirSync(folder, { recursive: true });
    const file = join(folder, `rollout-${date}T00-30-00-${id}.jsonl`);
    for (const event of events) appendFileSync(file, JSON.stringify({ timestamp, ...event }) + '\n');
  };
  const child = (id: string, role: string, parent = root, path = '/root/' + role) => write(id, {
    type: 'session_meta', payload: { id, source: { subagent: { thread_spawn: {
      parent_thread_id: parent, agent_role: role, agent_path: path,
    } } } },
  }, usage(id, id));
  write(root, { type: 'session_meta', payload: { id: root } });
  const cli = (status: number, ...args: string[]) => {
    const result = spawnSync(process.execPath, ['--import', import.meta.resolve('tsx'),
      fileURLToPath(new URL('./translation-usage.ts', import.meta.url)), ...args], {
      encoding: 'utf8', cwd: home,
      env: { ...process.env, CODEX_HOME: home, XDG_STATE_HOME: home, CODEX_THREAD_ID: root },
    });
    assert.equal(result.status, status, result.stderr + result.stdout);
    return result.stdout;
  };
  const report = () => JSON.parse(cli(0, 'report', '--json'));
  return { home, state, write, child, cli, report };
}

const finish = ['finish', '--kind', 'batch', '--pr', '10', '--updated', '1', '--new', '1'];

test('one private record per root turn, agents across midnight, retries and final reply counted once', t => {
  const { state, write, child, cli, report } = fixture(t);
  write(root, start(old), usage(root, 'other', old), end(old), start(turn), usage(root, 'parent'),
    usage(root, 'parent'), { type: 'event_msg', payload: { type: 'token_count', info: { total_tokens: 1000000 } } },
    reply('/root/translator'), reply('/root/translation-reviewer'));
  child(translator, 'translator');
  child(reviewer, 'translation-reviewer');
  child('other', 'translator', 'different-parent');
  cli(0, 'start');
  assert.match(cli(0, ...finish), /2026-11-02 batch #10 暫定.*合計 360/);
  cli(0, ...finish);
  assert.equal(report().after.runs, 0);
  write(root, usage(root, 'final', turn, 2), end(turn), start('f'.repeat(36)), usage(root, 'later', 'f'.repeat(36)));
  const { runs, after, changePercent } = report();
  assert.equal(runs.length, 1);
  assert.equal(runs[0].state, 'final');
  assert.equal(runs[0].breakdown.length, 3);
  assert.equal(runs[0].turn, undefined);
  assert.deepEqual(after, { runs: 1, updated: 1, created: 1, input: 400, cached: 280, output: 80,
    reasoning: 20, total: 480, nonCached: 120, perPage: 240, nonCachedPerPage: 60, outputPerPage: 40 });
  assert.equal(changePercent.perPage, null);
  assert.deepEqual(readdirSync(state), [turn + '.json']);
  const record = join(state, turn + '.json');
  assert.doesNotMatch(readFileSync(record, 'utf8'), /PRIVATE|response_id/);
  if (process.platform !== 'win32') assert.equal(statSync(record).mode & 0o777, 0o600);
});

test('a historical baseline can share the same parent and is compared using totals per page', t => {
  const { write, child, cli, report } = fixture(t);
  write(root, start(old), usage(root, 'old', old), end(old), start(turn), usage(root, 'new'));
  child(translator, 'translator');
  child(reviewer, 'translation-reviewer');
  write(translator, usage(translator, 'old-t', old));
  write(reviewer, usage(reviewer, 'old-r', old));
  cli(0, 'baseline', '--thread', root, '--turn', old, '--pr', '9', '--updated', '1', '--new', '0');
  cli(0, ...finish);
  write(root, end(turn));
  const data = report();
  assert.equal(data.before.perPage, 360);
  assert.equal(data.after.perPage, 180);
  assert.equal(data.changePercent.perPage, -50);
  assert.equal(summarize(data.runs).perPage, 240);
});

test('a missing nested agent blocks finalization only for the associated root turn', t => {
  const { write, child, cli, report } = fixture(t);
  const path = '/root/translator/helper';
  write(root, start(turn), usage(root, 'parent'), reply('/root/translator'));
  child(translator, 'translator');
  child(reviewer, 'translation-reviewer');
  write(translator, reply('/root'), reply(path), end(translator),
    start(old), reply('/root/translator/unrelated'), end(old));
  cli(0, ...finish);
  write(root, end(turn));
  assert.equal(report().runs[0].state, 'partial');
  assert.equal(report().after.runs, 0);
  child('f'.repeat(36), 'helper', translator, path);
  assert.equal(report().runs[0].state, 'final');
  assert.equal(report().after.total, 480);
});

test('missing agent, missing response or lost rollout cannot become a successful zero', t => {
  const { write, cli, report, home } = fixture(t);
  write(root, start(turn), usage(root, 'gap', turn, 2), reply('/root/translator'));
  cli(0, 'finish', '--kind', 'handoff', '--updated', '1', '--new', '0', '--pr', '9');
  write(root, end(turn));
  assert.equal(report().runs[0].state, 'partial');
  rmSync(join(home, 'sessions'), { recursive: true });
  const data = report();
  assert.equal(data.runs[0].breakdown[0].total, 120);
  assert.equal(data.after.runs, 0);
  cli(1, 'start');
});

test('no-op, handoff, incomplete or partial runs are separate from the comparison', t => {
  const { write, cli, report } = fixture(t);
  write(root, start(turn), usage(root, 'parent'));
  cli(1, 'finish', '--kind', 'batch', '--pr', '9');
  cli(0, 'finish', '--kind', 'noop');
  write(root, end(turn));
  assert.equal(report().runs[0].state, 'final');
  const batch: Run = { ...report().runs[0], kind: 'batch', updated: 1 };
  assert.equal(comparable(batch), true);
  assert.equal(comparable({ ...batch, kind: 'handoff' }), false);
  assert.equal(comparable({ ...batch, complete: false }), false);
  assert.equal(comparable({ ...batch, state: 'partial' }), false);
  assert.equal(report().after.runs, 0);
});
