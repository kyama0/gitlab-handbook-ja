import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { comparePages, inspectHTML, prepare, renderMarkdown, resolveFragment, splitPage } from './lib/translation-checks.ts';

test('allow a wrapped upstream description without relaxing translation or metadata parsing', () => {
  const source = '---\ntitle: Test\ndescription: "Some text\non two lines."\nweight: 2\n---\nBody';
  const { fm, body } = splitPage(source, { upstream: true });
  assert.deepEqual(fm, { title: 'Test', description: 'Some text on two lines.', weight: 2 });
  assert.equal(body, 'Body');
  assert.throws(() => splitPage(source));
  assert.throws(() => splitPage(source.replace('lines."', 'lines.'), { upstream: true }));
  assert.throws(() => splitPage(source.replace('description:', 'aliases:'), { upstream: true }));
});

test('indent every continuation of a three-line upstream description only for parsing', () => {
  const source = [
    '---', 'title: Test', 'description: "Plan: first phase,',
    'second phase,', 'and final phase."', 'weight: 2', '---', 'Body',
  ].join('\r\n');
  const { fm, body } = splitPage(source, { upstream: true });
  assert.deepEqual(fm, { title: 'Test', description: 'Plan: first phase, second phase, and final phase.', weight: 2 });
  assert.equal(body, 'Body');
  assert.throws(() => splitPage(source));
  assert.throws(() => splitPage(source.replace('second phase,', 'weight: 3'), { upstream: true }));
  assert.throws(() => splitPage(source.replace('phase."', 'phase.'), { upstream: true }));
});

test('line endings alone do not change the contents of a code block', () => {
  assert.equal(check('~~~json\r\n{}\r\n~~~', '~~~json\n{}\n~~~'), '');
  assert.match(check('~~~json\r\n{}\r\n~~~', '~~~json\n[]\n~~~'), /コードブロック/);
});

test('card footers and figure alt text allow translations, but not missing labels or changed paths', () => {
  const en = '{{% card footer="Caption" %}}\n{{< figure src="pic.png" alt="Example" >}}';
  const ja = '{{% card footer="説明" %}}\n{{< figure src="pic.png" alt="例" >}}';
  assert.deepEqual(prepare(ja).shortcodes, prepare(en).shortcodes);
  for (const attr of ['footer="説明"', 'alt="例"', 'pic.png']) {
    assert.notDeepEqual(prepare(ja.replace(attr, '')).shortcodes, prepare(en).shortcodes);
  }
});

function check(en: string, ja: string, incoming: string[] = []) {
  const [a, b] = [en, ja].map(prepare);
  const [source, target] = renderMarkdown([a.md, b.md]).map(inspectHTML);
  return comparePages(a, b, source, target, incoming).join('\n');
}

test('use explicit autolink boundaries for punctuation in prose, including repeated destinations', () => {
  const url = 'https://example.org/guide/?id=45#part';
  const en = [
    `[policy](${url}) (see ${url}).`,
    `Available here: ${url}; or another option.`,
    `(ii) as described at ${url};`,
    `They said "read ${url}"`,
  ].join('\n\n');
  const ja = [
    `[規約](${url})（<${url}>）。`,
    `<${url}> または別の方法。`,
    `（ii）<${url}> を参照。`,
    `「<${url}> を参照」`,
  ].join('\n\n');
  assert.equal(check(en, ja), '');
  assert.match(check(en, ja.replace(`（<${url}>）`, '')), /リンク/);
  assert.match(check(en, ja + ` <${url}>`), /リンク/);
  assert.match(check(en, ja.replace(`[規約](${url})`, '[規約](other.md)')), /リンク/);
});

test('a URL joined to "at" must be present and unchanged in the translation', () => {
  const en = 'Policy as found athttps://example.org/policy/.';
  assert.equal(check(en, '規約は <https://example.org/policy/> にあります。'), '');
  assert.match(check(en, '規約は <https://example.org/policy-v2/> にあります。'), /リンク/);
  assert.match(check(en, '規約があります。'), /リンク/);
  assert.match(check('See otherhttps://example.org/policy/.', '<https://example.org/policy/>'), /リンク/);
});

