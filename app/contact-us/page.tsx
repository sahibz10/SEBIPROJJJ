import type { Metadata } from "next";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Contact Us | HC JAIN EQUITY ADVISORY",
  description:
    "Contact HC Jain Equity Advisory for queries, service information or general support.",
};

const whatsappUrl =
  "https://wa.me/919151636965?text=Hello%2C%20I%20have%20a%20query%20for%20HC%20Jain%20Equity%20Advisory.";

export default function ContactUsPreview() {
  return (
    <div className="advisory-info-page">
      <SiteHeader activePage="Contact Us" />

      <main>
        <section aria-labelledby="contact-page-title" className="advisory-page-hero">
          <div className="page-width advisory-page-hero-inner">
            <div>
              <p className="advisory-page-eyebrow">We’re here to help</p>
              <h1 id="contact-page-title">Let’s get in touch.</h1>
              <p className="advisory-page-intro">
                For queries, service information, or general support, feel
                free to get in touch with our Team.
              </p>
            </div>
            <aside className="advisory-page-note">
              <span aria-hidden="true">HCJ / CONTACT</span>
              <p>
                Choose the way that works best for you. Our team will be glad
                to help.
              </p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="contact-options-title" className="advisory-page-content">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">Reach our team</p>
              <h2 id="contact-options-title">We’re just a message away.</h2>
            </div>

            <div className="advisory-contact-grid">
              <article className="advisory-contact-card advisory-contact-whatsapp">
                <span aria-hidden="true" className="advisory-contact-mark">01</span>
                <p className="advisory-choice-kicker">Quickest way to connect</p>
                <h3>Ask us on WhatsApp.</h3>
                <p>
                  Start a conversation with our Team about your query or the
                  advisory service.
                </p>
                <a
                  className="button button-gold"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Ask on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="advisory-contact-card advisory-contact-email">
                <span aria-hidden="true" className="advisory-contact-mark">02</span>
                <p className="advisory-choice-kicker">Prefer email?</p>
                <h3>Write to our team.</h3>
                <p>Don’t prefer WhatsApp? Mail us on:</p>
                <a className="advisory-email-link" href="mailto:iahcjainequityadvisory@gmail.com">
                  iahcjainequityadvisory@gmail.com
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activePage="Contact Us" />
    </div>
  );
}
