/** Check selected Japanese files without changing the submodule or manifest. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { readManifest, type Manifest } from './lib/manifest.ts';
import {
  comparePages, inspectHTML, pageKey, prepare, renderMarkdown, resolveFragment, splitPage,
} from './lib/translation-checks.ts';

const git = (...args: string[]) => execFileSync('git', args, {
  encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 16 * 1024 * 1024,
});
const upstream = (...args: string[]) => git('-C', 'upstream', ...args);

function loadPage(file: string, manifest: Manifest, base: string) {
  const { fm, body } = splitPage(readFileSync(file, 'utf8'));
  const sha = fm.upstream_sha;
  if (typeof sha !== 'string' || !/^[\da-f]{40}$/.test(sha)) throw new Error('upstream_sha が不正です');
  const legacy = file.replace(/\.md$/, '.html.md');
  const names = upstream('ls-tree', '-r', '--name-only', '-z', sha, '--', file, legacy).split('\0');
  const source = [file, legacy].find(p => names.includes(p));
  if (!source) throw new Error(`${sha} に原文がありません`);
  const text = upstream('show', `${sha}:${source}`);
  const original = splitPage(text, { upstream: true });
  const entry = manifest.entries[file] ?? manifest.entries[source];
  if (!entry) throw new Error('manifest エントリがありません');
  const errors: string[] = [];
  const require = (ok: unknown, field: string) => {
    if (!ok) errors.push(field);
  };
  require(entry.path === file || entry.path === source, 'manifest.path');
  require(entry.upstream_sha === sha, 'manifest.upstream_sha');
  require(entry.model?.trim(), 'manifest.model');
  require(entry.input_hash === createHash('sha256').update(text).digest('hex'), 'manifest.input_hash');
  const lastmod = upstream('log', '-1', '--format=%cI', sha, '--', source).trim();
  const timestamp = Date.parse(lastmod);
  require(typeof fm.lastmod === 'string' && timestamp === Date.parse(fm.lastmod) &&
    timestamp === Date.parse(entry.upstream_committed_at ?? ''), 'lastmod / upstream_committed_at');
  require(typeof fm.translated_at === 'string' && fm.translated_at === entry.translated_at &&
    Date.parse(fm.translated_at) <= Date.now(), 'translated_at');
  require(typeof fm.upstream_path === 'string' && fm.upstream_path.startsWith('/handbook/') &&
    fm.upstream_path.endsWith('/') && pageKey(fm.upstream_path) === pageKey(file), 'upstream_path');
  require(typeof fm.stale === 'boolean', 'stale');
  require(typeof fm.translator === 'string' && fm.translator.trim(), 'translator');
  for (const [key, value] of Object.entries(original.fm)) {
    if (['title', 'description'].includes(key.toLowerCase())) require(key in fm && (!value || fm[key]), key);
    else if (key === 'aliases' && Array.isArray(value)) {
      const aliases = fm.aliases;
      require(Array.isArray(aliases) && value.every(a => aliases.includes(a)), key);
    } else if (key !== 'lastmod') require(isDeepStrictEqual(fm[key], value), key);
  }
  if (git('ls-tree', '-z', base, '--', file)) {
    const previous = splitPage(git('show', `${base}:${file}`));
    if (previous.fm.translator) require(fm.translator === previous.fm.translator, '初訳者が変更されています');
  }
  return { file, en: prepare(original.body), ja: prepare(body), errors };
}

// Collect references to selected pages even when the linking page is outside this batch.
function incomingLinks(files: string[]) {
  const targets = new Map(files.map(file => [pageKey(file), new Set<string>()]));
  for (const from of globSync('content/handbook/**/*.md')) {
    const text = readFileSync(from, 'utf8');
    for (const [, link] of text.matchAll(/(?:\]\(<?|href=["'])([^\s<>"')]*#[^\s<>"')]+)/g)) {
      const ref = resolveFragment(from, link);
      if (ref) targets.get(ref.target)?.add(ref.id);
    }
  }
  return targets;
}

async function main() {
  const { positionals, values } = parseArgs({
    options: { base: { type: 'string', default: 'HEAD' } }, allowPositionals: true,
  });
  const files = [...new Set(positionals.map(file => path.relative('.', file)))];
  if (!files.length || files.some(file => !/^content\/handbook\/.+\.md$/.test(file))) {
    throw new Error('npm run check:translations -- [--base <ref>] content/handbook/<path>.md ...');
  }
  const base = git('rev-parse', '--verify', '--end-of-options', `${values.base}^{commit}`).trim();
  const manifest = await readManifest();
  const pages = [];
  let failures = 0;
  for (const file of files) {
    try { pages.push(loadPage(file, manifest, base)); }
    catch (err) {
      console.error(`${file}: 未検証: ${(err as Error).message}`);
      failures++;
    }
  }
  if (pages.length) {
    const incoming = incomingLinks(files);
    const html = renderMarkdown(pages.flatMap(page => [page.en.md, page.ja.md])).map(inspectHTML);
    pages.forEach(({ file, en, ja, errors }, i) => {
      errors.push(...comparePages(en, ja, html[2 * i], html[2 * i + 1], incoming.get(pageKey(file))));
      if (errors.length) {
        failures++;
        for (const error of errors) console.error(`${file}: ${error}`);
      }
    });
  }
  console.log(`対象 ${files.length} 件、要確認・未検証 ${failures} 件`);
  if (failures) process.exitCode = 1;
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
