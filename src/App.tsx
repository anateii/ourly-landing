import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Departures from "./components/Departures";
import Checkins from "./components/Checkins";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Founder from "./components/Founder";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import StickyCta from "./components/StickyCta";

// The landing page. Dark at both ends (the boarding-pass hero, the closing
// form) with a light "sheet" in between; each part sets its own theme class.
// Order follows the visitor's questions: what is it, what's inside, how does it
// feel, how do we start, why now, who's behind it, what about..., join.
export default function App() {
  return (
    <div className="page theme-dark" id="top">
      <a className="skip-link" href="#hero-email">
        Skip to the waitlist form
      </a>
      <Nav />
      <main>
        <Hero />
        <div className="sheet theme-light">
          <Departures />
          <Checkins />
          <HowItWorks />
          <Pricing />
          <Founder />
          <Faq />
        </div>
        <FinalCta />
      </main>
      <StickyCta />
    </div>
  );
}
