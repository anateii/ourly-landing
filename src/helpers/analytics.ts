import { track as vercelTrack } from "@vercel/analytics";

// The conversion funnel: visit (page view) -> CTA interaction -> form started ->
// successful sign-up. Event properties are fixed labels only: never an email
// address or anything a visitor typed.
//
// Custom events need a Vercel plan that includes them; on other plans the call
// is a no-op and page views still work. The waitlist table (with its `form`
// and `utm_source` columns) is the source of truth for sign-ups either way.
export type FormLocation = "hero" | "final";
export type CtaLocation = "nav" | "sticky" | "how_it_works" | "founding_offer";

type Events = {
  hero_cta_clicked: { action: "submit" | "see_how" };
  waitlist_cta_clicked: { location: CtaLocation };
  founding_offer_cta_clicked: Record<string, never>;
  final_cta_clicked: Record<string, never>;
  waitlist_form_started: { form: FormLocation };
  waitlist_signup_success: { form: FormLocation };
  waitlist_signup_error: { form: FormLocation; reason: "invalid_email" | "server" | "network" };
  partner_share_clicked: { method: "share" | "copy" };
};

export function track<E extends keyof Events>(event: E, props?: Events[E]) {
  try {
    vercelTrack(event, props);
  } catch {
    // Analytics must never break the page.
  }
}
