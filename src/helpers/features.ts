import { closeTheDistance, reunion, tripFund } from "./sample";

// The departures board: what Ourly does today, one "flight" each. Every line is
// checked against the app (repo our-next-chapter); the rows are the example
// couple's made-up plans. `big: "countdown"` shows the live days to the reunion.
export interface Feature {
  id: string;
  flight: string;
  name: string; // on the board
  status: string; // when not selected
  label: string; // above the panel heading
  tone: string; // label colour; 4.5:1 on white
  benefit: string;
  text: string;
  big?: { value: "countdown" | string; label: string };
  rows: { title: string; meta: string; tag: string }[];
}

const euro = (n: number) => `€${n.toLocaleString("en")}`;

export const features: Feature[] = [
  {
    id: "countdown",
    flight: "OU 101",
    name: "Reunion countdown",
    status: "On time",
    label: "Reunion countdowns",
    tone: "#b8325a",
    benefit: "Always have something to look forward to.",
    text: "Pin your next reunion to Home and count down the days until you're together again.",
    big: { value: "countdown", label: `days until ${reunion.title}` },
    rows: [
      { title: "Book the flights", meta: "Mia", tag: "Done" },
      { title: "Find a flat in Alfama", meta: "Leo", tag: "Done" },
      { title: "Plan day one together", meta: "Both", tag: "Next" },
    ],
  },
  {
    id: "goals",
    flight: "OU 202",
    name: "Shared goals",
    status: "On time",
    label: "Shared goals",
    tone: "#5b47d6",
    benefit: "Turn someday into a plan.",
    text: "From your next holiday to finally living in the same city, set shared goals, break them into steps and see who's leading.",
    rows: [
      { title: reunion.title, meta: "3 of 5 steps", tag: `${reunion.progress}%` },
      {
        title: closeTheDistance.title,
        meta: `by ${closeTheDistance.when}`,
        tag: `${Math.round((closeTheDistance.stepsDone / closeTheDistance.stepsTotal) * 100)}%`,
      },
      { title: "Learn Portuguese", meta: "Mia is leading", tag: "20%" },
    ],
  },
  {
    id: "tasks",
    flight: "OU 303",
    name: "Shared tasks",
    status: "On time",
    label: "Tasks",
    tone: "#26734a",
    benefit: "Share the little things that make the big things happen.",
    text: "Flights, bookings, documents and everyday jobs, and always know who's doing what.",
    rows: [
      { title: "Check in for the flight", meta: "Thu", tag: "Mia" },
      { title: "Send the flat address", meta: "Today", tag: "Leo" },
      { title: "Renew passport", meta: "This week", tag: "Mia" },
    ],
  },
  {
    id: "calendar",
    flight: "OU 404",
    name: "Shared calendar",
    status: "On time",
    label: "Calendar",
    tone: "#a34c14",
    benefit: "Make time for each other.",
    text: "Visits, video dates, task due dates and goal deadlines in one calendar you both see.",
    rows: [
      { title: "Weekly video call", meta: "Sun 20:00", tag: "Date" },
      { title: "Movie night, on video", meta: "Wed 21:00", tag: "Date" },
      { title: "Flight to Lisbon", meta: reunion.targetLabel, tag: "Travel" },
    ],
  },
  {
    id: "finances",
    flight: "OU 505",
    name: "Trip fund",
    status: "On time",
    label: "Finances",
    tone: "#1c6f69",
    benefit: "Build your future, one saving at a time.",
    text: "Save for the next ticket together, split shared costs, settle up and plan a monthly budget.",
    big: { value: euro(tripFund.saved), label: `of ${euro(tripFund.target)} saved for Lisbon` },
    rows: [
      { title: "Mia added to the trip fund", meta: "This month", tag: `+${euro(tripFund.monthlyEach)}` },
      { title: "Leo added to the trip fund", meta: "This month", tag: `+${euro(tripFund.monthlyEach)}` },
      { title: "Flights and trains", meta: "Budget", tag: "€310 of €400" },
    ],
  },
  {
    id: "checkins",
    flight: "OU 606",
    name: "Weekly check-in",
    status: "Sunday",
    label: "Check-ins",
    tone: "#b8325a",
    benefit: "Don't just plan together. Grow together.",
    text: "Four short questions you answer together, and a place to celebrate the little wins.",
    rows: [
      { title: "How did this week feel?", meta: "Mia · Leo", tag: "Good · Great" },
      { title: "What went well?", meta: "Mia", tag: "Flights booked" },
      { title: "Win: Lisbon is happening", meta: "Leo cheered", tag: "♥ 1" },
    ],
  },
  {
    id: "memories",
    flight: "OU 707",
    name: "Memories and notes",
    status: "On time",
    label: "Memories and notes",
    tone: "#8a460a",
    benefit: "Keep your favourite moments close.",
    text: "Add photos, journal entries and notes to your goals, so the trips you planned become memories you keep.",
    rows: [
      { title: "Sunset at the Miradouro", meta: "Photo", tag: "Lisbon" },
      { title: "Our first night in Alfama", meta: "Journal", tag: "Mia" },
      { title: "Day one in Lisbon", meta: "Note", tag: "3 ideas" },
    ],
  },
];
