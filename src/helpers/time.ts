import { useSyncExternalStore } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

// The page is prerendered at build time, and the browser's first render must
// match that HTML exactly. So time-based mock content renders from a fixed
// reference moment (in UTC) on the server and during hydration, then switches
// to the visitor's real clock and time zone straight after.
export const REFERENCE_NOW = Date.UTC(2026, 11, 1, 9, 0, 0);

// --- A clock that ticks every second (the hero countdown) ---
let now = typeof window === "undefined" ? REFERENCE_NOW : Date.now();
const tickers = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

function subscribeTick(cb: () => void) {
  tickers.add(cb);
  now = Date.now();
  timer ??= setInterval(() => {
    now = Date.now();
    tickers.forEach((t) => t());
  }, SECOND);
  return () => {
    tickers.delete(cb);
    if (tickers.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

// null during the prerender and hydration; the visitor's time after that.
export const useNow = () =>
  useSyncExternalStore(
    subscribeTick,
    () => now,
    () => null,
  );

// --- The moment the page loaded (doesn't tick: greeting, calendar strip, year) ---
const loadedAt = typeof window === "undefined" ? REFERENCE_NOW : Date.now();
const noop = () => () => {};
export const useLoadedAt = () =>
  useSyncExternalStore(
    noop,
    () => loadedAt,
    () => null,
  );

// Whole days until a date, for the small countdown cards (same rounding as countdown()).
export const daysUntil = (target: Date, now: number | null) =>
  Math.max(0, Math.floor((target.getTime() - (now ?? REFERENCE_NOW)) / DAY));

// --- The visitor's "reduce motion" setting (false during prerender/hydration) ---
const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia?.(REDUCE);
  mq?.addEventListener("change", cb);
  return () => mq?.removeEventListener("change", cb);
}
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia?.(REDUCE).matches ?? false,
    () => false,
  );
