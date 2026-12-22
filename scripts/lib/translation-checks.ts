// Render both languages through the same Goldmark version. Keep the probe site
// independent of the handbook theme, data files and executable shortcodes.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'yaml';

export function splitPage(text: string, options: { upstream?: boolean } = {}) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text);
  if (!match) throw new Error('YAML frontmatter がありません');
  // Some upstream descriptions wrap a quoted string at column one. Hugo accepts
  // them, but the YAML parser requires indentation on all continuation lines.
  // Don't consume a possible YAML key between the opening and closing lines.
  // Only adjust the input to the parser, never the blob used for hashing.
  const yaml = options.upstream
    ? match[1].replace(
      /^description:[ \t]*"[^"\r\n]*(?:\r?\n[^\s":][^":\r\n]*)*\r?\n[^\s":][^"\r\n]*"[ \t]*\r?$/gm,
      description => description.replaceAll('\n', '\n  '),
    )
    : match[1];
  return { fm: parse(yaml) as Record<string, unknown>, body: text.slice(match[0].length) };
}

const localizedAttribute = new Map([
  ['panel', 'header'], ['details', 'summary'], ['alert', 'title'],
  ['figure', 'alt'], ['card', 'footer'],
]);

export function prepare(body: string) {
  const shortcodes: string[] = [];
  // Compare legacy omissions with the matching include path.
  const md = body.replace(/<!-- include omitted: (\S+) .*?-->/g, '{{% include "$1" %}}')
    .replace(/\{\{(?:<[\s\S]*?>|%[\s\S]*?%)\}\}/g, tag => {
      const name = /^\{\{[<%]\s*(\S+)/.exec(tag)?.[1];
      const label = name && localizedAttribute.get(name);
      // Only mask the visible label, never the quotes, color, path or other parameters.
      shortcodes.push(label
        ? tag.replace(new RegExp(`(\\s${label}=)"(?:[^"\\\\]|\\\\.)+"`), '$1"…"')
        : tag);
      return `shortcode-${shortcodes.length}`;
    });
  return { md, shortcodes };
}

export function renderMarkdown(pages: string[], { linkify = true } = {}) {
  const dir = mkdtempSync(path.join(tmpdir(), 'handbook-check-'));
  try {
    mkdirSync(path.join(dir, 'layouts/_default'), { recursive: true });
    mkdirSync(path.join(dir, 'content'));
    writeFileSync(path.join(dir, 'hugo.json'), JSON.stringify({
      disableKinds: ['taxonomy', 'term', 'rss', 'sitemap', 'home'],
      enableEmoji: true,
      markup: {
        goldmark: { extensions: { linkify }, parser: { attribute: { block: true } }, renderer: { unsafe: true } },
        highlight: { codeFences: false },
      },
    }));
    // Hugo skips zero-byte output for section indexes with only frontmatter.
    writeFileSync(path.join(dir, 'layouts/_default/single.html'), '<article>{{ .Content }}</article>');
    pages.forEach((md, i) => {
      // Do not allow page metadata or malformed shortcode examples to configure the probe.
      const inert = md.replaceAll('{{', '&#123;&#123;');
      writeFileSync(path.join(dir, `content/p${i}.md`), `---\ntitle: p${i}\n---\n${inert}`);
    });
    execFileSync('hugo', ['--quiet'], { cwd: dir });
    return pages.map((_, i) => readFileSync(path.join(dir, `public/p${i}/index.html`), 'utf8'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export function inspectHTML(html: string) {
  const structure: string[] = [];
  const ids: string[] = [];
  const headings: (string | undefined)[] = [];
  const links: string[] = [];
  const images: string[] = [];
  // Only inspect tags emitted by Goldmark and the original inline HTML.
  for (const [tag, name] of html.matchAll(/<(\/?[\w-]+)\b(?:[^>"']|"[^"]*"|'[^']*')*>/g)) {
    if (/^\/?(h[1-6]|p|ul|ol|li|blockquote|table|tr|td|th|pre)$/.test(name)) structure.push(name);
    const attr = (key: string) => new RegExp(`\\s${key}=["']([^"']*)["']`).exec(tag)?.[1];
    const id = attr('id');
    if (id) ids.push(id);
    if (/^h[1-6]$/.test(name)) headings.push(id);
    const link = name === 'a' && attr('href');
    const image = name === 'img' && attr('src');
    if (link) links.push(link);
    if (image) images.push(image);
  }
  const code = [...html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].map(m => m[1].replaceAll('\r\n', '\n'));
  return { structure, ids, headings, links: links.sort(), images: images.sort(), code };
}

function isDelimiter(before: string, end: string, after: string) {
  if (end === ')') return before.lastIndexOf('(') > before.lastIndexOf(')');
  if (end === '"') return (before.match(/"/g)?.length ?? 0) % 2 === 1;
  if (end !== ';') return false;
  // A separator before a conjunction, or the end of an enumerated clause.
  return /^[ \t]+(?:or|and)\b/i.test(after) ||
    (/^[ \t]*\([ivx]+\)\s/i.test(before) && /^[ \t]*(?:\r?\n|$)/.test(after));
}

// Goldmark can include punctuation in a bare URL. Retry with the exact
// <URL> from the translation, never by stripping characters from an href.
function sourceLinks(source: string, target: string, en: string[], ja: string[]) {
  // A missing space after "at" can hide a dropped URL even with equal hrefs.
  const joined = /(?:^|\s)athttps?:\/\//.test(source);
  if (!joined && isDeepStrictEqual(en, ja)) return en;
  const marked = new Set([...target.matchAll(/<(https?:\/\/[^\s<>]+)>/g)].map(m => m[1]));
  if (!joined && !marked.size) return en;

  const added: string[] = [];
  const bare = /(^|[ \t]|(?<!\])\()(at)?(https?:\/\/[^\s<>();"]+)([);".])(?=[.,]?(?:\s|$))/gm;
  const candidate = source.replace(bare,
    (match, space: string, at: string | undefined, url: string, end: string, offset: number) => {
      if (at) {
        if (end !== '.' || space === '(' || target.includes('at' + url)) return match;
      } else {
        if (!marked.has(url)) return match;
        const start = source.lastIndexOf('\n', offset) + 1;
        const before = source.slice(start, offset) + space;
        if (!isDelimiter(before, end, source.slice(offset + match.length))) return match;
      }
      added.push(url);
      return space + (at || '') + '<' + url + '>' + end;
    });
  if (!added.length) return en;

  // With bare-URL detection disabled the only difference must be the new
  // autolinks. This excludes existing Markdown/HTML destinations and code.
  const [original, revised, translated] = renderMarkdown([source, candidate, target], { linkify: false }).map(inspectHTML);
  if (!isDeepStrictEqual([...original.links, ...added].sort(), revised.links)) return en;
  const expected = inspectHTML(renderMarkdown([candidate])[0]).links;
  if (!isDeepStrictEqual(expected, ja)) return expected;
  for (const url of added) {
    const i = translated.links.indexOf(url);
    if (!marked.has(url) || i < 0) return en;
    translated.links.splice(i, 1);
  }
  return expected;
}

export function comparePages(
  source: ReturnType<typeof prepare>, target: ReturnType<typeof prepare>,
  en: ReturnType<typeof inspectHTML>, ja: ReturnType<typeof inspectHTML>,
  incoming: Iterable<string> = [],
): string[] {
  const errors: string[] = [];
  function compare(label: string, a: string[], b: string[]) {
    const i = a.findIndex((value, n) => value !== b[n]);
    if (i === -1 && a.length === b.length) return;
    const index = i === -1 ? a.length : i;
    errors.push(`${label} [${index + 1}] ${a[index]?.slice(0, 100) ?? "∅"} → ${b[index]?.slice(0, 100) ?? "∅"}`);
  }
  compare('構造', en.structure, ja.structure);
  compare('リンク', sourceLinks(source.md, target.md, en.links, ja.links), ja.links);
  compare('画像', en.images, ja.images);
  compare('コードブロック', en.code, ja.code);
  compare('ショートコード', source.shortcodes, target.shortcodes);
  const required = new Set(incoming);
  for (const url of en.links) if (url.startsWith('#')) required.add(decodeFragment(url.slice(1)));
  const explicitIds = (md: string) =>
    new Set([...md.matchAll(/^#{1,6} .*?\{#([^\s}]+)[^}]*\}\s*$/gm)].map(m => m[1]));
  const preserved = explicitIds(target.md);
  for (const id of explicitIds(source.md)) {
    if (!en.ids.includes(id)) continue;
    required.add(id);
    if (!preserved.has(id)) errors.push(`カスタムアンカー {#${id}} がありません`);
  }
  for (const id of required) {
    // Preserve upstream typos, including references that already had no unique target.
    if (en.ids.filter(value => value === id).length !== 1) continue;
    const i = en.headings.indexOf(id);
    if (ja.ids.filter(value => value === id).length !== 1 || (i >= 0 && ja.headings[i] !== id)) {
      errors.push(`見出し ID #${id} が欠落・重複しているか、別の見出しを指しています`);
    }
  }
  return errors;
}

function decodeFragment(id: string) {
  try { return decodeURIComponent(id); } catch { return id; }
}

// Resolve both Hugo URLs and repository-relative Markdown paths.
export function resolveFragment(from: string, link: string) {
  if (!link.includes('#') || link.startsWith('#')) return;
  let url: URL;
  const base = 'https://handbook.gitlab.com';
  try { url = new URL(link, base + '/' + from.replace(/^content\//, '')); } catch { return; }
  if (url.origin !== base || !url.hash) return;
  return { target: pageKey(url.pathname), id: decodeFragment(url.hash.slice(1)) };
}

export function pageKey(file: string) {
  return file.replace(/^content\//, '/').replace(/\/(?:_?index)\.md$/, '/')
    .replace(/\/$/, '').replace(/\.md$/, '').replace(/\.html$/, '');
}
