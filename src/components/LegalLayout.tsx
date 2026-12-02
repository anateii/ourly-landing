import { useEffect, type ReactNode } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import { NEW_TAB } from "../helpers/links";

type Props = {
  /** Browser tab title */
  docTitle: string;
  /** Small uppercase label above the title */
  kicker?: string;
  title: ReactNode;
  /** Shown under the title, e.g. "Last updated: …" */
  meta?: ReactNode;
  /** Sections for the "On this page" sidebar, as [id, label] */
  toc?: [string, string][];
  children: ReactNode;
};

// Shared shell for the legal pages: the same nav and footer as the landing
// page, on the light theme, with an optional sticky table of contents.
export default function LegalLayout({ docTitle, kicker = "Legal", title, meta, toc, children }: Props) {
  useEffect(() => {
    document.title = `${docTitle} · Ourly`;
  }, [docTitle]);

  return (
    <div className="page theme-light legal-page" id="top">
      <div className="legal-glow" aria-hidden="true">
        <div className="orb orb-violet legal-orb-1" />
        <div className="orb orb-coral legal-orb-2" />
      </div>
      <Nav />
      <main>
        <header className="legal-hero">
          <p className="kicker">{kicker}</p>
          <h1 className="display display-md">{title}</h1>
          {meta && <p className="legal-meta">{meta}</p>}
        </header>

        <div className={toc ? "legal-body" : "legal-body legal-body-single"}>
          {toc && (
            <nav className="legal-toc" aria-label="On this page">
              <p className="legal-toc-title">On this page</p>
              <ol>
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <article className="legal-article">{children}</article>
        </div>
      </main>
      <div className="legal-end theme-dark">
        <Footer />
      </div>
    </div>
  );
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="legal-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** A note that still needs an answer before launch. Highlighted so it can't be missed. */
export function Todo({ children }: { children: ReactNode }) {
  return <mark className="legal-todo">[{children}]</mark>;
}

export function ExtLink({ href }: { href: string }) {
  return (
    <a href={href} {...NEW_TAB}>
      {href}
    </a>
  );
}

export function Email({ address }: { address: string }) {
  return <a href={`mailto:${address}`}>{address}</a>;
}

/** "Last updated: 2 December 2026", from the page file's last commit (see vite.config.ts). */
export function LastUpdated({ page }: { page: keyof typeof __LEGAL_DATES__ }) {
  const iso = __LEGAL_DATES__[page];
  const date = new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <>
      <strong>Last updated:</strong> <time dateTime={iso}>{date}</time>
    </>
  );
}
