import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Demo from "./components/Demo";
import Features from "./components/Features";
import OurSpace from "./components/OurSpace";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import Founder from "./components/Founder";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import StickyCta from "./components/StickyCta";

// The page is dark at both ends (hero, final call to action) with a light
// "sheet" in between. Each part sets its own theme class; see index.css.
// Order follows the visitor's questions: what is it, do they get us, how does
// it work, what's in it, why now, who's behind it, what about..., join.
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
          <Problem />
          <Demo />
          <Features />
          <OurSpace />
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
