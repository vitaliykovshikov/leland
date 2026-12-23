import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const html = await readFile('index.html','utf8');
const css = await readFile('viewer.css','utf8');

// Share the standalone controls and styles with the editor. Only static markup
// is bundled here. The editor supplies its current plan at mount time.
const main = html.match(/<main>[\s\S]*?<\/main>/)[0];
const report = html.match(/<dialog id="report"[\s\S]*?<\/dialog>/)[0];
const template = '<style>' + css + '</style>' + main + report;
await build({
  define: { VIEWER_TEMPLATE: JSON.stringify(template) },
  entryPoints: ['viewer.js'],
  outfile: 'dist/viewer.js',
  format: 'iife',
  bundle: true,
  minify: true,
  target: 'es2020',
  legalComments: 'inline',
  banner: { js: '/*! Three.js and OrbitControls · MIT · see LICENSES.txt */' }
});
const licenses = await Promise.all([
  ['Three.js and OrbitControls', 'three/LICENSE'],
  ['esbuild (build tool)', 'esbuild/LICENSE.md']
].map(async ([name, file]) => name + '\n\n' + await readFile('node_modules/' + file, 'utf8')));
await writeFile('dist/LICENSES.txt', licenses.join('\n'));
const js = await readFile('dist/viewer.js');
console.log('viewer.js', js.length, 'bytes, gzip', gzipSync(js).length, 'bytes');

// Produce a portable copy for testing on a second device without a server.
const logo = await readFile('../logo.svg','base64');
const portable = html
  .replaceAll('../logo.svg', 'data:image/svg+xml;base64,' + logo)
  .replace('<link rel="stylesheet" href="viewer.css">', () => '<style>' + css + '</style>')
  .replace(/<script src="dist\/viewer\.js".*<\/script>/, () =>
    '<script>/*\n' + licenses.join('\n') + '\n*/\n' +
    js.toString().replace(/<\/script/gi, '<\\/script') + '</script>');
await writeFile('dist/le-dacha-3d.html', portable);
