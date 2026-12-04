import { useEffect, useState } from "react";
import { JOIN_ID } from "../helpers/links";
import { useJoined } from "../helpers/waitlist";
import JoinLink from "./JoinLink";

// Phones only (CSS hides it from 821px up). Shows once the hero form has
// scrolled away and hides again when the closing form is on screen, so it
// never sits on top of a form or the footer.
export default function StickyCta() {
  const joined = useJoined();
  const [heroVisible, setHeroVisible] = useState(true);
  const [joinVisible, setJoinVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-email")?.closest("form") ?? null;
    const join = document.getElementById(JOIN_ID);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroVisible(e.isIntersecting);
        if (e.target === join) setJoinVisible(e.isIntersecting);
      }
    });
    if (hero) observer.observe(hero);
    if (join) observer.observe(join);
    return () => observer.disconnect();
  }, []);

  const show = !joined && !heroVisible && !joinVisible;

  return (
    <div className={show ? "sticky-cta show" : "sticky-cta"} inert={!show}>
      <JoinLink location="sticky" className="btn-white sticky-cta-btn">
        Join the founding couples
      </JoinLink>
    </div>
  );
}
