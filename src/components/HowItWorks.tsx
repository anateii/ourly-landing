import JoinLink from "./JoinLink";

const EXAMPLE_CODE = "LISB0N27"; // invite codes are 8 letters/digits

// The app's onboarding, in three steps: name the space and pick a check-in
// rhythm (Onboarding.tsx steps 1-2), invite your partner (step 3), then use it.
const steps = [
  {
    title: "Create your shared space",
    text: "Give your relationship its own little corner of the internet. Name it and choose how often you'd like to check in.",
  },
  {
    title: "Invite your person",
    text: "Send your partner an invite code. They sign up, enter it, and you're both in the same space.",
    code: EXAMPLE_CODE,
  },
  {
    title: "Start building together",
    text: "Plan your next reunion, set shared goals and create a future you can both look forward to.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="section" aria-labelledby="how-title">
      <div className="section-head reveal">
        <p className="kicker">Getting started</p>
        <h2 className="display" id="how-title">
          Two people. One space. <span className="serif accent">Three simple steps.</span>
        </h2>
      </div>

      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="reveal">
            <div className="card step">
              <span className={`step-num serif step-num-${i + 1}`} aria-hidden="true">
                {i + 1}
              </span>
              <span className="step-of">
                Step {i + 1} of {steps.length}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.code && (
                <p className="invite-code" role="img" aria-label={`Example invite code: ${s.code}`}>
                  {[...s.code].map((ch, n) => (
                    <span key={n} aria-hidden="true">
                      {ch}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="section-cta reveal">
        <JoinLink location="how_it_works" className="btn-dark">
          Join the founding couples
        </JoinLink>
      </div>
    </section>
  );
}
