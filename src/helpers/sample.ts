// Illustrative data for the UI mocks. None of it is real: swap freely.

export type Who = "owner" | "partner";
export const people: Record<Who, { name: string; initial: string }> = {
  owner: { name: "Mia", initial: "M" },
  partner: { name: "Leo", initial: "L" },
};

// The featured goal in the mocks.
export const adventure = {
  title: "Together in Lisbon",
  targetDate: new Date(2027, 3, 2),
  targetLabel: "Fri 2 Apr 2027",
  progress: 60,
};

export interface SampleTask {
  id: string;
  title: string;
  meta: string;
  who: Who;
  done: boolean;
}
export const sampleTasks: SampleTask[] = [
  { id: "t1", title: "Book the flights", meta: "Today · Lisbon", who: "owner", done: false },
  { id: "t2", title: "Plan Friday's video date", meta: "Today", who: "partner", done: false },
  { id: "t3", title: "Pick a hotel in Alfama", meta: "Today · Lisbon", who: "partner", done: true },
  { id: "t4", title: "Send the care package", meta: "Tomorrow", who: "owner", done: false },
];

// Days from today -> what's on (drives the dots in the two-week strip).
export type AgendaKind = "event" | "task" | "goal";
export const agenda: Record<number, AgendaKind[]> = {
  1: ["event"],
  3: ["task"],
  5: ["event", "task"],
  8: ["event"],
  10: ["task"],
  12: ["goal"],
};

export const budget = [
  { label: "Flights", spent: 310, planned: 400, color: "var(--viz-3)" },
  { label: "Date nights", spent: 95, planned: 180, color: "var(--viz-2)" },
  { label: "Visit fund · Lisbon", spent: 900, planned: 1500, color: "var(--viz-1)" },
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
    answers: { owner: "We finally booked the flights.", partner: "Cooking the same recipe on our Sunday call." },
  },
  {
    q: "What was hard?",
    hint: "Say it kindly. You're on the same team.",
    answers: {
      owner: "Missing you more than usual this week.",
      partner: "Our calls kept getting cut short.",
    },
  },
  {
    q: "What's one thing for next week?",
    hint: "Something you'll do together.",
    answers: { owner: "A movie night over video on Wednesday.", partner: "Plan day one in Lisbon." },
  },
] as const;

export const marqueeItems = [
  "The next visit",
  "Closing the distance",
  "The flight fund",
  "Video date night",
  "Sunday check-ins",
  "One day, the same city",
];

export const faqs = [
  {
    q: "Is Ourly made for long-distance couples?",
    a: "Yes. Ourly gives the two of you one shared space you can both open from anywhere: a calendar for visits and calls, a countdown to the next time you're together, goals and tasks you plan as a team, and short weekly check-ins that work well on a video call.",
  },
  {
    q: "How does my partner join?",
    a: "When you start a space, Ourly creates an invite code you can copy or share. Your partner signs in, chooses “Join with an invite code” and types it in, wherever they are. Codes expire, and each one works once.",
  },
  {
    q: "Is Ourly only for two people?",
    a: "Yes. A space is shared by the two of you, and everything in it is built around that: who's leading a goal, whose task it is, who paid.",
  },
  {
    q: "What happens in a check-in?",
    a: "You each answer four short questions: how the week felt, what went well, what was hard, and one thing for next week. It takes about 10 minutes, so it fits into a video call, and past check-ins stay in Our Space so you can look back.",
  },
  {
    q: "Can we save up for visits together?",
    a: "Yes. Set a monthly budget, log shared costs like flights, choose how to split them, and grow a savings fund for your next visit. Ourly keeps a running balance between you, and settling up brings it back to all square.",
  },
  {
    q: "How long is the beta free?",
    a: "One month, starting the day your partner joins your space. Everything in Ourly is included for both of you, and no card is needed.",
  },
  {
    q: "Will I be charged after the free month?",
    a: "No. We never ask for a card during the beta, so nothing renews automatically. We'll email you a few days before your month ends to explain your options.",
  },
  {
    q: "What happens to our data afterwards?",
    a: "It all stays. Your account moves to the free plan, and anything that becomes a Premium feature stays visible, read-only.",
  },
  {
    q: "How much does it cost?",
    a: "The first 100 couples can get lifetime Founding Couples access with a single payment of €29.99, and beta couples get first access to those spots. Once those spots are gone, Premium is €4.99 a month or €39.99 a year, and one subscription covers both of you.",
  },
];
