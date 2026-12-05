// Illustrative data for the UI mocks. None of it is real: Mia, Leo and their
// plans are invented to show what a long-distance couple's space looks like.

export type Who = "owner" | "partner";
export const people: Record<Who, { name: string; initial: string; city: string }> = {
  owner: { name: "Mia", initial: "M", city: "Milan" },
  partner: { name: "Leo", initial: "L", city: "Lisbon" },
};

// UTC dates, so the prerendered HTML and the browser agree (see helpers/time.ts).
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));

// The featured goal: what the Home countdown counts down to.
export const reunion = {
  title: "Reunion in Lisbon",
  targetDate: utc(2027, 4, 2),
  targetLabel: "Fri 2 Apr 2027",
  progress: 60,
  steps: [
    { title: "Book the flights", who: "owner" as Who, done: true },
    { title: "Find a flat in Alfama for the week", who: "partner" as Who, done: true },
    { title: "Plan day one together", who: "owner" as Who, done: false },
  ],
};

// The long-term goal: living in the same place.
export const closeTheDistance = {
  title: "Live in the same city",
  when: "1 Mar 2028",
  stepsDone: 2,
  stepsTotal: 6,
  next: "Compare job markets in Lisbon",
  steps: [
    { title: "Decide which city", done: true },
    { title: "Check visa and residency paperwork", done: true },
    { title: "Compare job markets in Lisbon", done: false },
    { title: "Save the moving fund", done: false },
  ],
};

export const tripFund = {
  name: "Lisbon trip fund",
  saved: 900,
  target: 1500,
  monthlyEach: 150,
};

export interface SampleTask {
  id: string;
  title: string;
  meta: string;
  who: Who;
  done: boolean;
}
export const sampleTasks: SampleTask[] = [
  { id: "t1", title: "Check in for the flight", meta: "Thu · Lisbon", who: "owner", done: false },
  { id: "t2", title: "Send the flat address", meta: "Today", who: "partner", done: false },
  { id: "t3", title: "Book the airport transfer", meta: "Today · Lisbon", who: "partner", done: true },
  { id: "t4", title: "Renew passport", meta: "This week", who: "owner", done: false },
];

// Days from today -> what's on (drives the dots in the two-week strip).
export type AgendaKind = "event" | "task" | "goal";
export const agenda: Record<number, AgendaKind[]> = {
  0: ["event"],
  3: ["task"],
  5: ["event", "task"],
  7: ["event"],
  10: ["task"],
  12: ["goal"],
};

// A few calendar entries, as the app's agenda lists them.
export const sampleEvents = [
  { when: "Sun · 20:00", title: "Weekly video call", kind: "Date" },
  { when: "Wed · 21:00", title: "Movie night, on video", kind: "Date" },
  { when: "Fri 2 Apr", title: "Flight to Lisbon", kind: "Travel" },
];

export const budget = [
  { label: "Flights and trains", spent: 310, planned: 400, color: "var(--viz-1)" },
  { label: "Date nights", spent: 95, planned: 180, color: "var(--viz-2)" },
  { label: "Savings · Lisbon trip fund", spent: 900, planned: 1500, color: "var(--viz-3)" },
];

// The four check-in questions and hints are the app's own (SpaceDialogs.tsx);
// the answers are made up.
export const moods = ["Great", "Good", "Okay", "Tough"] as const;
export type Mood = (typeof moods)[number];

export const checkInSteps = [
  {
    q: "How did this week feel?",
    hint: "One each. There are no wrong answers.",
    answers: null,
  },
  {
    q: "What went well?",
    hint: "Something you're glad about, big or small.",
    answers: {
      owner: "We finally booked the flights.",
      partner: "Our Sunday call ran for three hours.",
    },
  },
  {
    q: "What was hard?",
    hint: "Say it kindly. You're on the same team.",
    answers: {
      owner: "Long days at work, so our calls were short.",
      partner: "Missing you more than usual midweek.",
    },
  },
  {
    q: "What's one thing for next week?",
    hint: "Something you'll do together.",
    answers: { owner: "A movie night on video, Wednesday.", partner: "Plan day one in Lisbon." },
  },
] as const;

export const marqueeItems = [
  "The next reunion",
  "Closing the distance",
  "The flight fund",
  "Sunday video calls",
  "Same city, someday",
  "Our first flat",
];
