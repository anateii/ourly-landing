import { Heart } from "lucide-react";

// Set these to show a real name and photo (e.g. "/founder.webp", 400 x 400).
// Until then the portrait slot shows the heart mark and no name is invented.
const FOUNDER_NAME: string | null = null;
const FOUNDER_PHOTO: string | null = null;

export default function Founder() {
  return (
    <section id="story" className="section section-narrow" aria-labelledby="story-title">
      <div className="founder reveal">
        <div className="founder-portrait">
          {FOUNDER_PHOTO ? (
            <img
              src={FOUNDER_PHOTO}
              alt={FOUNDER_NAME ? `${FOUNDER_NAME}, founder of Ourly` : "The founder of Ourly"}
              width={400}
              height={400}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span className="founder-placeholder" aria-hidden="true">
              <Heart size={40} fill="currentColor" />
            </span>
          )}
        </div>

        <div className="founder-copy">
          <p className="kicker">Our story</p>
          <h2 className="display display-sm" id="story-title">
            Built by someone who knows{" "}
            <span className="serif accent">what distance feels like.</span>
          </h2>
          <div className="founder-letter">
            <p>
              Ourly started with a simple question: why is it so difficult to organize a life
              together when you're living apart?
            </p>
            <p>
              As someone in a long-distance relationship, I know what it's like to count down the
              days until your next reunion, coordinate plans across different places and dream
              about the day you finally close the distance.
            </p>
            <p>
              I wanted a space that made all of those things feel a little easier. Somewhere we
              could plan, grow and build our future together.
            </p>
            <p>So I started building Ourly.</p>
            <p className="serif founder-sign">And now, I'm inviting you to be part of its beginning.</p>
          </div>
          {FOUNDER_NAME && <p className="founder-name">{FOUNDER_NAME}, founder of Ourly</p>}
        </div>
      </div>
    </section>
  );
}
