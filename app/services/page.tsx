import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";

export const metadata: Metadata = {
  title: "Investment Advisory Services | HC JAIN EQUITY ADVISORY",
  description:
    "Explore HC Jain Equity Advisory's personalised listed-equity and mutual-fund advice, investment approach, suitability and service FAQs.",
};

const whatsappUrl =
  "https://wa.me/919151636965?text=Hello%2C%20I%20would%20like%20to%20get%20started%20with%20HC%20Jain%20Equity%20Advisory.";

const suitability = [
  "Investors seeking structured, researched guidance on equity investing",
  "Investors with an existing portfolio seeking an independent review and restructuring",
  "Long-term investors who prefer a structured investment portfolio",
  "People who prefer long-term investing over speculative trading",
  "Investors comfortable with medium-term market volatility",
];

const eligibility = [
  "Free investible corpus of ₹18 Lakhs or more",
  "Existing portfolio of ₹18 Lakhs or more",
  "Aggregate of free investible corpus and existing portfolio of ₹18 Lakhs or more",
];

const inclusions = [
  {
    title: "Risk Profiling and Suitability Assessment",
    description:
      "Before any advice is given, we assess the Client’s income, age, market experience, goals and ability to take losses.",
  },
  {
    title: "Portfolio Review",
    description:
      "We study the Client’s existing equity holdings: concentration, sector exposure, quality of businesses, valuation and fit with the risk profile.",
  },
  {
    title: "Investment Recommendation",
    description:
      "We recommend specific listed equities and mutual funds with clear reasoning, suggested weighting and an investment horizon. The thesis behind each idea is communicated to the Client via a report.",
  },
  {
    title: "Portfolio Construction Advice",
    description:
      "We advise how to allocate investible capital across themes, sectors and company types so that no single idea can disproportionately harm the portfolio.",
  },
  {
    title: "Ongoing Monitoring and Updates",
    description:
      "We track the businesses we advise on. When our view changes because of results, valuation, management action or price behaviour, we inform the Client and explain why.",
  },
  {
    title: "Exit and Rebalancing Advice",
    description:
      "Advice on when to book profit, cut losses or reduce a position.",
  },
  {
    title: "Clarifications",
    description:
      "Clients may ask questions about any Advice. We respond as early as possible.",
  },
];

const approaches = [
  {
    title: "Growing Businesses",
    description:
      "Companies with a record of rising revenue and profit, strong returns on capital and room to expand. We look for durable competitive strengths, sound management, healthy cash generation and reasonable debt. Quality businesses may deserve a fair price, but we avoid overpaying for growth.",
    risk:
      "High expectations: if growth slows, share prices can fall sharply even when the business remains sound.",
  },
  {
    title: "Undervaluation",
    description:
      "Good businesses trading below our estimate of their worth. We compare financials against the company’s own history and its peers. A low price alone is not enough; we check that the business is not cheap for a good reason.",
    risk:
      "Value traps: a stock can stay cheap, or get cheaper, for a long time if the market does not recognise its worth.",
  },
  {
    title: "Futuristic Themes",
    description:
      "Long-term shifts that may reshape industries over many years: changes in technology, energy, manufacturing, consumption, financial services, healthcare and infrastructure. We look for companies positioned to benefit and already showing results, not just attractive stories.",
    risk:
      "Uncertainty: themes can be crowded and expensive, and timelines are uncertain. Early-stage themes can take longer than expected or fade completely.",
  },
  {
    title: "Turnaround Stories",
    description:
      "Companies that stumbled but show credible signs of recovery. Situations may include a new management team, debt restructuring, a cleaned-up balance sheet, a returning demand cycle or an operational fix. We look for evidence of improvement in reported numbers, not just hopeful narratives.",
    risk:
      "Failure: turnarounds fail more often than they succeed. Recovery may be delayed, partial or never arrive.",
  },
  {
    title: "Contra Investing",
    description:
      "Ideas from sectors or companies the market currently dislikes. When pessimism is deep, prices can embed worse outcomes than the business may deliver. We look for situations where fear appears to exceed the fundamentals and technical signals show selling pressure is easing.",
    risk:
      "Being early: an out-of-favour stock can remain so for longer, and patience is required. This needs the strongest risk tolerance and discipline.",
  },
  {
    title: "Stable Businesses",
    description:
      "Large, established companies with long operating histories, leading positions and strong balance sheets. We look for consistent earnings and cash flows across business cycles, manageable debt, stable returns on capital, regular dividends, strong management and clean governance. Examples of sectors include essential consumption, healthcare, utilities and financial institutions.",
    risk:
      "Not risk-free: even large, stable companies can fall in value during market declines, face disruption or lose competitive advantages. Equities can lose capital, and dividends are not guaranteed.",
  },
];

