import { globSync, readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import type { Manifest } from './manifest.ts';
import { git, sha256, sourceAt, upstream } from './translation-source.ts';
import {
  comparePages, inspectHTML, pageKey, prepare, renderMarkdown, resolveFragment, splitPage,
} from './translation-checks.ts';

function loadPage(file: string, manifest: Manifest, base: string, textJa: string) {
  const { fm, body } = splitPage(textJa);
  const sha = fm.upstream_sha;
  if (typeof sha !== 'string' || !/^[\da-f]{40}$/.test(sha)) throw new Error('upstream_sha が不正です');
  const { source, text } = sourceAt(sha, file);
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
  require(entry.input_hash === sha256(text), 'manifest.input_hash');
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
  return { file, sha, en: prepare(original.body), ja: prepare(body), errors };
}

// Collect references to selected pages even when the linking page is outside this batch.
function incomingLinks(files: string[], target?: string) {
  const targets = new Map(files.map(file => [pageKey(file), new Set<string>()]));
  function collect(from: string, text: string) {
    for (const [, link] of text.matchAll(/(?:\]\(<?|href=["'])([^\s<>"')]*#[^\s<>"')]+)/g)) {
      const ref = resolveFragment(from, link);
      if (ref) targets.get(ref.target)?.add(ref.id);
    }
  }
  for (const from of globSync('content/handbook/**/*.md')) collect(from, readFileSync(from, 'utf8'));
  // A new incoming link may not have been translated yet. Read it from the
  // selected commit, even when the submodule worktree is at another revision.
  if (target) {
    const pattern = String.raw`(\]\(<?|href=["'])[^[:space:]<>"')]*#[^[:space:]<>"')]+`;
    let matches = '';
    try {
      matches = upstream('grep', '-z', '--no-color', '--no-line-number', '--no-column', '-o', '-E',
        pattern, target, '--', 'content/handbook/');
    } catch (err) {
      if ((err as { status?: number }).status !== 1) throw err; // no matches
    }
    for (const line of matches.split('\n')) {
      const [name, match] = line.split('\0');
      if (match && name.endsWith('.md')) collect(name.slice(target.length + 1), match);
    }
  }
  return targets;
}

// Drafts override only tracking fields. All translated bodies are already on disk.
export function checkPages(files: string[], manifest: Manifest, base: string,
  drafts = new Map<string, string>(), target?: string) {
  if (target !== undefined && !/^[\da-f]{40}$/.test(target)) throw new Error('対象 SHA が不正です');
  const pages = [];
  let failures = 0;
  for (const file of files) {
    try { pages.push(loadPage(file, manifest, base, drafts.get(file) ?? readFileSync(file, 'utf8'))); }
    catch (err) {
      console.error(`${file}: 未検証: ${(err as Error).message}`);
      failures++;
    }
  }
  if (pages.length) {
    const incoming = incomingLinks(files, target);
    const html = renderMarkdown(pages.flatMap(page => [page.en.md, page.ja.md])).map(inspectHTML);
    pages.forEach(({ file, sha, en, ja, errors }, i) => {
      if (target && sha !== target) errors.push('対象 SHA と upstream_sha が一致しません');
      errors.push(...comparePages(en, ja, html[2 * i], html[2 * i + 1], incoming.get(pageKey(file))));
      if (errors.length) {
        failures++;
        for (const error of errors) console.error(`${file}: ${error}`);
      }
    });
  }
  return failures;
}
