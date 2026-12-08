// Renders every page (src/routes.tsx) to HTML at build time and writes one file
// per route into dist/, each with its own title, description and canonical URL.
// The browser then hydrates it (src/main.tsx).
// Run after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const ssrDir = `${root}dist-ssr`;
const SITE = "https://ourlyapp.com";

const { render, routes } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(`${root}dist/index.html`, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Swaps one attribute value in the tag that matches `tag`, failing loudly if
// the template changed shape.
function setAttr(html, tag, attr, value) {
  const re = new RegExp(`(${tag}[^>]*?${attr}=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: no ${tag} with ${attr} in index.html`);
  return html.replace(re, `$1${escape(value)}$2`);
}

for (const route of routes) {
  let html = template;
  if (route.path !== "/") {
    const url = `${SITE}${route.path}`;
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(route.title)}</title>`);
    html = setAttr(html, '<meta\\s+name="description"', "content", route.description);
    html = setAttr(html, '<link rel="canonical"', "href", url);
    html = setAttr(html, '<meta property="og:url"', "content", url);
    html = setAttr(html, '<meta property="og:title"', "content", route.title);
    html = setAttr(html, '<meta\\s+property="og:description"', "content", route.description);
    html = setAttr(html, '<meta name="twitter:title"', "content", route.title);
    html = setAttr(html, '<meta\\s+name="twitter:description"', "content", route.description);
    // The structured data describes the app; it belongs on the home page only.
    html = html.replace(/\s*<!-- Structured data[\s\S]*?<\/script>/, "");
  }
  const body = render(route.path);
  await writeFile(`${root}dist/${route.file}`, html.replace(marker, `<div id="root">${body}</div>`));
  console.log(`prerender: ${route.path} -> dist/${route.file} (${(body.length / 1024).toFixed(1)} kB)`);
}

await rm(ssrDir, { recursive: true, force: true });