const strategyFit: [string, string, string][] = [
  ["Growing Businesses", "Quality-focused, medium to long horizon", "Moderate"],
  ["Undervaluation", "Patience-based, valuation-led", "Moderate"],
  ["Futuristic Themes", "Long horizon, higher volatility", "High"],
  ["Turnaround Stories", "Event-driven, uncertain outcome", "High"],
  ["Contra Investing", "Against the crowd, early by nature", "High"],
  ["Stable Businesses", "Large and established, lower volatility", "Conservative"],
];

const faqs: {
  question: string;
  answer: string;
  link?: string;
  linkText?: string;
}[] = [
  {
    question: "What does the Service offer?",
    answer:
      "We offer Investment Advisory on listed equities and mutual funds to help you decide what to Buy, Hold, Reduce or Exit, based on your Risk Profile and Goals.",
  },
  {
    question: "Is it a trading service?",
    answer:
      "No. This is a long-term Investment Advisory Service focused on building wealth over 3 to 5 years, rather than short-term speculative trading.",
  },
  {
    question: "Is there a free trial or free stock recommendation?",
    answer:
      "No. We are a Fee-Only Investment Adviser. SEBI does not allow Investment Advisers to offer free trials because Advice must follow proper Risk Profiling. We therefore begin every relationship with a Risk Profile, not a free stock recommendation.",
  },
  {
    question: "Is the Service personalised?",
    answer:
      "Yes. It is a customised Investment Advisory Service tailored to individual goals and risk appetite. The Service is provided on a one-to-one basis.",
  },
  {
    question: "What is Risk Profiling and why is it needed?",
    answer:
      "Risk Profiling is a systematic process to assess and categorise an individual’s risk tolerance. It typically begins with detailed information about financial situation, investment goals, time horizon and attitudes toward risk. We also evaluate the individual’s capacity to absorb losses without affecting financial stability or goals. The resulting Risk Profile categorises risk tolerance, for example as Conservative, Moderate or Aggressive. In short, it assesses income, age, market experience, loss-bearing capacity and goals. We cannot give Advice until Risk Profiling is complete.",
  },
  {
    question: "For whom is this Service not suitable?",
    answer:
      "It may not be suitable for people seeking risk-free investments, preferring intraday or high-frequency trading, expecting guaranteed or fixed returns, reacting emotionally to short-term market movements, or seeking aggressive short-duration returns.",
  },
  {
    question: "Is this Service suitable for a conservative investor?",
    answer:
      "Yes. We offer Investment Advice based on the Risk Profile. If an Investor prefers a Conservative Approach, we advise accordingly. However, Equities can still lose value and are not risk-free.",
  },
  {
    question: "Is there an Agreement for the Service?",
    answer:
      "Yes. The Client must sign an Advisory Agreement that includes SEBI’s Standard Terms and the Most Important Terms and Conditions (MITC). Signing is done through Aadhaar e-sign, and a copy is shared with the Client at their registered email address. We give no Advice and charge no fee until it is signed.",
  },
  {
    question: "How are the Fees calculated?",
    answer:
      "We charge 2% per annum of the Assets Under Advice (AUA), plus applicable taxes. For example, on an investment portfolio of ₹25 Lakhs, the first-year fee is ₹50,000 plus 18% GST (₹9,000), totalling ₹59,000. For the second year, the fee is recalculated based on the portfolio’s market value at the start of that year.",
    link: "/fees",
    linkText: "See the detailed Fees Structure.",
  },
  {
    question: "How and when are the Fees payable?",
    answer:
      "Fees become due for payment as soon as Risk Profiling is completed and the Agreement is signed. Fees can be paid by account-payee cheque, demand draft or direct credit to our bank account by NEFT, RTGS, IMPS or UPI.",
  },
  {
    question:
      "Does HC Jain Equity Advisory ask for a share in profits as the invested corpus appreciates?",
    answer:
      "No. The only amount charged is the fee based on AUA. No member of the HC Jain Equity Advisory team asks for a share in realised or unrealised profits on the advised Investment Portfolio. All profits belong to the Client.",
  },
  {
    question: "What returns can be expected?",
    answer:
      "There is no promise of any kind of return. Equity Investments carry substantial risk, including loss of capital, and past performance does not guarantee future results. SEBI educates investors not to fall for assured or exorbitant return promises.",
  },
  {
    question:
      "What if the Investment Portfolio advised to the Client incurs losses?",
    answer:
      "Equity Investments carry a risk of loss of capital. None of the Strategy or Advice provided is risk-free. Any loss in the value of the advised Investment Portfolio is the Client’s responsibility; HC Jain Equity Advisory and its team cannot be held responsible or liable to compensate for such losses.",
  },
  {
    question: "What documents are required?",
    answer:
      "KYC documents and details of existing investments, such as demat statements and mutual fund statements.",
  },
  {
    question: "Is there a need to open a new trading or demat account?",
    answer:
      "No. The Client can continue investing through their existing Broker and Demat Account. We provide Investment Advice only; assets, funds, decisions and transactions remain under the Client’s control.",
  },
  {
    question:
      "Does the Client transfer investible funds to HC Jain Equity Advisory’s bank account?",
    answer:
      "No. Investments are made and held in the Client’s Demat Account. We guide the Client on the transactions to be made and subsequent changes.",
  },
  {
    question:
      "Is broking, portfolio management or distribution service provided?",
    answer:
      "No. We are a SEBI-Registered Investment Adviser. We do not provide brokerage services, hold your money, manage your portfolio or sell products for commission. Where a choice exists, we advise only direct (non-commission) plans.",
  },
];

