// One Funny Line — writes the entry to the grader's output directory.
// No network, no deletion of the output directory itself (it is a mount
// point owned by the grader); only the entry file is written.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, 'entry.txt');
if (!existsSync(src)) {
  console.error(`error: entry file missing: ${src}`);
  process.exit(1);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'entry.txt'));
