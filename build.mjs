import { mkdir, readFile, copyFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'data.js']) {
  await copyFile(new URL(file, import.meta.url), new URL(file, output));
}

const catalogUrl = process.env.PUBLIC_CATALOG_URL || '';
if (catalogUrl && new URL(catalogUrl).protocol !== 'https:') {
  throw new Error('PUBLIC_CATALOG_URL precisa ser uma URL HTTPS.');
}
await writeFile(new URL('runtime-config.js', output),
  `window.ARCHIVE_CONFIG = ${JSON.stringify({ catalogUrl })};\n`);

const context = { window: {} };
runInNewContext(await readFile(new URL('./data.js', import.meta.url), 'utf8'), context);
await writeFile(new URL('catalog.json', output),
  JSON.stringify(context.window.ARCHIVE_DATA, null, 2) + '\n');
console.log('Site e catálogo gerados em dist/.');
