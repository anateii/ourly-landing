// Shared by the form (instant feedback) and api/waitlist.ts (the real check).
// Deliberately simple: one @, something before it, a dot in the domain, no
// spaces. Strict RFC parsing rejects real addresses more often than it helps.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MAX_EMAIL_LENGTH = 254;

export const normalizeEmail = (raw: string) => raw.trim().toLowerCase();

export const isValidEmail = (email: string) =>
  email.length <= MAX_EMAIL_LENGTH && EMAIL.test(email);
