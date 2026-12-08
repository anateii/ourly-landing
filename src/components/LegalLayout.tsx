import type { ReactNode } from "react";
import Footer from "./Footer";
import Nav from "./Nav";
import { NEW_TAB } from "../helpers/links";

type Props = Readonly<{
  /** Small uppercase label above the title */
  kicker?: string;
  title: ReactNode;
  /** Shown under the title, e.g. "Last updated: …" */
  meta?: ReactNode;
  /** Sections for the "On this page" sidebar, as [id, label] */
  toc?: [string, string][];
  children: ReactNode;
}>;

// Shared shell for the legal pages: the landing page's nav and footer, on the
// light theme, with an optional sticky table of contents. Each page's <title>
// and description are set at build time (scripts/prerender.mjs).
export default function LegalLayout({ kicker = "Legal", title, meta, toc, children }: Props) {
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

export function LegalSection({
  id,
  title,
  children,
}: Readonly<{ id: string; title: string; children: ReactNode }>) {
  return (
    <section id={id} className="legal-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** A note that still needs an answer before launch. Highlighted so it can't be missed. */
export function Todo({ children }: Readonly<{ children: ReactNode }>) {
  return <mark className="legal-todo">[{children}]</mark>;
}

export function ExtLink({ href }: Readonly<{ href: string }>) {
  return (
    <a href={href} {...NEW_TAB}>
      {href}
    </a>
  );
}

export function Email({ address }: Readonly<{ address: string }>) {
  return <a href={`mailto:${address}`}>{address}</a>;
}

/** "Last updated: 8 December 2026". Change the date whenever the page's text changes. */
export function LastUpdated({ iso }: Readonly<{ iso: string }>) {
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
