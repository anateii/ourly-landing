import { useSyncExternalStore } from "react";
import { isValidEmail, normalizeEmail } from "./email";

// Whether this browser has joined. Shared by every form on the page (join in
// the hero and the closing form says "You're on the list" too) and remembered
// across visits, so a returning visitor isn't asked again.
const KEY = "ourly:waitlist-joined";
const listeners = new Set<() => void>();

function readJoined() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false; // storage blocked (private mode, embedded browsers)
  }
}
let joined = typeof window === "undefined" ? false : readJoined();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

// false during the prerender and hydration, so the server HTML always shows the form.
export const useJoined = () =>
  useSyncExternalStore(
    subscribe,
    () => joined,
    () => false,
  );

function markJoined() {
  joined = true;
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // Not remembered across visits; this visit still shows the confirmation.
  }
  listeners.forEach((l) => l());
}

// Where a visitor came from, e.g. ?utm_source=instagram, for the sign-up row.
function utmSource() {
  try {
    const v = new URLSearchParams(location.search).get("utm_source");
    return v ? v.slice(0, 64) : undefined;
  } catch {
    return undefined;
  }
}

export type JoinResult =
  | { ok: true }
  | { ok: false; reason: "invalid_email" | "server" | "network"; message: string };

// Resolves ok only on a 2xx from the server: the confirmation never shows for a
// sign-up that wasn't stored.
export async function joinWaitlist(
  rawEmail: string,
  form: "hero" | "final",
  honeypot: string,
): Promise<JoinResult> {
  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    return {
      ok: false,
      reason: "invalid_email",
      message: "Please enter a valid email address, like name@example.com.",
    };
  }

  let res: Response;
  try {
    res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, form, utmSource: utmSource(), website: honeypot }),
    });
  } catch {
    return {
      ok: false,
      reason: "network",
      message: "We couldn't reach Ourly. Check your connection and try again.",
    };
  }

  if (res.ok) {
    markJoined();
    return { ok: true };
  }
  if (res.status === 400) {
    return {
      ok: false,
      reason: "invalid_email",
      message: "Please enter a valid email address, like name@example.com.",
    };
  }
  return {
    ok: false,
    reason: "server",
    message: "Something went wrong on our side and you're not on the list yet. Please try again in a moment.",
  };
}
