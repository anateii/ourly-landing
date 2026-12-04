import { neon } from "@neondatabase/serverless";
import { isValidEmail, normalizeEmail } from "../src/helpers/email.js";

// POST /api/waitlist { email, form, utmSource?, website? }
//
// Adds one email to the waitlist (schema: db/waitlist.sql). One partner joins
// for the couple, so only an email is required. The row's id records sign-up
// order, which is what beta invitations follow. Nothing here reserves a
// founding spot.
//
// Responses
//   201 { ok: true }   added
//   200 { ok: true }   already on the list: the same answer as "added", so the
//                      endpoint can't be used to check whether someone signed up
//   400 { error }      missing or invalid email
//   413 / 415          body too large / not JSON
//   500 / 503 { error } database error / DATABASE_URL not set
//
// Needs DATABASE_URL (a Neon Postgres connection string) in the Vercel project.

declare const process: { env: Record<string, string | undefined> };

const FORMS = new Set(["hero", "final"]);
const MAX_BODY = 2_000;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export type Signup = { email: string; form: string; utmSource: string | null; isBot: boolean };

// Validates and cleans the request body; null means "bad request".
export function parseSignup(body: unknown): Signup | null {
  if (typeof body !== "object" || body === null) return null;
  const b = body as Record<string, unknown>;
  if (typeof b.email !== "string") return null;

  const email = normalizeEmail(b.email);
  if (!isValidEmail(email)) return null;

  const form = typeof b.form === "string" && FORMS.has(b.form) ? b.form : "unknown";
  const utmSource =
    typeof b.utmSource === "string" && b.utmSource.trim()
      ? b.utmSource.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 64) || null
      : null;
  // A hidden field people never see; bots that fill every input fill it too.
  const isBot = typeof b.website === "string" && b.website.trim() !== "";

  return { email, form, utmSource, isBot };
}

export async function POST(req: Request) {
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ error: "Expected JSON" }, 415);
  }
  const text = await req.text();
  if (text.length > MAX_BODY) return json({ error: "Request too large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: "Expected JSON" }, 400);
  }

  const signup = parseSignup(body);
  if (!signup) return json({ error: "Please enter a valid email address." }, 400);

  // Pretend it worked, so bots don't learn to leave the field empty.
  if (signup.isBot) return json({ ok: true }, 201);

  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("waitlist: DATABASE_URL is not set");
    return json({ error: "The waitlist isn't available right now." }, 503);
  }

  try {
    const sql = neon(url);
    const rows = await sql`
      INSERT INTO waitlist (email, form, utm_source)
      VALUES (${signup.email}, ${signup.form}, ${signup.utmSource})
      ON CONFLICT (email) DO NOTHING
      RETURNING id`;
    return json({ ok: true }, rows.length > 0 ? 201 : 200);
  } catch (err) {
    console.error("waitlist: insert failed", err);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}
