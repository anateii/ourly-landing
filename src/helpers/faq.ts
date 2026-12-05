import {
  FOUNDING_PRICE,
  FOUNDING_SPOTS,
  MONTHLY_PRICE,
  YEARLY_PRICE,
  euros,
  offer,
} from "./offer";

// Every answer here is checked against the app (repo our-next-chapter). Update
// them when the product changes: a wrong FAQ answer costs more trust than a
// missing one.
export const faqs = [
  {
    q: "What is Ourly?",
    a: "Ourly is a shared planning app for couples, built with long-distance relationships in mind. It gives the two of you one private space for your next reunion, shared goals, tasks, a calendar, money you're saving together and regular check-ins.",
  },
  {
    q: "Is Ourly designed specifically for long-distance couples?",
    a: "Yes. Ourly works for any couple planning a life together, but it's shaped around what long-distance couples deal with: counting down to the next visit, saving for flights, splitting costs, planning the move that closes the distance, and staying close between calls.",
  },
  {
    q: "How does Ourly help long-distance relationships?",
    a: "It puts the plans that usually live in scattered messages, notes and spreadsheets in one place you both see. You get a countdown to your next reunion, goals broken into steps with someone leading each, shared savings, and check-ins that make time to talk about how things are really going.",
  },
  {
    q: "Do both partners need an account?",
    a: "Yes. One of you creates your shared space, then sends your partner an invite code. They sign up, enter the code and you're both in the same space. Invite codes work once and expire after 7 days, so you can always make a new one. For the waitlist, though, one email per couple is enough.",
  },
  {
    q: "Can we use Ourly if we live in different countries?",
    a: "Yes. Ourly runs in the browser, so you can each use it from wherever you are. One thing to know: money in Finances is currently shown in euros.",
  },
  {
    q: "How much does Ourly cost?",
    a: `After the founding offer ends, Ourly will cost ${euros(MONTHLY_PRICE)} a month or ${euros(YEARLY_PRICE)} a year per couple. Both partners and every feature are included in either plan. Founding couples get their first month free, then lifetime access for a one-time ${euros(FOUNDING_PRICE)}.`,
  },
  {
    q: "What is included in the founding couple offer?",
    a: `It's for the first ${FOUNDING_SPOTS} couples: your first month free, then the option of lifetime access for one payment of ${euros(FOUNDING_PRICE)}. That covers both of you and every feature, with no subscription. You'll also be among the first to use Ourly and tell us what to build next.`,
  },
  {
    q: "How will the first 100 couples be chosen?",
    a: offer.selection,
  },
  {
    q: "What happens after the first free month?",
    a: `You decide. If you'd like to keep using Ourly, you can buy lifetime access for a one-time ${euros(FOUNDING_PRICE)}. There's no subscription to cancel and you won't be charged automatically.`,
  },
  {
    q: `Is the ${euros(FOUNDING_PRICE)} lifetime price for both partners?`,
    a: `Yes. One payment of ${euros(FOUNDING_PRICE)} covers your whole shared space, so both of you get lifetime access.`,
  },
  {
    q: "Do I need to pay to join the waitlist?",
    a: "No. Joining is free and only needs your email address. No payment details, no credit card.",
  },
  {
    q: "When will I receive access to the beta?",
    a: "We haven't set a launch date yet. We'll email you as soon as the beta opens, with your invitation and everything you need to get started.",
  },
  {
    q: "Is Ourly available on mobile?",
    a: "Not yet. Ourly is a web app that currently works in a browser on a computer (laptop or desktop). Phone and tablet screens aren't supported yet. Native apps for iPhone and Android are planned, but they aren't available today.",
  },
  {
    q: "Is our shared relationship information private?",
    a: "Yes. Your space is private to the two of you. You sign in to see it, and Ourly checks that you belong to a space before showing anything inside it, so only you and your partner can see your plans, finances and check-ins.",
  },
];
