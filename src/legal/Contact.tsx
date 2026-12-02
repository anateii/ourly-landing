import { LifeBuoy, Mail } from "lucide-react";
import LegalLayout, { Email } from "../components/LegalLayout";

// Addresses come from the Privacy Policy: info@ for general and privacy
// questions, support@ for account help and deletion requests.
const channels = [
  {
    icon: Mail,
    tint: "tint-accent",
    title: "General & privacy",
    body: "Questions about Ourly, your personal data or a data protection request.",
    address: "info@ourlyapp.com",
  },
  {
    icon: LifeBuoy,
    tint: "tint-sage",
    title: "Account & support",
    body: "Help with your account, a security concern or a request to delete your account.",
    address: "support@ourlyapp.com",
  },
];

export default function Contact() {
  return (
    <LegalLayout
      docTitle="Contact"
      kicker="Contact"
      title={
        <>
          Get in <span className="serif grad-a">touch.</span>
        </>
      }
      meta="We read every message. Pick the address that fits and we'll get back to you."
    >
      <div className="contact-grid">
        {channels.map(({ icon: Icon, tint, title, body, address }) => (
          <a key={address} className="contact-card" href={`mailto:${address}`}>
            <span className={`contact-icon ${tint}`} aria-hidden="true">
              <Icon size={22} />
            </span>
            <h2>{title}</h2>
            <p>{body}</p>
            <span className="contact-address">{address}</span>
          </a>
        ))}
      </div>

      <section className="legal-section">
        <h2>Who runs Ourly</h2>
        <p>
          Ourly is currently operated by an individual, Ana Maria Matei, based in Italy. For anything
          related to your personal data, write to <Email address="info@ourlyapp.com" />, or read our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
