import LegalLayout, { Email, LastUpdated, LegalSection, Todo } from "../components/LegalLayout";
import {
  FOUNDING_PRICE,
  FOUNDING_SPOTS,
  MONTHLY_PRICE,
  YEARLY_PRICE,
  euros,
} from "../helpers/offer";

const sections = {
  about: "1. About Ourly",
  acceptance: "2. Acceptance of these Terms",
  eligibility: "3. Eligibility",
  account: "4. Your account",
  shared: "5. Shared spaces and partner invitations",
  content: "6. User-generated content",
  use: "7. Acceptable use",
  financial: "8. Financial information",
  location: "9. Location information",
  separation: "10. Relationship separation and shared space deletion",
  deletion: "11. Account deletion",
  beta: "12. Waitlist, beta and pricing",
  availability: "13. Service availability",
  ip: "14. Intellectual property",
  third: "15. Third-party services",
  liability: "16. Limitation of liability",
  suspension: "17. Suspension and termination",
  changes: "18. Changes to these Terms",
  law: "19. Governing law and disputes",
  contact: "20. Contact",
};

export default function TermsAndConditions() {
  return (
    <LegalLayout
      title={
        <>
          Terms &amp; <span className="serif grad-a">Conditions</span>
        </>
      }
      meta={<LastUpdated iso="2026-12-08" />}
      toc={Object.entries(sections)}
    >
      <p className="legal-intro">
        Welcome to Ourly. These Terms and Conditions govern your access to and use of Ourly's
        websites, applications and related services.
      </p>

      <LegalSection id="about" title={sections.about}>
        <p>
          Ourly is a digital platform designed to help couples organize their shared lives through
          collaborative planning, calendars, tasks, goals, memories, notes and expense management.
        </p>
        <p>The service is operated by:</p>
        <dl className="legal-facts">
          <dt>Operator</dt>
          <dd>Ana Maria Matei</dd>
          <dt>Country</dt>
          <dd>Italy</dd>
          <dt>Email</dt>
          <dd><Email address="info@ourlyapp.com" /></dd>
        </dl>
      </LegalSection>

      <LegalSection id="acceptance" title={sections.acceptance}>
        <p>By creating an account or using Ourly, you agree to these Terms and Conditions.</p>
        <p>If you do not agree to these Terms, you must not use the service.</p>
        <p>
          Our <a href="/privacy">Privacy Policy</a> separately explains how we process personal
          information.
        </p>
      </LegalSection>

      <LegalSection id="eligibility" title={sections.eligibility}>
        <p>
          You must be at least 18 years old and legally capable of entering into an agreement to use
          Ourly.
        </p>
        <p>You agree to provide accurate account information and maintain its accuracy where necessary.</p>
      </LegalSection>

      <LegalSection id="account" title={sections.account}>
        <p>
          You are responsible for maintaining the confidentiality of your account credentials and
          taking reasonable steps to protect your account.
        </p>
        <p>You must not:</p>
        <ul>
          <li>Access another person's account without authorization.</li>
          <li>Impersonate another person.</li>
          <li>Share authentication credentials in a way that compromises account security.</li>
          <li>Circumvent authentication or access restrictions.</li>
        </ul>
        <p>
          Please notify <Email address="support@ourlyapp.com" /> if you suspect unauthorized access to
          your account.
        </p>
      </LegalSection>

      <LegalSection id="shared" title={sections.shared}>
        <p>Ourly allows users to create or join a shared relationship space.</p>
        <p>Each partner maintains an individual account while participating in the shared space.</p>
        <p>
          By inviting another person or accepting an invitation, you understand that content designated
          as shared may be accessible to both members of the space.
        </p>
        <p>Invitation codes should only be shared with the intended recipient.</p>
        <p>
          You must not use invitation codes or other functionality to obtain unauthorized access to
          another person's information.
        </p>
      </LegalSection>

      <LegalSection id="content" title={sections.content}>
        <p>
          You retain any intellectual property rights you hold in the photographs, notes, memories and
          other content you upload.
        </p>
        <p>
          By submitting content to Ourly, you grant us a limited, non-exclusive, royalty-free permission
          to store, reproduce, transmit, display and technically process that content solely as
          necessary to provide, maintain and secure the service.
        </p>
        <p>
          This permission includes making shared content available to the authorized members of your
          shared space.
        </p>
        <p>
          It ends when the content is deleted, except where temporary retention is necessary for
          backups, legal obligations or legitimate security purposes.
        </p>
        <p>We do not claim ownership of your private photographs, memories or journal entries.</p>
        <p>You must have the necessary rights and permissions to upload any content you submit.</p>
      </LegalSection>

      <LegalSection id="use" title={sections.use}>
        <p>You agree not to use Ourly to:</p>
        <ul>
          <li>Harass, threaten, stalk or abuse another person.</li>
          <li>Monitor another individual without appropriate authorization.</li>
          <li>Upload unlawful or non-consensual content.</li>
          <li>Violate another person's privacy or intellectual property rights.</li>
          <li>Upload malicious software.</li>
          <li>Attempt to access another couple's shared space.</li>
          <li>Interfere with the security or operation of the service.</li>
          <li>Use automated systems to extract private information without authorization.</li>
          <li>Engage in fraudulent or unlawful activities.</li>
        </ul>
        <p>
          We may take proportionate action against accounts that violate these requirements, including
          restricting access or suspending accounts where appropriate.
        </p>
      </LegalSection>

      <LegalSection id="financial" title={sections.financial}>
        <p>Ourly may allow users to record shared expenses and organize financial information.</p>
        <p>These features are provided for personal organization and informational purposes only.</p>
        <p>
          Ourly is not a bank, financial institution, payment intermediary or financial advisory
          service.
        </p>
        <p>
          Recording an expense does not transfer money or settle a financial obligation between users.
        </p>
        <p>
          Users remain responsible for verifying their financial records and making their own financial
          decisions.
        </p>
      </LegalSection>

      <LegalSection id="location" title={sections.location}>
        <p>Location-related features are intended to support shared planning and organization.</p>
        <p>
          You must not use Ourly to track, monitor or control another person without their knowledge or
          appropriate permission.
        </p>
        <p>Ourly must not be relied upon as an emergency response or personal safety service.</p>
      </LegalSection>

      <LegalSection id="separation" title={sections.separation}>
        <p>Users may request to leave or permanently dissolve a shared relationship space.</p>
        <p>
          Permanent dissolution is intended to result in the deletion of the shared space and its
          associated shared content for both partners.
        </p>
        <p>
          Because this affects both users, appropriate authorization and safeguards must be applied
          before irreversible deletion.
        </p>
        <p>
          Where appropriate, users should have an opportunity to retrieve eligible information before
          permanent deletion.
        </p>
        <p>
          Individual account deletion does not automatically authorize the deletion of another person's
          independent account.
        </p>
        <p>
          Requests concerning shared spaces may be submitted to{" "}
          <Email address="support@ourlyapp.com" />.
        </p>
      </LegalSection>

      <LegalSection id="deletion" title={sections.deletion}>
        <p>
          You may request deletion of your account by contacting{" "}
          <Email address="support@ourlyapp.com" />.
        </p>
        <p>
          Account deletion is subject to reasonable identity verification and applicable legal
          requirements.
        </p>
        <p>
          Information concerning deletion, retention and privacy rights is available in our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </LegalSection>

      <LegalSection id="beta" title={sections.beta}>
        <h3>The waitlist</h3>
        <p>
          Joining the waitlist is free and only needs your email address. It does not create an
          account, ask for payment details or reserve a place in the beta or the founding offer.
        </p>
        <p>
          When the beta opens, we will send invitations in the order people joined the waitlist.
        </p>

        <h3>The founding couple offer</h3>
        <p>
          The founding offer is for the first {FOUNDING_SPOTS} couples who accept their invitation
          and start their shared space. A founding couple gets:
        </p>
        <ul>
          <li>Their first month free, starting when they start their space.</li>
          <li>
            After that month, the option to buy lifetime access for a one-time payment of{" "}
            {euros(FOUNDING_PRICE)}. One payment covers both partners in the shared space and
            includes every feature.
          </li>
          <li>No subscription. Nobody is charged automatically when the free month ends.</li>
        </ul>
        <p>
          &ldquo;Lifetime access&rdquo; means access for as long as Ourly is offered.{" "}
          <Todo>
            Confirm the meaning of lifetime access, including what happens if Ourly is discontinued.
          </Todo>
        </p>

        <h3>Standard pricing</h3>
        <p>
          After the founding offer, Ourly will cost {euros(MONTHLY_PRICE)} per month or{" "}
          {euros(YEARLY_PRICE)} per year per couple. Both plans include both partners and every
          feature.
        </p>

        <h3>Before you pay</h3>
        <p>
          Before any payment, you will be told the price, what it includes, the billing terms and
          your cancellation and withdrawal rights. Existing users will not be charged without their
          authorization.
        </p>
        <p>
          During the beta, features may change, be introduced or be discontinued as we develop and
          improve the platform.
        </p>
      </LegalSection>

      <LegalSection id="availability" title={sections.availability}>
        <p>
          We aim to provide a reliable and secure service. However, temporary interruptions may occur
          due to maintenance, technical issues, infrastructure failures or circumstances outside our
          reasonable control.
        </p>
        <p>
          Nothing in these Terms excludes mandatory rights or remedies available to consumers under
          applicable law.
        </p>
      </LegalSection>

      <LegalSection id="ip" title={sections.ip}>
        <p>
          Ourly's branding, logos, software, interface designs and original platform content are
          protected by applicable intellectual property laws.
        </p>
        <p>
          Users receive a limited, non-exclusive and non-transferable right to access and use the
          service for its intended purposes.
        </p>
        <p>This does not transfer ownership of Ourly's intellectual property.</p>
      </LegalSection>

      <LegalSection id="third" title={sections.third}>
        <p>Ourly relies on third-party infrastructure and authentication providers.</p>
        <p>
          Certain third-party services, including Google authentication, may be subject to their own
          terms and privacy policies.
        </p>
        <p>
          Our use of third-party providers does not limit responsibilities imposed on us by applicable
          law.
        </p>
      </LegalSection>

      <LegalSection id="liability" title={sections.liability}>
        <p>
          To the extent permitted by applicable law, Ourly is not responsible for losses arising solely
          from unauthorized account access caused by a user's failure to take reasonable security
          precautions, unlawful user conduct or inaccurate information voluntarily entered by users.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability where such exclusion or limitation is
          prohibited by law, including applicable mandatory consumer protections.
        </p>
        <p>
          Ourly is an organizational tool and is not a substitute for professional medical, legal,
          financial or relationship advice.
        </p>
      </LegalSection>

      <LegalSection id="suspension" title={sections.suspension}>
        <p>
          We may restrict or suspend access where reasonably necessary to address security threats,
          unlawful activity, serious violations of these Terms or legal requirements.
        </p>
        <p>
          Where appropriate and legally permitted, we will provide notice and an opportunity to address
          the issue.
        </p>
        <p>Users may stop using Ourly at any time.</p>
      </LegalSection>

      <LegalSection id="changes" title={sections.changes}>
        <p>
          We may update these Terms to reflect changes to our services, applicable laws or business
          operations.
        </p>
        <p>
          Where required, material changes will be communicated in advance and users will be informed
          of their applicable rights.
        </p>
      </LegalSection>

      <LegalSection id="law" title={sections.law}>
        <p>
          These Terms are governed by Italian law, without prejudice to mandatory consumer protections
          available under the laws of a user's country of habitual residence.
        </p>
        <p>
          Users retain the right to bring disputes before courts or authorities with jurisdiction under
          applicable law.
        </p>
        <p>We encourage users to contact us first to seek an amicable resolution.</p>
      </LegalSection>

      <LegalSection id="contact" title={sections.contact}>
        <p>For questions regarding these Terms or the operation of Ourly, contact:</p>
        <p className="legal-contact-line">
          <Email address="support@ourlyapp.com" />
        </p>
        <p>For legal enquiries:</p>
        <p className="legal-contact-line">
          <Email address="info@ourlyapp.com" />
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
