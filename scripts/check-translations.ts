/** Check selected Japanese files without changing the submodule or manifest. */
import path from 'node:path';
import { parseArgs } from 'node:util';
import { readManifest } from './lib/manifest.ts';
import { git } from './lib/translation-source.ts';
import { checkPages } from './lib/check-pages.ts';

async function main() {
  const { positionals, values } = parseArgs({
    options: { base: { type: 'string', default: 'HEAD' }, target: { type: 'string' } }, allowPositionals: true,
  });
  const files = [...new Set(positionals.map(file => path.relative('.', file)))];
  if (!files.length || files.some(file => !/^content\/handbook\/.+\.md$/.test(file))) {
    throw new Error('npm run check:translations -- [--base <ref>] [--target <SHA>] content/handbook/<path>.md ...');
  }
  const base = git('rev-parse', '--verify', '--end-of-options', `${values.base}^{commit}`).trim();
  const manifest = await readManifest();
  const failures = checkPages(files, manifest, base, undefined, values.target);
  console.log(`対象 ${files.length} 件、要確認・未検証 ${failures} 件`);
  if (failures) process.exitCode = 1;
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
