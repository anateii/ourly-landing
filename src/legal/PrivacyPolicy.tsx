import LegalLayout, { LastUpdated, Email, ExtLink, LegalSection, Todo } from "../components/LegalLayout";

// Items in <Todo> are open questions to settle before launch. They render
// highlighted so they're easy to spot; remove each one once it's answered.

const sections = {
  who: "1. Who we are",
  collect: "2. Information we collect",
  waitlist: "3. The waitlist",
  use: "4. How and why we use your information",
  bases: "5. Legal bases for processing",
  shared: "6. Shared spaces and partner access",
  providers: "7. Third-party service providers",
  transfers: "8. International data transfers",
  retention: "9. Data retention",
  deletion: "10. Account deletion and relationship separation",
  rights: "11. Your privacy rights",
  security: "12. Data security",
  age: "13. Age requirements",
  cookies: "14. Cookies and analytics",
  changes: "15. Changes to this Privacy Policy",
  contact: "16. Contact",
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title={
        <>
          Privacy <span className="serif grad-a">Policy</span>
        </>
      }
      meta={<LastUpdated iso="2026-12-08" />}
      toc={Object.entries(sections)}
    >
      <p className="legal-intro">
        At Ourly, we believe that the life you build together deserves a private and secure space.
        This Privacy Policy explains how we collect, use, store and protect your personal information
        when you use our websites and services.
      </p>

      <LegalSection id="who" title={sections.who}>
        <p>Ourly is a digital platform designed to help couples organize, manage and enjoy their shared lives.</p>
        <p>This Privacy Policy applies to:</p>
        <ul>
          <li><ExtLink href="https://ourlyapp.com" /></li>
          <li><ExtLink href="https://www.ourlyapp.com" /></li>
          <li><ExtLink href="https://web.ourlyapp.com" /></li>
          <li>Related services operated by Ourly.</li>
        </ul>
        <p>The data controller responsible for processing your personal data is:</p>
        <dl className="legal-facts">
          <dt>Name</dt>
          <dd>Ana Maria Matei</dd>
          <dt>Country</dt>
          <dd>Italy</dd>
          <dt>Email</dt>
          <dd><Email address="info@ourlyapp.com" /></dd>
        </dl>
        <p>Ourly is currently operated by an individual.</p>
      </LegalSection>

      <LegalSection id="collect" title={sections.collect}>
        <h3>Account and profile information</h3>
        <p>When you register or use Ourly, we may collect:</p>
        <ul>
          <li>Your name and email address.</li>
          <li>Profile pictures.</li>
          <li>Account identifiers.</li>
          <li>Authentication information provided through our authentication providers.</li>
          <li>Account preferences and settings.</li>
        </ul>

        <h3>Relationship and shared space information</h3>
        <p>
          When you create or join a shared space, we process information that you and your partner
          voluntarily provide, including:
        </p>
        <ul>
          <li>Relationship dates and anniversaries.</li>
          <li>Calendar events and appointments.</li>
          <li>Shared tasks, plans and goals.</li>
          <li>Photographs and memories.</li>
          <li>Notes and journal entries.</li>
          <li>Shared expenses and financial records.</li>
          <li>Location information associated with plans, events or other content.</li>
        </ul>
        <p>
          Ourly does not require access to your bank account to record shared expenses.{" "}
          <Todo>Confirm that no banking integrations exist.</Todo>
        </p>
        <p>
          Location information is processed according to the features you use.{" "}
          <Todo>
            Specify whether location is manually entered, obtained from device permissions or
            collected through another mechanism.
          </Todo>
        </p>

        <h3>Technical and usage information</h3>
        <p>When you visit or use Ourly, certain technical information may be processed, including:</p>
        <ul>
          <li>Browser and device information.</li>
          <li>IP addresses processed by our infrastructure providers.</li>
          <li>Pages visited.</li>
          <li>Referring websites.</li>
          <li>Application performance and diagnostic information.</li>
          <li>Approximate geographical information, where applicable.</li>
        </ul>
        <p>
          We use Vercel Web Analytics to understand website usage and improve the service. It
          doesn't use cookies, and we never send it your email address or anything you type.
        </p>

        <h3>Sensitive information</h3>
        <p>
          Ourly does not intentionally require users to provide special categories of personal data,
          such as health information, religious beliefs, sexual orientation or biometric information.
        </p>
        <p>
          However, photographs, journal entries and other user-generated content may contain sensitive
          personal information.
        </p>
        <p>
          Please avoid uploading unnecessary sensitive information about yourself or another person.
          Where special-category data is processed, an appropriate legal condition under applicable data
          protection law must apply.
        </p>
      </LegalSection>

      <LegalSection id="waitlist" title={sections.waitlist}>
        <p>When you join the waitlist on ourlyapp.com, we collect:</p>
        <ul>
          <li>Your email address.</li>
          <li>The date and time you joined, and which form on the page you used.</li>
          <li>
            The campaign that brought you to the page, if the link you followed included one (for
            example &ldquo;instagram&rdquo;).
          </li>
        </ul>
        <p>
          We use this only to email you about Ourly's beta: your invitation when it opens and the
          founding couple offer. We send invitations in the order people joined. We don't add you
          to any other mailing list, and we don't sell or share your email address.
        </p>
        <p>
          We process it on the basis of your consent, which you give by submitting the form. You can
          withdraw it at any time by writing to <Email address="info@ourlyapp.com" />, and we will
          remove your email from the waitlist.
        </p>
        <p>
          The waitlist is stored in our database hosted by Neon. Invitations are sent from our
          business email. <Todo>Confirm which service will send the beta invitations.</Todo>
        </p>
      </LegalSection>

      <LegalSection id="use" title={sections.use}>
        <p>We process personal information to:</p>
        <ul>
          <li>Manage the waitlist and send beta invitations.</li>
          <li>Create and manage your account.</li>
          <li>Authenticate users.</li>
          <li>Enable shared spaces and partner invitations.</li>
          <li>Provide calendars, tasks, goals, memories and expense management.</li>
          <li>Store and display user-generated content.</li>
          <li>Maintain the security and functionality of Ourly.</li>
          <li>Respond to customer support and privacy requests.</li>
          <li>Understand and improve website performance.</li>
          <li>Comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do not sell your personal information or use your private relationship content for
          targeted advertising.
        </p>
        <p>
          <Todo>Confirm these statements against actual operations and provider arrangements.</Todo>
        </p>
      </LegalSection>

      <LegalSection id="bases" title={sections.bases}>
        <p>
          Where the General Data Protection Regulation (GDPR) applies, we rely on the following legal
          bases:
        </p>
        <p>
          <strong>Performance of a contract:</strong> Processing necessary to provide the services you
          request, including account management and shared space functionality.
        </p>
        <p>
          <strong>Legitimate interests:</strong> Processing necessary to maintain security, prevent
          abuse, diagnose technical issues and improve our services, where these interests are not
          overridden by your rights.
        </p>
        <p>
          <strong>Consent:</strong> Processing for which consent is required, including certain optional
          tracking technologies or other optional activities.
        </p>
        <p>
          <strong>Legal obligations:</strong> Processing necessary to comply with applicable laws and
          regulatory requirements.
        </p>
        <p>
          Where consent is the legal basis, you may withdraw it at any time without affecting the
          lawfulness of processing before withdrawal.
        </p>
      </LegalSection>

      <LegalSection id="shared" title={sections.shared}>
        <p>Ourly enables two individuals to collaborate within a shared digital space.</p>
        <p>
          When you join a shared space, information designated as shared may become accessible to your
          partner. This may include events, tasks, goals, photographs, memories, notes, locations and
          expenses.
        </p>
        <p>
          Information designated as private should only be accessible to its intended user.{" "}
          <Todo>Verify that private content is protected by server-side access controls.</Todo>
        </p>
        <p>
          You are responsible for ensuring that you have the necessary rights and permissions to upload
          information concerning other individuals.
        </p>
        <p>Please consider carefully what you choose to share with your partner.</p>
      </LegalSection>

      <LegalSection id="providers" title={sections.providers}>
        <p>Ourly uses third-party providers to operate its services.</p>

        <div className="legal-providers">
          <div className="legal-provider">
            <h3>Vercel</h3>
            <p>Provides website and application hosting, infrastructure and website analytics.</p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://vercel.com/legal/privacy-policy" />
            </p>
          </div>
          <div className="legal-provider">
            <h3>Clerk</h3>
            <p>
              Provides user registration, authentication, session management and related account
              functionality.
            </p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://clerk.com/legal/privacy" />
            </p>
          </div>
          <div className="legal-provider">
            <h3>Google</h3>
            <p>Provides optional Google account authentication.</p>
            <p>
              When you choose to sign in with Google, we receive the account information necessary to
              authenticate you, according to the permissions granted.
            </p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://policies.google.com/privacy" />
            </p>
          </div>
          <div className="legal-provider">
            <h3>Neon</h3>
            <p>
              Provides PostgreSQL database infrastructure used to store application information and
              the waitlist.
            </p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://neon.com/privacy-policy" />
            </p>
          </div>
          <div className="legal-provider">
            <h3>Vercel Blob</h3>
            <p>
              Provides storage infrastructure for uploaded files, photographs and other supported
              content.
            </p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://vercel.com/legal/privacy-policy" />
            </p>
          </div>
          <div className="legal-provider">
            <h3>Zoho Mail</h3>
            <p>
              Provides business email infrastructure used to communicate with users and respond to
              support and privacy requests.
            </p>
            <p className="legal-provider-link">
              Privacy information: <ExtLink href="https://www.zoho.com/privacy.html" />
            </p>
          </div>
        </div>

        <p>
          These providers may process personal information on our behalf or as independent controllers,
          depending on the service and applicable arrangements.
        </p>
      </LegalSection>

      <LegalSection id="transfers" title={sections.transfers}>
        <p>
          Some of our service providers may process personal information outside the European Economic
          Area.
        </p>
        <p>
          Where applicable, international transfers must be supported by appropriate safeguards, such as
          adequacy decisions, Standard Contractual Clauses or other lawful transfer mechanisms.
        </p>
        <p>
          You may contact <Email address="info@ourlyapp.com" /> for information about the safeguards
          applicable to your personal data.
        </p>
        <p>
          <Todo>
            Confirm provider processing locations, agreements and transfer mechanisms before
            publication.
          </Todo>
        </p>
      </LegalSection>

      <LegalSection id="retention" title={sections.retention}>
        <p>
          We retain personal information only for as long as reasonably necessary for the purposes
          described in this Privacy Policy.
        </p>
        <p>
          Account information and user-generated content are generally retained while your account
          remains active.
        </p>
        <p>
          Following account or shared space deletion, information is removed according to our deletion
          procedures, subject to necessary backup retention, security requirements and legal
          obligations.
        </p>
        <p>Our retention periods are:</p>
        <ul>
          <li>
            Waitlist email addresses: until you ask us to remove yours, or{" "}
            <Todo>specify when the waitlist is deleted, e.g. after the founding offer closes</Todo>.
          </li>
          <li>Active account information: for the duration of the account.</li>
          <li>Deleted account information: <Todo>Specify deletion timeframe</Todo>.</li>
          <li>Deleted shared space information: <Todo>Specify deletion timeframe</Todo>.</li>
          <li>Backup copies: <Todo>Specify backup expiration period</Todo>.</li>
          <li>Technical and security logs: <Todo>Specify retention period</Todo>.</li>
          <li>Support communications: <Todo>Specify retention period</Todo>.</li>
        </ul>
      </LegalSection>

      <LegalSection id="deletion" title={sections.deletion}>
        <p>
          You may request deletion of your account by contacting{" "}
          <Email address="support@ourlyapp.com" />.
        </p>
        <p>We may request reasonable verification of your identity before processing a deletion request.</p>
        <p>
          Ourly's intended shared space deletion policy is that, when a relationship space is permanently
          dissolved, its shared content is deleted for both partners.
        </p>
        <p>
          Users should be informed of the consequences of shared space deletion and given an appropriate
          opportunity to retrieve their information before permanent deletion, subject to applicable
          privacy rights and safety considerations.
        </p>
        <p>Deleting an individual account and deleting an entire shared space are separate actions.</p>
        <p>
          <Todo>
            Confirm authorization, notification, export and deletion procedures before enabling
            permanent shared space deletion.
          </Todo>
        </p>
      </LegalSection>

      <LegalSection id="rights" title={sections.rights}>
        <p>Depending on applicable law, you may have the right to:</p>
        <ul>
          <li>Access your personal information.</li>
          <li>Correct inaccurate or incomplete information.</li>
          <li>Request deletion of your personal information.</li>
          <li>Restrict certain processing activities.</li>
          <li>Object to processing based on legitimate interests.</li>
          <li>Receive eligible personal information in a portable format.</li>
          <li>Withdraw consent where processing is based on consent.</li>
          <li>Lodge a complaint with a competent supervisory authority.</li>
        </ul>
        <p>
          To exercise your rights, contact <Email address="info@ourlyapp.com" />.
        </p>
        <p>
          Under the GDPR, we generally respond within one month, subject to legally permitted
          extensions.
        </p>
        <p>
          If you are located in Italy, you may also contact the Italian Data Protection Authority, the
          Garante per la protezione dei dati personali, at{" "}
          <ExtLink href="https://www.garanteprivacy.it" />.
        </p>
      </LegalSection>

      <LegalSection id="security" title={sections.security}>
        <p>
          We aim to implement appropriate technical and organizational measures to protect personal
          information against unauthorized access, alteration, disclosure and destruction.
        </p>
        <p>No online service can guarantee absolute security.</p>
        <p>
          If you believe your account or personal information has been compromised, please contact{" "}
          <Email address="support@ourlyapp.com" />.
        </p>
      </LegalSection>

      <LegalSection id="age" title={sections.age}>
        <p>Ourly is intended exclusively for individuals aged 18 years or older.</p>
        <p>We do not knowingly provide accounts to individuals under 18.</p>
        <p>
          If we become aware that an underage individual has registered, we will take appropriate steps
          to address the account and associated information.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title={sections.cookies}>
        <p>
          This website, ourlyapp.com, doesn't use cookies. If you join the waitlist, your browser
          keeps a small note in its local storage so the page can show your confirmation instead of
          asking you again. Our analytics (Vercel Web Analytics) works without cookies.
        </p>
        <p>
          The Ourly app at web.ourlyapp.com uses cookies and similar technologies where necessary to
          provide authentication, session management and other essential functionality.
        </p>
        <p>
          For further information, please refer to our <a href="/cookies">Cookie Policy</a>.
        </p>
      </LegalSection>

      <LegalSection id="changes" title={sections.changes}>
        <p>
          We may update this Privacy Policy to reflect changes to our services, legal requirements or
          data processing practices.
        </p>
        <p>
          The latest version will be available on our website. Where required, we will provide
          additional notice or obtain consent.
        </p>
      </LegalSection>

      <LegalSection id="contact" title={sections.contact}>
        <p>
          For privacy questions, data protection requests or concerns regarding your personal
          information, please contact:
        </p>
        <p className="legal-contact-line">
          <Email address="info@ourlyapp.com" />
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