export default function ServicesPage() {
  return (
    <div className="advisory-info-page services-page">
      <SiteHeader activePage="Services" />

      <main>
        <section aria-labelledby="services-page-title" className="advisory-page-hero">
          <div className="page-width advisory-page-hero-inner">
            <div>
              <p className="advisory-page-eyebrow">HC Jain Equity Advisory</p>
              <h1 id="services-page-title">
                Equity Advice That Starts with YOU, Not Around The Market&apos;s
                Mood
              </h1>
              <p className="advisory-page-intro">
                Personalised advice on listed equity securities and mutual
                funds, shaped around your goals and Risk Tolerance.
              </p>
            </div>
            <aside className="advisory-page-note services-hero-note">
              <span>OUR FOCUS</span>
              <p>Listed Equities<br />&amp; Mutual Funds</p>
              <small>Research-led · Fee-only · Personalised</small>
            </aside>
          </div>
        </section>

        <section aria-labelledby="services-overview-title" className="advisory-page-content services-content">
          <div className="page-width">
            <div className="services-overview-layout">
              <div>
                <p className="advisory-page-eyebrow">Overview</p>
                <h2 id="services-overview-title">Advice built around your portfolio.</h2>
                <p className="services-section-intro">
                  We advise on Listed Equity Securities and Mutual Funds.
                  Our focus is helping you make clear, considered decisions
                  about your investments.
                </p>
                <a
                  className="button button-purple"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get Started <span aria-hidden="true">↗</span>
                </a>
              </div>
              <ul className="services-overview-points">
                <li>Clarity on what to Buy, Hold, Reduce or Exit in your existing portfolio.</li>
                <li>An Investment Portfolio shaped around your goals and Risk Tolerance.</li>
                <li>Advice focused on long-term investing, not speculative trading.</li>
              </ul>
            </div>

            <div className="services-suitability-grid">
              <article className="services-information-card">
                <p className="services-section-kicker">Is this right for you?</p>
                <h3>Suitability</h3>
                <ul>
                  {suitability.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
              <article className="services-information-card services-eligibility-card">
                <p className="services-section-kicker">Starting threshold</p>
                <h3>Eligibility</h3>
                <p>For individuals, any of the following must be ₹18 Lakhs or more:</p>
                <ul>
                  {eligibility.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            </div>

            <section aria-labelledby="services-fees-title" className="services-fee-panel">
              <div>
                <p className="services-section-kicker">Advisory Fees</p>
                <h2 id="services-fees-title">2% per annum of AUA</h2>
                <p>
                  Plus applicable taxes. We verify AUA using the Client’s
                  Demat and Mutual Fund Holdings Statements if they wish to
                  seek Advice on existing investments.
                </p>
              </div>
              <div className="services-panel-actions">
                <Link className="button button-gold" href="/fees">
                  Detailed Fees Structure <span aria-hidden="true">↗</span>
                </Link>
                <a
                  className="button button-outline"
                  href={whatsappUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Get Started <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>
          </div>
        </section>

        <section aria-labelledby="services-inclusions-title" className="services-inclusions-section">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">What’s included</p>
              <h2 id="services-inclusions-title">Advice, research and support.</h2>
            </div>
            <div className="services-inclusions-grid">
              {inclusions.map((item, index) => (
                <article className="services-inclusion-card" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
            <div className="services-inline-cta">
              <p>See how each part of the service fits into the client journey.</p>
              <Link className="inline-link" href="/how-it-works">
                How We Work <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="investment-approach-title" className="services-approach-section">
          <div className="page-width">
            <div className="services-approach-intro">
              <div>
                <p className="advisory-page-eyebrow">Investment Approach</p>
                <h2 id="investment-approach-title">Different styles. One risk-aware portfolio.</h2>
              </div>
              <p>
                We blend several Investment Styles into an Investment
                Portfolio. Each suits a different type of opportunity and
                carries different risks. Risk Profiling determines how much
                weight each Investment Style receives.
              </p>
            </div>
            <div className="services-approach-grid">
              {approaches.map((approach, index) => (
                <article className="services-approach-card" key={approach.title}>
                  <span className="services-approach-index">0{index + 1}</span>
                  <h3>{approach.title}</h3>
                  <p>{approach.description}</p>
                  <p className="services-key-risk">
                    <strong>Key Risk:</strong> {approach.risk}
                  </p>
                </article>
              ))}
            </div>
            <aside className="services-other-situations">
              <p className="services-section-kicker">Beyond these styles</p>
              <h3>Other Situations</h3>
              <p>
                We may also advise on opportunities that meet our standards,
                such as sector rotation, corporate actions or mispricing from
                temporary events.
              </p>
            </aside>
          </div>
        </section>

        <section aria-labelledby="strategy-fit-title" className="services-fit-section">
          <div className="page-width">
            <div className="advisory-page-section-heading">
              <p className="advisory-page-eyebrow">Finding the Strategy Fit</p>
              <h2 id="strategy-fit-title">The Risk Profile guides the mix.</h2>
            </div>
            <div className="services-fit-table-wrap">
              <table className="services-fit-table">
                <thead>
                  <tr>
                    <th scope="col">Strategy</th>
                    <th scope="col">Typical Character</th>
                    <th scope="col">Risk Appetite</th>
                  </tr>
                </thead>
                <tbody>
                  {strategyFit.map(([strategy, character, risk]) => (
                    <tr key={strategy}>
                      <th scope="row">{strategy}</th>
                      <td>{character}</td>
                      <td><span className={`services-risk-pill services-risk-${risk.toLowerCase()}`}>{risk}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="services-fit-cta">
              <p>Want to see how this approach becomes a personalised plan?</p>
              <Link className="button button-purple" href="/how-it-works">
                How We Work <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="services-faq-title" className="services-faq-section">
          <div className="page-width services-faq-layout">
            <div className="services-faq-intro">
              <p className="advisory-page-eyebrow">FAQs</p>
              <h2 id="services-faq-title">Clear answers before you begin.</h2>
              <p>
                Still have a question? Our team can help you understand the
                service and whether it may suit your needs.
              </p>
              <a
                className="button button-gold"
                href={whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                Get Started <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="services-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>
                    {faq.answer}
                    {faq.link && (
                      <>
                        {" "}
                        <Link href={faq.link}>{faq.linkText}</Link>
                      </>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activePage="Services" />
    </div>
  );
}
