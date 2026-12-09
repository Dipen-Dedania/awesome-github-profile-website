import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  mode: 'production',
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [], entries: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const output = path.resolve(server.config.root, server.config.build.outDir);
  const manifest = JSON.parse(await readFile(path.join(output, '.vite/manifest.json'), 'utf8'));
  const { pages, getAbsoluteUrlForView } = await server.ssrLoadModule('/src/pages.js');
  const { default: Document } = await server.ssrLoadModule('/scripts/PageDocument.jsx');
  const entries = [];
  for (const [view, page] of Object.entries(pages)) {
    const directory = path.join(output, page.path.slice(1));
    const html = renderToStaticMarkup(createElement(Document, { view, entry: manifest['index.html'] }));
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), '<!doctype html>\n' + html);
    entries.push('  <url><loc>' + getAbsoluteUrlForView(view) + '</loc></url>');
  }
  await writeFile(path.join(output, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries, '</urlset>', '',
  ].join('\n'));
} finally {
  await server.close();
}
