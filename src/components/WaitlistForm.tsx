import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Heart, LoaderCircle, Send } from "lucide-react";
import { track, type FormLocation } from "../helpers/analytics";
import { PRIVACY_URL, partnerShare } from "../helpers/links";
import { offer } from "../helpers/offer";
import { joinWaitlist, useJoined } from "../helpers/waitlist";

type Props = Readonly<{
  form: FormLocation;
  cta: string;
  note: string;
  inputId?: string;
}>;

// After joining: the confirmation, and a way to tell your partner.
function Joined({ focusOnMount }: Readonly<{ focusOnMount: boolean }>) {
  const headingRef = useRef<HTMLParagraphElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  const share = async () => {
    if (typeof navigator.share === "function") {
      track("partner_share_clicked", { method: "share" });
      try {
        await navigator.share(partnerShare);
      } catch {
        // Closed the share sheet: nothing to do.
      }
      return;
    }
    track("partner_share_clicked", { method: "copy" });
    try {
      await navigator.clipboard.writeText(`${partnerShare.text} ${partnerShare.url}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="wl-done" role="status">
      <span className="wl-done-icon" aria-hidden="true">
        <Heart size={22} fill="currentColor" />
      </span>
      <div className="wl-done-copy">
        <p className="wl-done-title" ref={headingRef} tabIndex={-1}>
          You're on the list!
        </p>
        <p>
          Thank you for being part of Ourly's beginning. We'll email you when beta access becomes
          available. Until then, keep building your future together.
        </p>
        <button type="button" className="wl-share" onClick={share}>
          {copied ? (
            <>
              <Check aria-hidden="true" size={18} /> Link copied. Send it to your person.
            </>
          ) : (
            <>
              <Send aria-hidden="true" size={18} /> Share Ourly with your partner
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function WaitlistForm({ form, cta, note, inputId }: Props) {
  const joined = useJoined();
  const autoId = useId();
  const id = inputId ?? `email-${autoId}`;
  const errorId = `${id}-error`;
  const noteId = `${id}-note`;

  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedHere, setSubmittedHere] = useState(false);
  const started = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (joined) return <Joined focusOnMount={submittedHere} />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return; // one request at a time
    if (form === "hero") track("hero_cta_clicked", { action: "submit" });
    else track("final_cta_clicked");

    setBusy(true);
    setError(null);
    const result = await joinWaitlist(email, form, honeypot);
    setBusy(false);

    if (result.ok) {
      track("waitlist_signup_success", { form });
      setSubmittedHere(true);
    } else {
      track("waitlist_signup_error", { form, reason: result.reason });
      setError(result.message);
      inputRef.current?.focus();
    }
  };

  return (
    <form className="wl" onSubmit={onSubmit} noValidate aria-busy={busy}>
      <div className="wl-row">
        <label htmlFor={id} className="sr-only">
          Your email address
        </label>
        <input
          ref={inputRef}
          id={id}
          className="wl-input"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Your email address"
          required
          value={email}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${errorId} ${noteId}`}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
            if (!started.current) {
              started.current = true;
              track("waitlist_form_started", { form });
            }
          }}
        />
        <button type="submit" className="btn-white wl-submit" disabled={busy}>
          {busy ? (
            <>
              <LoaderCircle className="spin" aria-hidden="true" size={20} /> Joining…
            </>
          ) : (
            <>
              {cta} <ArrowRight className="arrow" aria-hidden="true" size={20} />
            </>
          )}
        </button>
      </div>

      {/* Hidden from people; a bot that fills every field fills this too. */}
      <div className="wl-hp" aria-hidden="true">
        <label>
          Leave this empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <p id={errorId} className="wl-error" aria-live="polite">
        {error}
      </p>
      <div id={noteId} className="wl-notes">
        <p className="wl-note">{note}</p>
        <p className="wl-privacy">
          {offer.emailNote} <a href={PRIVACY_URL}>Privacy policy</a>
        </p>
      </div>
    </form>
  );
}