test('preserve URL data and explicit destinations even if they end in punctuation', () => {
  const url = 'https://example.org/path';
  for (const en of [
    `[link](${url};)`, `<${url};>`, `<a href="${url};">link</a>`,
    `See ${url};`, `Visit ${url};v=2`, `(see ${url}%22).`,
    `Read ${url}_(book).`, `[ref]\n\n[ref]: ${url};`,
  ]) assert.match(check(en, `<${url}>`), /リンク/, en);
  assert.match(check(`See (${url}).`, `参照 ${url} です。`), /リンク/);
  assert.match(check(`See (${url}).`, `参照 <${url}/>`), /リンク/);
  assert.match(check(`See (${url}?id=1#part).`, `<${url}?id=1#other>`), /リンク/);
  assert.match(check(`See (${url}?id=1#part).`, `<${url}?id=2#part>`), /リンク/);
});

test('never use a code example as evidence for a new clickable URL', () => {
  const code = '~~~\n(https://example.org/example).\n~~~';
  assert.match(check(code + '\n\nText', code + '\n\n<https://example.org/example>'), /リンク/);
});

test('implicit IDs use Hugo numbering and preserve only resolvable targets', () => {
  const en = '[one](#roles) [two](#roles-1) [upstream typo](#missing)\n\n## Roles\n\n## Roles';
  const ja = '[前](#roles) [後](#roles-1) [原文の誤記](#missing)\n\n## 役割 {#roles}\n\n## 役割 {#roles-1}';
  assert.equal(check(en, ja), '');
  assert.match(check(en, ja.replace(' {#roles-1}', '')), /#roles-1/);
  assert.match(check(en, ja.replace('{#roles}', '{#roles-1}')), /#roles/);
});

test('preserve explicit IDs even without references, and do not move a target to another heading', () => {
  assert.match(check('## API {#api}', '## API'), /カスタムアンカー/);
  assert.equal(check('## Help {#help .wide}', '## ヘルプ {#help .wide}'), '');
  assert.match(check('## Intro\n\n## Cost', '## 概要 {#cost}\n\n## 費用', ['cost']), /#cost/);
});

test('a frontmatter-only section index has an empty body, not a missing output file', () => {
  assert.equal(check('', ''), '');
  assert.match(check('Intro', ''), /構造/);
});

test('preserve paragraphs and table cells while allowing sentence changes within a paragraph', () => {
  const en = 'Intro. More.\n\nNext.\n\n|A|B|\n|---|---|\n|1|2|';
  const ja = 'はじめに。\n\n次へ。\n\n|甲|乙|\n|---|---|\n|1|2|';
  assert.equal(check(en, ja), '');
  assert.match(check(en, ja.replace('次へ。', '')), /構造/);
  assert.match(check(en, ja.replace('|1|2|', '')), /構造/);
});

test('cross-page Markdown paths and site URLs refer to the same target', () => {
  const from = 'content/handbook/other/_index.md';
  for (const link of ['../guide/_index.md#cost', '/handbook/guide/#cost', 'https://handbook.gitlab.com/handbook/guide#cost']) {
    assert.deepEqual(resolveFragment(from, link), { target: '/handbook/guide', id: 'cost' });
  }
  assert.equal(resolveFragment(from, 'https://example.org/handbook/guide/#cost'), undefined);
});

test('allow localized display labels and corresponding legacy omissions, keep other arguments', () => {
  const en = '{{% panel header="Text" header-bg="info" %}}\n{{% alert title="Note" color="info" %}}\n' +
    '{{% details summary="More" %}}\n{{% include "includes/file.md" %}}';
  const ja = '{{% panel header="本文" header-bg="info" %}}\n{{% alert title="注" color="info" %}}\n' +
    '{{% details summary="詳細" %}}\n<!-- include omitted: includes/file.md (no localized version) -->';
  assert.deepEqual(prepare(ja).shortcodes, prepare(en).shortcodes);
  for (const value of ['header-bg="info"', 'color="info"', 'file.md', 'summary="詳細"']) {
    assert.notDeepEqual(prepare(ja.replace(value, '')).shortcodes, prepare(en).shortcodes);
  }
});

test('detect changed block structure, links, images, code contents and shortcode syntax', () => {
  const en = '## Title\n\n- [link](_index.md)\n\n![alt](img.png)\n\n~~~sh\necho 1\n~~~\n\n{{< ref "a" >}}';
  const ja = '### 表題\n\n[リンク](index.md)\n\n![画像](other.png)\n\n~~~sh\necho 2\n~~~\n\n{{< ref a >}}';
  const result = check(en, ja);
  for (const field of ['構造', 'リンク', '画像', 'コードブロック', 'ショートコード']) assert.ok(result.includes(field));
  assert.equal(check(en, en.replace('![alt]', '![画像]')), '');
});

test('CLI checks the pinned blob, alias, timestamps, translator, manifest, and incoming links', t => {
  const root = mkdtempSync(path.join(tmpdir(), 'translation-cli-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const upstream = path.join(root, 'upstream');
  const file = 'content/handbook/guide.md';
  const legacy = 'content/handbook/guide.html.md';
  const git = (cwd: string, ...args: string[]) => execFileSync('git',
    ['-c', 'user.name=Test', '-c', 'user.email=test@example.org', '-c', 'commit.gpgsign=false', ...args],
    { cwd, encoding: 'utf8' }).trim();
  for (const cwd of [root, upstream]) {
    mkdirSync(path.join(cwd, 'content/handbook'), { recursive: true });
    git(cwd, 'init', '-q');
  }
  const source = '---\nTitle: Guide\ndescription: "A guide\nto roles."\n---\n## Roles\n';
  writeFileSync(path.join(upstream, legacy), source);
  git(upstream, 'add', legacy);
  git(upstream, 'commit', '-qm', 'source');
  const sha = git(upstream, 'rev-parse', 'HEAD');
  const date = new Date(git(upstream, 'log', '-1', '--format=%cI')).toISOString();
  const entry = { path: file, upstream_sha: sha, translated_at: '2026-01-01T00:00:00Z',
    upstream_committed_at: date, model: 'codex', input_hash: createHash('sha256').update(source).digest('hex') };
  mkdirSync(path.join(root, 'translation-state'));
  const manifest = path.join(root, 'translation-state/manifest.json');
  const saveEntry = () => writeFileSync(manifest, JSON.stringify({ entries: { [legacy]: entry } }));
  saveEntry();
  const ja = `---
Title: ガイド
description: 役割の説明
translator: claude
upstream_path: /handbook/guide.html/
upstream_sha: ${sha}
lastmod: "${date}"
translated_at: "${entry.translated_at}"
stale: false
---
## 役割 {#roles}
`;
  const target = path.join(root, file);
  writeFileSync(target, ja);
  git(root, 'add', file);
  git(root, 'commit', '-qm', 'translation');
  writeFileSync(path.join(root, 'content/handbook/other.md'), '[参照](/handbook/guide/#roles)');
  writeFileSync(path.join(upstream, legacy), 'changed upstream');
  git(upstream, 'commit', '-qam', 'new revision');
  const run = () => spawnSync(process.execPath,
    ['--import', import.meta.resolve('tsx'), fileURLToPath(new URL('./check-translations.ts', import.meta.url)), file],
    { cwd: root, encoding: 'utf8' });
  const ok = run();
  assert.equal(ok.status, 0, ok.stderr);
  writeFileSync(target, ja.replace('claude', 'codex').replace(' {#roles}', '').replace('Title:', 'title:'));
  entry.input_hash = 'incorrect';
  saveEntry();
  const bad = run();
  assert.equal(bad.status, 1);
  for (const issue of ['#roles', '初訳者', 'input_hash', 'Title']) assert.ok(bad.stderr.includes(issue), bad.stderr);
  writeFileSync(target, ja.replace(sha, 'a'.repeat(40)));
  const missing = run();
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /未検証/);
});
