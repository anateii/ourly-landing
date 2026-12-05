// The founding offer and standard prices: the one place they are written down.
// Every section, the FAQ and the meta description read from here, so the page
// can't drift out of step. (index.html's static meta tags repeat a few of these
// numbers; scripts/check-offer.mjs fails the build if they disagree.)

export const FOUNDING_SPOTS = 100;
export const FREE_MONTHS = 1;
export const FOUNDING_PRICE = 30; // euros, one payment, covers both partners
export const MONTHLY_PRICE = 5; // euros per month per couple, after the founding offer
export const YEARLY_PRICE = 39; // euros per year per couple, after the founding offer

export const euros = (n: number) => `€${n}`;

export const offer = {
  // Under the hero form
  heroNote: `${FREE_MONTHS} month free. ${euros(FOUNDING_PRICE)} lifetime access afterwards. No payment required to join.`,
  // Under the closing form
  finalNote: `Free to join. One month free at launch. Exclusive ${euros(FOUNDING_PRICE)} lifetime offer for founding couples.`,
  // What signing up means, near every form
  emailNote: "We'll only email you about beta access and the founding offer.",
  // How spots are allocated. Keep in step with the waitlist backend: it records
  // sign-up order (api/waitlist.ts) and does not reserve a spot.
  selection: `Joining the waitlist is free and doesn't reserve a spot. When the beta opens, we'll send invitations in the order people joined. The founding offer goes to the first ${FOUNDING_SPOTS} couples who accept their invitation and start their space.`,
};
