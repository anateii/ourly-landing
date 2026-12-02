import LegalLayout, { Email, ExtLink, LastUpdated, LegalSection, Todo } from "../components/LegalLayout";

// Items in <Todo> are open questions to settle before launch (see PrivacyPolicy.tsx).

const sections = {
  what: "1. What are cookies?",
  essential: "2. Essential technologies",
  analytics: "3. Analytics",
  auth: "4. Third-party authentication",
  ads: "5. Advertising and marketing",
  used: "6. Technologies used",
  manage: "7. Managing your preferences",
  changes: "8. Changes to this Cookie Policy",
  contact: "9. Contact",
};

const categories = [
  ["Authentication", "Secure login and account sessions"],
  ["Security", "Protecting accounts and preventing abuse"],
  ["Functional storage", "Maintaining essential application functionality"],
  ["Analytics", "Understanding website usage and performance"],
];

export default function Cookies() {
  return (
    <LegalLayout
      docTitle="Cookie Policy"
      title={
        <>
          Cookie <span className="serif grad-a">Policy</span>
        </>
      }
      meta={<LastUpdated page="cookies" />}
      toc={Object.entries(sections)}
    >
      <p className="legal-intro">
        This Cookie Policy explains how Ourly uses cookies and similar technologies across its
        websites and web application.
      </p>

      <LegalSection id="what" title={sections.what}>
        <p>Cookies are small text files stored on your device when you visit a website.</p>
        <p>
          Similar technologies, including local storage and session storage, may also be used to
          maintain website functionality and store preferences.
        </p>
      </LegalSection>

      <LegalSection id="essential" title={sections.essential}>
        <p>Ourly uses technologies necessary to provide its services, including:</p>
        <ul>
          <li>User authentication.</li>
          <li>Session management.</li>
          <li>Account security.</li>
          <li>Fraud and abuse prevention.</li>
          <li>Essential application functionality.</li>
        </ul>
        <p>
          These technologies are used where necessary to provide services explicitly requested by
          users.
        </p>

        <h3>Clerk authentication</h3>
        <p>Ourly uses Clerk to manage authentication and user sessions.</p>
        <p>
          Clerk may use cookies and similar technologies to maintain secure authentication sessions and
          enable users to remain signed in.
        </p>
        <p>
          Privacy information: <ExtLink href="https://clerk.com/legal/privacy" />
        </p>
      </LegalSection>

      <LegalSection id="analytics" title={sections.analytics}>
        <p>
          Ourly uses Vercel Web Analytics to understand how visitors interact with its websites and to
          improve the user experience.
        </p>
        <p>
          Vercel Web Analytics is designed to provide website analytics without relying on third-party
          tracking cookies.
        </p>
        <p>
          The information processed may include page visits, referring websites, browser information,
          device categories and approximate geographical information.
        </p>
        <p>
          Privacy information: <ExtLink href="https://vercel.com/legal/privacy-policy" />
        </p>
        <p>
          Ourly will obtain consent where required by applicable law for analytics or other
          non-essential technologies.
        </p>
      </LegalSection>

      <LegalSection id="auth" title={sections.auth}>
        <p>
          If you choose to sign in using Google, Google may use its own cookies and authentication
          technologies as part of the sign-in process.
        </p>
        <p>These technologies are subject to Google's applicable privacy practices.</p>
        <p>
          Privacy information: <ExtLink href="https://policies.google.com/privacy" />
        </p>
      </LegalSection>

      <LegalSection id="ads" title={sections.ads}>
        <p>
          Ourly does not currently use advertising cookies, behavioral advertising trackers or
          cross-site advertising pixels.
        </p>
        <p>
          If we introduce such technologies in the future, this Cookie Policy will be updated and
          appropriate consent mechanisms will be implemented where required.
        </p>
      </LegalSection>

      <LegalSection id="used" title={sections.used}>
        <p>Ourly uses the following categories of technologies:</p>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(([category, purpose]) => (
                <tr key={category}>
                  <th scope="row">{category}</th>
                  <td>{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A detailed inventory of cookies and storage technologies, including their providers and
          expiration periods, will be maintained according to the actual technologies used by Ourly.
        </p>
        <p>
          <Todo>Insert verified cookie and storage inventory before publication.</Todo>
        </p>
      </LegalSection>

      <LegalSection id="manage" title={sections.manage}>
        <p>You can manage or delete cookies through your browser settings.</p>
        <p>
          Disabling essential cookies may prevent certain features, including authentication and
          account access, from functioning correctly.
        </p>
        <p>
          Where consent is required for optional technologies, users will be able to manage or
          withdraw their preferences through the applicable consent controls.
        </p>
      </LegalSection>

      <LegalSection id="changes" title={sections.changes}>
        <p>We may update this Cookie Policy when our technologies or legal requirements change.</p>
      </LegalSection>

      <LegalSection id="contact" title={sections.contact}>
        <p>For questions about cookies, tracking technologies or privacy, contact:</p>
        <p className="legal-contact-line">
          <Email address="info@ourlyapp.com" />
        </p>
        <p>
          For further information, see our <a href="/privacy">Privacy Policy</a> at{" "}
          <ExtLink href="https://www.ourlyapp.com/privacy" />.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
