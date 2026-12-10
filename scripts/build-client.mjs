/**
 * Bundle the browser half for the DSH client module loader.
 * The DSH page provides React and the JSX runtime through the module table;
 * everything else is bundled into one classic script that calls
 * `window.__ModuleLoader__.load({ id, factory(require) })`.
 */
import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outfile = resolve(root, 'dist/client/index.js');
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));

const HOST_MODULES = ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'];

const result = await build({
  entryPoints: [resolve(root, 'src/client/main.tsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  loader: { '.css': 'text' },
  target: ['es2022'],
  jsx: 'automatic',
  external: HOST_MODULES,
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: !process.argv.includes('--no-minify'),
  legalComments: 'eof',
  logLevel: 'warning',
  metafile: true,
});

const body = result.outputFiles[0].text;
const stray = [...body.matchAll(/\brequire\(\s*["']([^"']+)["']\s*\)/g)]
  .map(match => match[1])
  .filter(request => !HOST_MODULES.includes(request));
if (stray.length > 0) {
  throw new Error(`client bundle requires modules the DSH page does not provide: ${[...new Set(stray)].join(', ')}`);
}

const wrapped = `/* ${pkg.name} ${pkg.version} — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: ${JSON.stringify(pkg.name)},
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
${body}
      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
`;

await mkdir(dirname(outfile), { recursive: true });
await writeFile(outfile, wrapped, 'utf8');
const inputs = Object.keys(result.metafile.inputs);
console.log(`client: ${outfile.replace(`${root}/`, '')} ${(Buffer.byteLength(wrapped) / 1024).toFixed(0)} KiB from ${inputs.length} inputs`);
