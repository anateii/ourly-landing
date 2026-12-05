// The waitlist endpoint, with the Neon driver replaced by a fake.
// Run with `npm test`.
import { beforeEach, describe, mock, test } from "node:test";
import assert from "node:assert/strict";

type Row = { email: string; form: string; utm_source: string | null };
const table: Row[] = [];
let failNext = false;

mock.module("@neondatabase/serverless", {
  namedExports: {
    neon: () => async (_strings: TemplateStringsArray, ...values: unknown[]) => {
      if (failNext) {
        failNext = false;
        throw new Error("connection refused");
      }
      const [email, form, utm_source] = values as [string, string, string | null];
      if (table.some((r) => r.email === email)) return [];
      table.push({ email, form, utm_source });
      return [{ id: table.length }];
    },
  },
});

const { POST, parseSignup } = await import("../api/waitlist.ts");
const env = (globalThis as unknown as { process: { env: Record<string, string | undefined> } })
  .process.env;

const post = (body: unknown, contentType = "application/json") =>
  POST(
    new Request("http://localhost/api/waitlist", {
      method: "POST",
      headers: { "content-type": contentType },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

beforeEach(() => {
  table.length = 0;
  env.DATABASE_URL = "postgres://fake";
});

describe("parseSignup", () => {
  test("trims and lower-cases the email", () => {
    assert.equal(parseSignup({ email: "  Mia@Example.COM " })?.email, "mia@example.com");
  });
  test("rejects bad emails", () => {
    for (const email of ["", "mia", "mia@", "mia@example", "mia @example.com", 42]) {
      assert.equal(parseSignup({ email }), null, String(email));
    }
  });
  test("keeps known forms only and cleans the utm source", () => {
    const s = parseSignup({ email: "a@b.co", form: "evil", utmSource: " Insta<gram> " });
    assert.equal(s?.form, "unknown");
    assert.equal(s?.utmSource, "instagram");
  });
});

describe("POST /api/waitlist", () => {
  test("adds a new email: 201", async () => {
    const res = await post({ email: "mia@example.com", form: "hero", utmSource: "tiktok" });
    assert.equal(res.status, 201);
    assert.deepEqual(await res.json(), { ok: true });
    assert.deepEqual(table, [{ email: "mia@example.com", form: "hero", utm_source: "tiktok" }]);
  });

  test("a duplicate is stored once and answers like a success", async () => {
    await post({ email: "mia@example.com", form: "hero" });
    const res = await post({ email: "MIA@example.com", form: "final" });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    assert.equal(table.length, 1);
  });

  test("invalid email: 400, nothing stored", async () => {
    const res = await post({ email: "not-an-email" });
    assert.equal(res.status, 400);
    assert.equal(table.length, 0);
  });

  test("honeypot filled: looks like success, nothing stored", async () => {
    const res = await post({ email: "bot@example.com", website: "http://spam" });
    assert.equal(res.status, 201);
    assert.equal(table.length, 0);
  });

  test("not JSON: 415; broken JSON: 400; oversized: 413", async () => {
    assert.equal((await post("email=a@b.co", "application/x-www-form-urlencoded")).status, 415);
    assert.equal((await post("{oops")).status, 400);
    assert.equal((await post({ email: "a@b.co", pad: "x".repeat(3000) })).status, 413);
  });

  test("no DATABASE_URL: 503, never a false success", async () => {
    delete env.DATABASE_URL;
    const res = await post({ email: "mia@example.com" });
    assert.equal(res.status, 503);
  });

  test("database error: 500", async () => {
    failNext = true;
    const res = await post({ email: "mia@example.com" });
    assert.equal(res.status, 500);
    assert.equal(table.length, 0);
  });
});
