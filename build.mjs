import { mkdir, readFile, copyFile, writeFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const output = new URL('./dist/', import.meta.url);
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'data.js', 'locale.js', 'spanish.js']) {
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
await writeFile(new URL('sitemap.xml', output),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://miranha-self.vercel.app/</loc></url></urlset>\n');
await writeFile(new URL('robots.txt', output),
  'User-agent: *\nAllow: /\nSitemap: https://miranha-self.vercel.app/sitemap.xml\n');
console.log('Site e catálogo gerados em dist/.');
