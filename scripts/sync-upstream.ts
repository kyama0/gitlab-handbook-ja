import { readManifest } from './lib/manifest.ts';
import { pendingPages, pullUpstream } from './lib/translation-source.ts';

pullUpstream();
const changed = pendingPages(await readManifest());
console.log(`Changed files: ${changed.length}`);
for (const c of changed) console.log(`  [${c.reason}] ${c.file}`);
