import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const source = resolve(root, 'site');
const output = resolve(root, 'dist');

const sourceIndex = await stat(resolve(source, 'index.html')).catch(() => null);
if (!sourceIndex?.isFile()) {
  throw new Error('Expected site/index.html before building the static portfolio.');
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
console.log(`Static portfolio built from ${source} to ${output}`);
