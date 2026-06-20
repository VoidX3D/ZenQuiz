import * as esbuild from 'esbuild';
import { cp, readFile, writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

export async function build() {
  await mkdir(join(root, 'dist'), { recursive: true });

  await esbuild.build({
    entryPoints: [join(root, 'src/main.ts')],
    outdir: join(root, 'dist'),
    bundle: true,
    format: 'esm',
    target: 'es2020',
    sourcemap: true,
    logLevel: 'info',
    loader: { '.ts': 'ts' },
  });

  await cp(join(root, 'src/style.css'), join(root, 'dist/style.css'), { force: true });
}
