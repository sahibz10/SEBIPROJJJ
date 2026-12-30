import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Fees | HC JAIN EQUITY ADVISORY",
  description:
    "Understand the AUA-based advisory fee, annual calculation, top-ups and minimum AUA for HC Jain Equity Advisory.",
};

export default function FeesPage() {
  return (
    <div className="advisory-info-page fees-page">
      <SiteHeader activePage="Fees" />

      <main>
        <section aria-labelledby="fees-page-title" className="advisory-page-hero">
          <div className="page-width advisory-page-hero-inner">
            <div>
              <p className="advisory-page-eyebrow">Fee-only investment advice</p>
              <h1 id="fees-page-title">Clear fees. No surprises.</h1>
              <p className="advisory-page-intro">
                Our advisory fee is based on the Assets Under Advice (AUA).
                There is no profit or loss sharing, and any profit or loss
                belongs to the Client.
              </p>
            </div>
            <aside className="advisory-page-note fees-hero-fee">
              <span>ANNUAL ADVISORY FEE</span>
              <p>2% of AUA</p>
              <small>GST extra · Payable annually</small>
            </aside>
          </div>
        </section>

        <section aria-labelledby="fee-details-title" className="advisory-page-content fees-content">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">At a glance</p>
              <h2 id="fee-details-title">How our fee is structured.</h2>
            </div>

            <div className="fees-overview-grid">
              <article className="fees-overview-card">
                <span className="fees-overview-index">01 / FEE MODE</span>
                <h3>AUA based</h3>
                <p>Calculated on the Assets Under Advice.</p>
              </article>
              <article className="fees-overview-card">
                <span className="fees-overview-index">02 / FEE AMOUNT</span>
                <h3>2% per annum</h3>
                <p>GST is extra.</p>
              </article>
              <article className="fees-overview-card">
                <span className="fees-overview-index">03 / PAYMENT</span>
                <h3>Annual</h3>
                <p>Paid through banking channels.</p>
              </article>
              <article className="fees-overview-card fees-no-sharing">
                <span className="fees-overview-index">04 / PROFIT OR LOSS SHARING</span>
                <h3>None</h3>
                <p>Any profit or loss belongs to the Client only.</p>
              </article>
            </div>

            <section aria-labelledby="aua-includes-title" className="fees-aua-panel">
              <div>
                <p className="fees-section-kicker">What counts toward AUA</p>
                <h3 id="aua-includes-title">Two parts make up the advised assets.</h3>
              </div>
              <ul className="fees-aua-list">
                <li>
                  <span aria-hidden="true">01</span>
                  <div>
                    <strong>Free investible corpus</strong>
                    <p>Surplus bank balance that the Client seeks to invest.</p>
                  </div>
                </li>
                <li>
                  <span aria-hidden="true">02</span>
                  <div>
                    <strong>Existing portfolio</strong>
                    <p>Stocks and mutual funds.</p>
                  </div>
                </li>
              </ul>
            </section>

            <section aria-labelledby="fee-calculation-title" className="fees-calculation-section">
              <div className="advisory-page-section-heading">
                <p className="advisory-page-eyebrow">Worked examples</p>
                <h2 id="fee-calculation-title">How the fee is calculated.</h2>
              </div>

              <div className="fees-example-grid">
                <article className="fees-example-card">
                  <span className="fees-example-index">01</span>
                  <p className="fees-section-kicker">First year</p>
                  <h3>Fee on the starting AUA</h3>
                  <p>
                    If a Client seeks advice on an AUA of ₹25 Lakhs, the annual
                    fee is 2% of ₹25 Lakhs.
                  </p>
                  <div className="fees-math">
                    <span>₹25,00,000 × 2%</span>
                    <strong>₹50,000 + GST</strong>
                  </div>
                </article>

                <article className="fees-example-card">
                  <span className="fees-example-index">02</span>
                  <p className="fees-section-kicker">Second year onwards · renewal</p>
                  <h3>Fee on the AUA at renewal</h3>
                  <p>
                    If the Client renews, the fee is based on the AUA at the
                    start of the Renewal Year.
                  </p>
                  <div className="fees-renewal-scenarios">
                    <div>
                      <span>If AUA appreciates to ₹30 Lakhs</span>
                      <strong>₹60,000 + GST</strong>
                    </div>
                    <div>
                      <span>If AUA declines to ₹20 Lakhs</span>
                      <strong>₹40,000 + GST</strong>
                    </div>
                  </div>
                </article>

                <article className="fees-example-card fees-top-up-card">
                  <span className="fees-example-index">03</span>
                  <p className="fees-section-kicker">Adding assets during the year</p>
                  <h3>AUA top-up</h3>
                  <p>
                    A top-up is charged at 2% per annum on the additional
                    amount, proportionately for the remaining days of the
                    Service Year. GST is extra.
                  </p>
                  <div className="fees-top-up-details">
                    <p>
                      Example: The Client starts the Service Year on 1 July
                      with an AUA of ₹25 Lakhs and adds ₹5 Lakhs on 24 October.
                      The fee of ₹50,000 + GST on the original AUA has already
                      been paid.
                    </p>
                    <div className="fees-math">
                      <span>₹5,00,000 × 2% × 249 ÷ 365 days</span>
                      <strong>₹6,822 + GST</strong>
                    </div>
                  </div>
                </article>
              </div>
              {/* <p className="fees-content-note">
                The supplied image cuts off the last words of its note about
                market-value changes during the Service Year. That sentence is
                flagged below for confirmation rather than completed by
                assumption.
              </p> */}
            </section>

            <section aria-labelledby="minimum-aua-title" className="fees-minimum-panel">
              <div>
                <p className="fees-section-kicker">Eligibility threshold</p>
                <h2 id="minimum-aua-title">Minimum AUA for advisory service</h2>
                <p>For individuals, the minimum AUA is ₹18 Lakhs or more, through:</p>
              </div>
              <ul>
                <li>Free investible corpus of ₹18 Lakhs or more</li>
                <li>Existing portfolio of ₹18 Lakhs or more</li>
                <li>
                  Aggregate of free investible corpus and existing portfolio
                  of ₹18 Lakhs or more
                </li>
              </ul>
              {/* <p className="fees-content-note">
                The image also cuts off the renewal-year note about AUA falling
                below ₹18 Lakhs. Its remaining wording needs confirmation
                before this page is finalized.
              </p> */}
            </section>

            <div className="team-page-cta fees-page-cta">
              <div>
                <p className="team-page-eyebrow">Questions about the fee?</p>
                <h2>Talk it through with our team.</h2>
              </div>
              <Link className="button button-gold" href="/subscribe-now">
                Get in Touch <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activePage="Fees" />
    </div>
  );
}
