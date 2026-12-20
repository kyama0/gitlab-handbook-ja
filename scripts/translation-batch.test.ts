import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { type TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';
import { groupPages, manifestFile, setTracking, songbook, type Plan } from './lib/translation-batch.ts';
import { splitPage } from './lib/translation-checks.ts';
import { hasApproval, reviewStatus } from './lib/translation-pr.ts';
import { sha256 } from './lib/translation-source.ts';

test('tracking preserves localized YAML, nested keys, comments, order, CRLF and Markdown', () => {
  const original = '---\r\ntitle: "説明"\r\ncascade:\r\n  stale: true\r\nlastmod: "old" # comment\r\n---\r\nstale: true\r\n';
  const tracked = setTracking(original, { stale: false, lastmod: 'new', translated_at: 'date' });
  assert.equal(tracked, original.replace('"old" # comment', '"new" # comment\r\nstale: false\r\ntranslated_at: "date"'));
  assert.throws(() => setTracking(original.replace('"old"', '[old]'), { lastmod: 'new' }));
});

test('group size limits isolate long new pages and keep updated pages together', () => {
  const page = { file: 'guide', source: 'guide', bytes: 500 };
  const pages = [...Array(9).fill({ ...page, previous: { sha: 'old' } }), page, { ...page, bytes: 60_000 }, page];
  assert.deepEqual(groupPages(pages).map(g => g.length), [8, 1, 1, 1, 1]);
  assert.deepEqual(groupPages([]), []);
});

test('a stale approval cannot bypass unresolved threads, CI or merge conflicts', () => {
  const thumbs = 'chatgpt-codex-connector[bot]\t2026-01-01T00:00:00Z\nother\t2026-01-03T00:00:00Z';
  assert.equal(hasApproval(thumbs, '2026-01-02T00:00:00Z'), false);
  assert.equal(hasApproval(thumbs, '2025-12-31T00:00:00Z'), true);
  const pr = { state: 'OPEN', isDraft: false, baseRefName: 'main', headRefOid: 'commit', mergeable: 'MERGEABLE',
    mergeStateStatus: 'CLEAN', statusCheckRollup: [{ status: 'COMPLETED', conclusion: 'SUCCESS' }] };
  assert.equal(reviewStatus(pr, true, 0), 'ready');
  assert.equal(reviewStatus(pr, false, 0), 'wait');
  assert.equal(reviewStatus(pr, true, 1), 'review');
  assert.equal(reviewStatus({ ...pr, baseRefName: 'other' }, true, 0), 'stop');
  assert.equal(reviewStatus({ ...pr, isDraft: true }, true, 0), 'stop');
  assert.equal(reviewStatus({ ...pr, mergeable: 'CONFLICTING' }, true, 0), 'conflict');
  assert.equal(reviewStatus({ ...pr, statusCheckRollup: [] }, true, 0), 'wait');
  assert.equal(reviewStatus({ ...pr, statusCheckRollup: [{ state: 'FAILURE' }] }, true, 0), 'ci');
  assert.equal(reviewStatus({ ...pr, statusCheckRollup: [{ status: 'IN_PROGRESS' }] }, true, 0), 'wait');
});

function fixture(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'handbook-batch-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function git(cwd: string, ...args: string[]) {
    return execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.org',
      '-c', 'commit.gpgsign=false', ...args], { cwd: join(root, cwd), encoding: 'utf8' }).trim();
  }
  const write = (name: string, text: string) => {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  };
  const read = (name: string) => readFileSync(join(root, name), 'utf8');
  const plan = (): Plan => JSON.parse(read('.cache/translation-batch/plan.json'));
  for (const dir of ['.', 'upstream']) {
    mkdirSync(join(root, dir), { recursive: true });
    git(dir, 'init', '-q');
  }
  const cli = (name: string) => fileURLToPath(new URL(`./${name}.ts`, import.meta.url));
  const loader = import.meta.resolve('tsx');
  write('package.json', JSON.stringify({ scripts: {
    'check:translations': `node --import "${loader}" "${cli('check-translations')}"`,
  } }));
  const commit = (dir: string) => {
    git(dir, 'add', 'content', ...(dir === '.' ? [manifestFile] : []));
    git(dir, 'commit', '-qm', 'test');
    return git(dir, 'rev-parse', 'HEAD');
  };
  const run = (status: number, ...args: string[]) => {
    const r = spawnSync(process.execPath, ['--import', loader, cli('translation-batch'), ...args],
      { cwd: root, encoding: 'utf8' });
    assert.equal(r.status, status, r.stdout + r.stderr);
    return r.stdout + r.stderr;
  };
  return { read, write, plan, run, commit, git };
}

const file = 'content/handbook/guide.md';
const legacy = 'content/handbook/guide.html.md';
const section = 'content/handbook/group/_index.md';
const track = ['--translator', 'codex', '--model', 'test-model'];

