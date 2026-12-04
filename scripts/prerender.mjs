// Runs after `vite build`: renders the page to HTML and writes it, plus the
// structured data, into dist/index.html. See src/entry-server.tsx.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const indexPath = `${root}dist/index.html`;
const serverDir = `${root}dist-server`;

const { render, structuredData } = await import(`${serverDir}/entry-server.js`);

const template = await readFile(indexPath, "utf8");
const app = render();
// "<" is escaped so no answer text can close the script tag early.
const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");

const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

const html = template
  .replace(placeholder, `<div id="root">${app}</div>`)
  .replace("</head>", `  <script type="application/ld+json">${json}</script>\n  </head>`);

await writeFile(indexPath, html);
await rm(serverDir, { recursive: true, force: true });
console.log(`prerender: wrote ${(html.length / 1024).toFixed(0)} kB to dist/index.html`);
