import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "How It Works | HC JAIN EQUITY ADVISORY",
  description:
    "See how HC Jain Equity Advisory works with clients, from the first discussion and risk profile to advice delivery and ongoing review.",
};

const steps = [
  {
    title: "Get in Touch",
    description:
      "Contact the HC Jain Equity Advisory team using the contact details on this Website. A request for discussion can be made over WhatsApp. We will respond to the request as soon as we can.",
  },
  {
    title: "Initial Discussion",
    description:
      "We explain the Service, the Fees and the Process. We start by getting to know each other. To build a strong Client-Relationship, we take the time to understand their strengths, concerns, investment outlook and, most importantly, goals. This sets the foundation for our work. We do not give any Financial Advice, Trial Recommendations or Sample Tips at this stage.",
  },
  {
    title: "Risk Profiling",
    description:
      "We ask the Client to provide information through a questionnaire about their income, age, marital status, market experience, investments and financial goals. We evaluate the information, complete the risk profile and share it with the Client. We proceed only after the Client confirms the evaluated Risk Profile to us.",
  },
  {
    title: "KYC & Agreement",
    description:
      "The Client must complete the KYC formalities required for dealing with the Investment Adviser under SEBI Regulations. After KYC, an Investment Advisory Agreement is signed, including the Terms of Service and the Most Important Terms and Conditions (MITC). The Client signs through an Aadhaar-enabled e-sign facility integrated into our Website. A copy of the signed Agreement is shared with the Client.",
  },
  {
    title: "Fee Payment",
    description:
      "The Client pays the Advisory Fee through a banking channel: account-payee cheque, demand draft, or direct credit by NEFT, RTGS, IMPS or UPI.",
  },
  {
    title: "Portfolio Designing and Advice Delivery",
    description:
      "According to the Risk Profile, we curate a customised Investment Portfolio of Stocks and Mutual Funds, with their weightage, time horizon, risk and rationale. We deliver the Advice to the Client through a Written Report by email or WhatsApp.",
  },
  {
    title: "Execution",
    description:
      "The Client executes the advised Investment Portfolio by placing Buy/Sell orders through their own broker.",
  },
  {
    title: "Monitoring and Review",
    description:
      "We monitor the advised Investment Portfolio and send necessary Updates to the Client. We review the Investment Portfolio and advise on the changes to be made.",
  },
];

const whatsappUrl =
  "https://wa.me/919151636965?text=Hello%2C%20I%20would%20like%20to%20get%20started%20with%20HC%20Jain%20Equity%20Advisory.";

export default function HowItWorksPage() {
  return (
    <div className="advisory-info-page how-it-works-page">
      <SiteHeader activePage="How it Works" />

      <main>
        <section aria-labelledby="process-page-title" className="advisory-page-hero">
          <div className="page-width advisory-page-hero-inner">
            <div>
              <p className="advisory-page-eyebrow">A clear, client-first process</p>
              <h1 id="process-page-title">How it Works</h1>
              <p className="advisory-page-intro">
                From the first conversation to ongoing portfolio review, each
                step is explained before we move forward.
              </p>
            </div>
            <aside className="advisory-page-note">
              <span>08 STEPS</span>
              <p>
                No Financial Advice, Trial Recommendations or Sample Tips
                during the initial discussion.
              </p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="process-steps-title" className="advisory-page-content process-page-content">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">Our advisory journey</p>
              <h2 id="process-steps-title">Eight steps, with you at every stage.</h2>
            </div>

            <ol aria-label="Investment advisory process" className="process-page-grid">
              {steps.map((step, index) => (
                <li className="process-page-card" key={step.title}>
                  <span aria-hidden="true" className="process-page-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="process-page-kicker">Step {index + 1}</p>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="team-page-cta process-page-cta">
              <div>
                <p className="team-page-eyebrow">Ready to begin?</p>
                <h2>Start with a conversation with our team.</h2>
              </div>
              <div className="process-page-cta-actions">
                <a
                  className="button button-gold"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get Started <span aria-hidden="true">↗</span>
                </a>
                <Link className="button button-outline" href="/#services">
                  Explore Advisory Service <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activePage="How it Works" />
    </div>
  );
}
