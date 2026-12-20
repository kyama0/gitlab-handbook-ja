import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Manifest } from './manifest.ts';

export const git = (...args: string[]) => execFileSync('git', ['--literal-pathspecs', ...args], {
  encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 16 * 1024 * 1024,
});
export const upstream = (...args: string[]) => git('-C', 'upstream', ...args);
export const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');

export function upstreamHead() {
  // In an empty submodule directory git would silently operate on the parent.
  if (upstream('rev-parse', '--show-toplevel').trim() !== resolve('upstream')) {
    throw new Error('先に git submodule update --init upstream を実行してください');
  }
  return upstream('rev-parse', 'HEAD').trim();
}

export function pullUpstream() {
  upstreamHead();
  execFileSync('git', ['-C', 'upstream', 'pull', '--ff-only', '--quiet', 'origin', 'main'], { stdio: 'inherit' });
}

export function pendingPages(manifest: Manifest) {
  const changed = [];
  for (const file of globSync('content/handbook/**/*.md', { cwd: 'upstream' })) {
    const text = readFileSync('upstream/' + file, 'utf8');
    const entry = manifest.entries[file];
    if (!entry || entry.input_hash !== sha256(text)) {
      changed.push({ file, reason: entry ? 'modified' : 'new', bytes: Buffer.byteLength(text) });
    }
  }
  return changed;
}

// Resolve each revision independently: a page may have been renamed since translation.
export function sourceAt(sha: string, file: string) {
  if (!/^[\da-f]{40}$/.test(sha)) throw new Error('upstream_sha が不正です');
  const candidates = [file, file.replace(/\.md$/, '.html.md')];
  const names = upstream('ls-tree', '-r', '--name-only', '-z', sha, '--', ...candidates).split('\0');
  const source = candidates.find(p => names.includes(p));
  if (!source) throw new Error(`${sha} に原文がありません`);
  return { source, text: upstream('show', `${sha}:${source}`) };
}
