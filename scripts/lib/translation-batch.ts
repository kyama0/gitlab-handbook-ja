import { existsSync, readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import type { Manifest } from './manifest.ts';
import { git, pendingPages, sha256, sourceAt, upstream, upstreamHead } from './translation-source.ts';
import { pageKey, splitPage } from './translation-checks.ts';

export const manifestFile = 'translation-state/manifest.json';
export const songbook = 'content/handbook/company/culture/songbook.md';

export interface Page {
  file: string;
  source: string;
  bytes: number;
  previous?: { sha: string; source: string };
}

export interface Plan {
  base: string;
  target: string;
  groups: Page[][];
  skipped: { file: string; reason: string }[];
  remaining: number;
  excluded: string[];
}

// Keep room for the manifest and submodule in a 150-file PR. Separate new
// translations (large output) from updates (diffs and a full Japanese reread).
export function groupPages(pages: Page[]) {
  const groups: Page[][] = [];
  let bytes = 0;
  for (const page of pages) {
    const last = groups.at(-1);
    const limit = page.previous ? 120_000 : 36_000;
    if (!last || last.length >= 8 || !!last[0].previous !== !!page.previous || bytes + page.bytes > limit) {
      groups.push([]);
      bytes = 0;
    }
    groups.at(-1)!.push(page);
    bytes += page.bytes;
  }
  return groups;
}

export function requireCleanInputs() {
  upstreamHead();
  if (upstream('status', '--porcelain') ||
      git('status', '--porcelain', '--', 'content/handbook', manifestFile)) {
    throw new Error('原文・訳文・manifest に未コミットの変更があります。進行中の計画は再生成せず再開してください');
  }
}

export function makePlan(manifest: Manifest, exclude: string[] = []): Plan {
  const base = git('rev-parse', 'HEAD').trim();
  const target = upstreamHead();
  requireCleanInputs();
  const pending = pendingPages(manifest).sort((a, b) =>
    a.reason.localeCompare(b.reason) || a.file.localeCompare(b.file, 'en'));
  const pages: Page[] = [];
  const skipped: Plan['skipped'] = [];
  const excluded = [];
  let remaining = 0;
  for (const { file: source, bytes } of pending) {
    const file = existsSync(source) ? source : source.replace(/\.html\.md$/, '.md');
    if (exclude.includes(file) || exclude.includes(source)) {
      excluded.push(file);
      continue;
    }
    if (file === songbook) {
      skipped.push({ file, reason: 'songbook' });
      continue;
    }
    if (pages.length === 148) {
      remaining++;
      continue;
    }
    try {
      const entry = manifest.entries[file] ?? manifest.entries[source];
      if (file !== source && existsSync('upstream/' + file)) throw new Error('正規化先が重複しています');
      if (file !== source && existsSync(file) && !manifest.entries[source]) {
        throw new Error('既訳あり。旧 .html.md の alias を確認してください');
      }
      if (!existsSync(file)) {
        if (entry) throw new Error('manifest に対応する訳文がありません');
        pages.push({ file, source, bytes });
        continue;
      }
      const { fm } = splitPage(readFileSync(file, 'utf8'));
      if (!entry || entry.upstream_sha !== fm.upstream_sha) throw new Error('既訳の manifest を確認してください');
      const old = sourceAt(entry.upstream_sha, file);
      if (sha256(old.text) !== entry.input_hash) throw new Error('旧原文のハッシュが一致しません');
      pages.push({ file, source, bytes, previous: { sha: entry.upstream_sha, source: old.source } });
    } catch (err) {
      skipped.push({ file: source, reason: (err as Error).message });
    }
  }
  return { base, target, groups: groupPages(pages), skipped, remaining, excluded };
}

export function sourceContext(page: Page, target: string) {
  const next = `${target}:${page.source}`;
  if (!page.previous) return upstream('show', next);
  const old = `${page.previous.sha}:${page.previous.source}`;
  // Comparing blobs also works across .html.md -> .md renames.
  const diff = upstream('diff', '--no-ext-diff', '--no-textconv', '--no-color', '-U5', old, next);
  // The caller already identifies both paths and revisions.
  return diff.replace(/^[\s\S]*?(?=^@@ )/m, '');
}

// Replace only top-level scalar values, preserving comments, order, newline
// convention, all other YAML and the entire body. Reject ambiguous YAML.
export function setTracking(text: string, values: Record<string, string | boolean>) {
  const { fm, body } = splitPage(text);
  const header = text.slice(0, text.length - body.length);
  const newline = header.includes('\r\n') ? '\r\n' : '\n';
  const lines = header.trimEnd().split(newline);
  for (const [key, value] of Object.entries(values)) {
    if (fm[key] === value && key !== 'translated_at') continue;
    const i = lines.findIndex(line => line.startsWith(key + ':'));
    const encoded = typeof value === 'boolean' || key === 'upstream_sha' || key === 'translator'
      ? String(value) : JSON.stringify(value);
    if (i === -1) lines.splice(-1, 0, `${key}: ${encoded}`);
    else {
      const match = /^([^:]+:\s*)(?:"[^"]*"|'[^']*'|[\w+./:-]+)(\s*(?:#.*)?)$/.exec(lines[i]);
      if (!match) throw new Error(`${key} の形式を確認してください`);
      const keepQuotes = key === 'upstream_sha' && lines[i].includes('"');
      lines[i] = match[1] + (keepQuotes ? JSON.stringify(value) : encoded) + match[2];
    }
  }
  const result = lines.join(newline) + (header.endsWith('\n') ? newline : '') + body;
  const updated = splitPage(result);
  if (updated.body !== body || !isDeepStrictEqual(updated.fm, { ...fm, ...values })) {
    throw new Error('追跡情報以外の変更を検出しました');
  }
  return result;
}

export function prepareTracking(plan: Plan, pages: Page[], manifest: Manifest,
  translator: string, model: string, unchanged: string[]) {
  if (!['codex', 'claude'].includes(translator) || !model.trim()) throw new Error('--translator と --model が必要です');
  const drafts = new Map<string, string>();
  const translatedAt = new Date().toISOString();
  for (const { file, source, previous } of pages) {
    const original = sourceAt(plan.target, file);
    if (source !== original.source) throw new Error(`${file}: 対象原文が一致しません`);
    const text = readFileSync(file, 'utf8');
    const { fm, body } = splitPage(text);
    const entry = manifest.entries[file] ?? manifest.entries[source];
    if (entry?.upstream_sha === plan.target && fm.upstream_sha === plan.target) {
      if (fm.stale !== false || (!previous && fm.translator !== translator)) {
        throw new Error(`${file}: 記録済みの追跡情報が不正です`);
      }
      if (entry.model !== model) throw new Error(`${file}: 記録済みのモデルが異なります`);
      continue; // Never re-stamp review fixes.
    }
    if (previous) {
      const before = splitPage(git('show', `${plan.base}:${file}`));
      const tracking = ['upstream_path', 'upstream_sha', 'translated_at', 'lastmod', 'stale', 'translator'];
      if (fm.upstream_sha !== previous.sha || entry?.upstream_sha !== previous.sha ||
          !fm.translator || tracking.some(key => fm[key] !== before.fm[key])) {
        throw new Error(`${file}: 既訳の追跡情報または初訳者が変更されています`);
      }
      if (before.body === body && isDeepStrictEqual(before.fm, fm) && !unchanged.includes(file)) {
        throw new Error(`${file}: 訳文が未変更です。確認済みの場合のみ --unchanged <path> を指定してください`);
      }
    } else if (entry || git('ls-tree', '-z', plan.base, '--', file)) {
      throw new Error(`${file}: 既訳を新規として処理できません`);
    }
    const lastmod = upstream('log', '-1', '--format=%cI', plan.target, '--', source).trim();
    if (!lastmod) throw new Error(`${file}: lastmod を取得できません`);
    const draft = setTracking(text, {
      ...(!previous && { upstream_path: pageKey(file) + '/', translator }),
      upstream_sha: plan.target, lastmod, translated_at: translatedAt, stale: false,
    });
    drafts.set(file, draft);
    const updated = {
      path: file, upstream_sha: plan.target, translated_at: translatedAt, model,
      input_hash: sha256(original.text), upstream_committed_at: lastmod,
    };
    manifest.entries[file] = updated;
    if (source !== file) manifest.entries[source] = updated;
  }
  return drafts;
}

export function verifyManifest(plan: Plan, manifest: Manifest, translator?: string, model?: string) {
  const before: Manifest = JSON.parse(git('show', `${plan.base}:${manifestFile}`));
  const keys = Object.keys(before.entries);
  const current = Object.keys(manifest.entries);
  if (!isDeepStrictEqual(keys, current.slice(0, keys.length))) throw new Error('manifest の既存キー順が変わっています');
  const expected = new Set<string>();
  const pages = plan.groups.flat();
  for (const { file, source, previous } of pages) {
    const { fm } = splitPage(readFileSync(file, 'utf8'));
    if (fm.upstream_sha !== plan.target || fm.stale !== false ||
        (!previous && !['codex', 'claude'].includes(String(fm.translator)))) {
      throw new Error(`${file}: 未処理または追跡情報が不正です`);
    }
    if ((!previous && translator && fm.translator !== translator) ||
        (model && manifest.entries[file]?.model !== model)) {
      throw new Error(`${file}: 初訳者またはモデルが実行条件と一致しません`);
    }
    expected.add(file);
    expected.add(source);
    if (!isDeepStrictEqual(manifest.entries[source], manifest.entries[file])) {
      throw new Error(`${file}: alias の不一致`);
    }
  }
  for (const k of current) {
    if (!expected.has(k) && !isDeepStrictEqual(manifest.entries[k], before.entries[k])) {
      throw new Error(`${k}: 対象外の manifest が変更されています`);
    }
  }
  const changed = [
    ...git('diff', '--name-only', '-z', '--no-renames', plan.base, '--', 'content/handbook').split('\0'),
    ...git('ls-files', '-z', '--others', '--exclude-standard', '--', 'content/handbook').split('\0'),
  ].filter(Boolean);
  const unexpected = changed.filter(file => !pages.some(page => page.file === file));
  if (unexpected.length) throw new Error(`計画外の訳文変更: ${unexpected.join(', ')}`);
  console.log(`manifest: ${keys.length} → ${current.length}、対象 ${pages.length} 件、保留 ${plan.skipped.length} 件、次回 ${plan.remaining} 件`);
}