test('replay a rename and a new page, check pinned links before writing, preserve attribution and reviews', t => {
  const { read, write, plan, run, commit, git } = fixture(t);
  const en = '---\ntitle: Guide\n---\n## Lead\n\n' + 'Background.\n'.repeat(12) + '\n## Roles\n\nOld.\n';
  write('upstream/' + legacy, en);
  const old = commit('upstream');
  const ja = `---\ntitle: ガイド\ntranslator: claude\nupstream_sha: ${old}\nupstream_path: /handbook/guide/\n---\n`
    + '## はじめに\n\n背景です。\n\n## 役割\n\n以前の文です。\n';
  write(file, ja);
  const manifest = JSON.stringify({ entries: {
    [file]: { path: file, upstream_sha: old, input_hash: sha256(en), model: 'prior' },
  } });
  write(manifestFile, manifest);
  commit('.');
  git('upstream', 'mv', legacy, file);
  const updated = en.replace('Old.', 'New.');
  write('upstream/' + file, updated);
  const other = '---\ntitle: Group\n---\n[Roles](../guide.md#roles)\n';
  write('upstream/' + section, other);
  const target = commit('upstream');
  run(0, 'plan', '--exclude', section);
  assert.deepEqual(plan().excluded, [section]);
  assert.deepEqual(plan().groups.flat().map(p => p.file), [file]);
  run(0, 'plan');
  assert.deepEqual(plan().groups.map(g => g.map(p => p.file)), [[file], [section]]);
  const diff = run(0, 'context', '1');
  assert.ok(diff.includes(old + ':' + legacy) && diff.includes('-Old.\n+New.'));
  assert.ok(!diff.includes('## Lead'));
  assert.ok(run(0, 'context', '2').includes(other));
  assert.match(run(1, 'track', '1', ...track), /未変更/);
  assert.match(run(1, 'track', '1', ...track, '--unchanged', file), /#roles/);
  write(file, ja.replace('translator: claude', 'translator: codex'));
  assert.match(run(1, 'track', '1', ...track), /初訳者/);
  const draft = ja.replace('以前の文', '新しい文');
  write(file, draft);
  assert.match(run(1, 'track', '1', ...track), /#roles/); // link only exists in English
  assert.equal(read(file), draft);
  assert.equal(read(manifestFile), manifest);
  write(file, draft.replace('## 役割', '## 役割 {#roles}'));
  run(0, 'track', '1', ...track);
  assert.equal(splitPage(read(file)).fm.translator, 'claude');
  assert.match(read(file), /translated_at: "[^"]+"/);
  run(1, 'verify'); // group 2 not done
  write(section, '---\ntitle: グループ\n---\n[役割](../guide.md#roles)\n');
  run(0, 'track', '2', ...track);
  const tracked = read(manifestFile);
  const entries = JSON.parse(tracked).entries;
  assert.deepEqual(Object.keys(entries), [file, section]);
  assert.equal(entries[file].input_hash, sha256(updated));
  assert.equal(entries[file].model, 'test-model');
  assert.equal(entries[section].upstream_sha, target);
  assert.equal(splitPage(read(section)).fm.upstream_path, '/handbook/group/');
  assert.equal(splitPage(read(section)).fm.translator, 'codex');
  write(file, read(file).replace('新しい文', '修正後の文'));
  run(0, 'track', '1', ...track);
  assert.equal(read(manifestFile), tracked);
  assert.match(run(1, 'verify', '--model', 'wrong'), /モデル/);
  run(0, 'verify', ...track);
  git('.', 'rm', '-f', manifestFile);
  assert.match(run(1, 'track', '1', ...track), /manifest.json がありません/);
  write(manifestFile, tracked);
  write('upstream/' + file, en);
  commit('upstream');
  assert.match(run(1, 'track', '1', ...track), /計画から変わっています/);
  assert.equal(read(manifestFile), tracked);
});

test('do not silently retranslate aliases, missing history or songbook, and reserve two PR files', t => {
  const { write, plan, run, commit } = fixture(t);
  const missing = 'content/handbook/broken.md';
  const sha = 'f'.repeat(40);
  write(file, 'existing normalized translation');
  write(missing, `---\nupstream_sha: ${sha}\n---\n`);
  write(manifestFile, JSON.stringify({ entries: { [missing]: { upstream_sha: sha }, [file]: { upstream_sha: sha } } }));
  commit('.');
  for (const name of [songbook, legacy, missing]) write('upstream/' + name, 'example');
  for (let i = 0; i < 150; i++) write(`upstream/content/handbook/z${i}.md`, 'page');
  commit('upstream');
  run(1, 'plan');
  const p = plan();
  assert.deepEqual(p.skipped.map(s => s.file).sort(), [legacy, missing, songbook].sort());
  assert.equal(p.groups.flat().length, 148);
  assert.equal(p.remaining, 2);
  assert.ok(p.groups.flat().every(page => page.file.startsWith('content/handbook/z')));
});
