// Fails the build if the offer drifts: old prices anywhere in the source, or
// static copy in index.html / public/ that disagrees with src/helpers/offer.ts.
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

const offerSrc = await readFile(join(root, "src/helpers/offer.ts"), "utf8");
const constant = (name) => Number(new RegExp(`${name} = (\\d+)`).exec(offerSrc)?.[1]);
const spots = constant("FOUNDING_SPOTS");
const founding = constant("FOUNDING_PRICE");
const monthly = constant("MONTHLY_PRICE");
const yearly = constant("YEARLY_PRICE");

// Prices or terms the page must never show again.
const banned = [/29[.,]99/, /4[.,]99/, /49[.,]99/, /14[- ]day/i, /free trial/i, /storage limit/i];

async function files(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await files(p)));
    else if (/\.(tsx?|html|txt|xml|json|css)$/.test(entry.name)) out.push(p);
  }
  return out;
}

const problems = [];
const checked = [...(await files(join(root, "src"))), ...(await files(join(root, "public"))), join(root, "index.html")];
for (const file of checked) {
  const text = await readFile(file, "utf8");
  for (const re of banned) {
    if (re.test(text)) problems.push(`${file.replace(root, "")}: matches ${re}`);
  }
  // Any euro amount in static files must be one of the real prices.
  if (!file.endsWith(".ts") && !file.endsWith(".tsx")) {
    for (const m of text.matchAll(/€\s?(\d+(?:[.,]\d+)?)/g)) {
      if (![founding, monthly, yearly].includes(Number(m[1]))) {
        problems.push(`${file.replace(root, "")}: unexpected price ${m[0]}`);
      }
    }
  }
}

const html = await readFile(join(root, "index.html"), "utf8");
if (!html.includes(`first ${spots} founding couples`)) {
  problems.push(`index.html: meta description should mention the first ${spots} founding couples`);
}

if (problems.length) {
  console.error("check-offer: the offer is inconsistent:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`check-offer: ok (${spots} spots, €${founding} lifetime, €${monthly}/month, €${yearly}/year)`);
