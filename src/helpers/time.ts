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

export const greeting = (now: number | null) => {
  if (now === null) return "Hello";
  const h = new Date(now).getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

// "118 days to go" + "and 11 h 10 min 05 s", like the app's Countdown (which
// stops at minutes; the landing page adds seconds so it visibly ticks).
// Before hydration: whole days from the reference moment, no clock.
export const countdown = (target: Date, now: number | null) => {
  const left = target.getTime() - (now ?? REFERENCE_NOW);
  if (left <= 0) return { big: "It's here!", rest: "" };
  const days = Math.floor(left / DAY);
  if (now === null) return { big: `${days} ${days === 1 ? "day" : "days"} to go`, rest: "" };
  const hours = Math.floor((left % DAY) / HOUR);
  const minutes = Math.floor((left % HOUR) / MINUTE);
  const seconds = Math.floor((left % MINUTE) / SECOND);
  const clock = `${hours} h ${minutes} min ${String(seconds).padStart(2, "0")} s`;
  return days > 0
    ? { big: `${days} ${days === 1 ? "day" : "days"} to go`, rest: `and ${clock}` }
    : { big: `${clock} to go`, rest: "" };
};

// Whole days until a date, for the small countdown cards (same rounding as countdown()).
export const daysUntil = (target: Date, now: number | null) =>
  Math.max(0, Math.floor((target.getTime() - (now ?? REFERENCE_NOW)) / DAY));

// The next `count` days starting today, for the "Next two weeks" strip. Before
// hydration, the reference day in UTC so server and browser agree.
export const upcomingDays = (count: number, loadedAt: number | null) => {
  const timeZone = loadedAt === null ? "UTC" : undefined;
  const weekday = new Intl.DateTimeFormat("en", { weekday: "short", timeZone });
  const dayNum = new Intl.DateTimeFormat("en", { day: "numeric", timeZone });
  const start = loadedAt ?? REFERENCE_NOW;
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start + i * DAY);
    return { offset: i, weekday: weekday.format(d), day: Number(dayNum.format(d)) };
  });
};
