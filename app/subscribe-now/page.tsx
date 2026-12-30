import type { Metadata } from "next";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Subscribe Now | HC JAIN EQUITY ADVISORY",
  description:
    "Discuss HC Jain Equity Advisory's investment advisory service with the team before subscribing.",
};

const whatsappUrl =
  "https://wa.me/919151636965?text=Hello%2C%20I%20would%20like%20to%20discuss%20the%20investment%20advisory%20service.";

export default function SubscribeNowPreview() {
  return (
    <div className="advisory-info-page">
      <SiteHeader activePage="Subscribe Now" />

      <main>
        <section aria-labelledby="subscribe-title" className="advisory-page-hero">
          <div className="page-width advisory-page-hero-inner">
            <div>
              <p className="advisory-page-eyebrow">A considered first step</p>
              <h1 id="subscribe-title">Start with a conversation.</h1>
              <p className="advisory-page-intro">
                Before taking a subscription for our Investment Advisory
                Service, having a discussion with our Team is an important
                step. It helps to develop an understanding between our Team
                and the Client.
              </p>
            </div>
            <aside className="advisory-page-note">
              <span aria-hidden="true">01 / 02</span>
              <p>
                Talk with us first, or continue to onboarding if you have
                already discussed the service with our Team.
              </p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="subscribe-choices-title" className="advisory-page-content">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">Choose your next step</p>
              <h2 id="subscribe-choices-title">Move forward at your pace.</h2>
            </div>

            <div className="advisory-choice-grid">
              <article className="advisory-choice-card advisory-choice-primary">
                <span aria-hidden="true" className="advisory-choice-number">01</span>
                <p className="advisory-choice-kicker">New to our service?</p>
                <h3>Get to know our team.</h3>
                <p>
                  A conversation helps us understand one another before you
                  decide whether our advisory service is right for you.
                </p>
                <a
                  className="button button-gold"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get in Touch with Our Team <span aria-hidden="true">↗</span>
                </a>
              </article>

              <article className="advisory-choice-card">
                <span aria-hidden="true" className="advisory-choice-number">02</span>
                <p className="advisory-choice-kicker">Already had a discussion?</p>
                <h3>Ready to subscribe?</h3>
                <p>
                  Already had a discussion with the Team, understood the
                  Service, and want to subscribe? Continue to the Client
                  Onboarding Module.
                </p>
                <button
                  className="button button-purple advisory-button-pending"
                  disabled
                  type="button"
                >
                  Buy Subscription
                </button>
                {/* <p className="advisory-link-note">
                  The Client Onboarding Module link will be added when
                  available.
                </p> */}
              </article>
            </div>

            <p className="advisory-page-footnote">
              No investment advice is provided before the required agreement
              and risk profiling are complete.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter activePage="Subscribe Now" />
    </div>
  );
}
