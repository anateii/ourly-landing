// Renders the page to HTML at build time and puts it inside #root in
// dist/index.html. The browser then hydrates it (src/main.tsx).
// Run after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const html = render();

const template = await readFile(indexPath, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
await writeFile(indexPath, template.replace(marker, `<div id="root">${html}</div>`));
await rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${(html.length / 1024).toFixed(1)} kB of HTML into dist/index.html`);
