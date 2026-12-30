import Link from "next/link";
import type { CSSProperties } from "react";
import ScrollRevealGroup from "@/app/components/scroll-reveal-group";

const principles = [
  {
    title: "Investing by Plan, Not Impulse",
    description:
      "Most investing mistakes happen at the moment of decision. Buying after a sharp rise or selling in panic or holding a loser in hope or putting too much money into one idea. Our structured advisory process replaces these reactions with rules.",
  },
  {
    title: "Investments Fitted with Risk Profile",
    description:
      "A good Stock may not be a good investment for everyone. A high-volatility theme Stock can be right for a young investor with a long horizon and wrong for someone near retirement. Advice must be based on the investor’s income, age, experience and objectives. This is the single biggest difference We can create.",
  },
  {
    title: "Only Researched Investment Ideas",
    description:
      "Stock Tips on Social Media, WhatsApp Groups, Telegram Channels and YouTube Videos carry no homework and no conviction on the idea. No one is even answerable for the idea. However, a Research changes this attitude, and We always Research before We Advise.",
  },
  {
    title: "Fee-Only Advice",
    description:
      "Finfluencers who recommend Stocks or Mutual Funds are paid by the Sponsors, and their recommendation gets influenced by the amount of commission they earn. We, on the other hand; work as an Adviser for a transparent Fee, which is the only incentive we get to give the right Advice. We don’t work to generate a transaction and earn some commission or brokerage.",
  },
  {
    title: "Personalised Portfolio Construction",
    description:
      "A single good Stock is not a Portfolio. When a Portfolio is being built; Position Sizing, Sector Exposure, Overlap with Existing Investments, Risk Tolerance; everything matters. We build a Portfolio as a whole only after analysing the existing holdings, if any. The question shifts from “Is this a good Stock?” to “How does this fit the Investor?”. That’s the work We never skip.",
  },
  {
    title: "Hand-Holding is Critical",
    description:
      "Markets test patience. A well-researched Undervalued Idea can stay undervalued for more than a year. A Turnaround Strategy can take longer than expected. A Contra-Bet feels wrong precisely because everyone disagrees. As an Adviser, We provide the much-needed hand-holding in difficult phases of the Market, explaining why holding on to the Stock still makes sense. This is where We have an Edge.",
  },
  {
    title: "Always On-Track",
    description:
      "Reading Annual Reports, tracking Quarterly Results, following Management Commentary, watching Price Behaviour and monitoring the Businesses demands a lot of time and skill. Most investors do this in fragments, after work, on weekends. We have a dedicated research process and everything gets done consistently, for every Advice that We give.",
  },
];

const limitations = [
  {
    title: "No return guarantees",
    description:
      "Our Advisory Service does not Guarantee nor Promise any Returns. Investments carry substantial Risk and the Invested Capital may be lost. This is the only outcome we assume at the time of giving an Advice; Returns are just a by-product of the Research that We do.",
  },
  {
    title: "No get-rich-quick ideas",
    description:
      "We don’t provide Quick-Rich ideas; for us it is hard to believe, whether such ideas even exist.",
  },
  {
    title: "No F&O recommendations",
    description:
      "We don’t provide any Advice on Futures & Options (F&O); simply because, it’s not the cup-of-tea for Retail Investors. Majority of our Clients are Retail Investors, for whom F&O may be the fastest way to lose their hard-earned wealth.",
  },
  {
    title: "Human, one-to-one service",
    description:
      "We are not available 24X7 to respond the Queries as our Advisory is run by Humans, not by Bots or AI Agents. Our Team works with full devotion to provide one-to-one service to each Client; hence, the response time may be higher.",
  },
];

const reasons = [
  {
    title: "One Service, Executed Properly.",
    description:
      "We do not spread across products and create complexity. Our attention goes to Investment Advice where we guide on building an Investment Portfolio that consists of Listed Equities and Mutual Funds.",
  },
  {
    title: "Advice Fitted To Client’s Risk Profile.",
    description:
      "We complete the Client’s Risk Profile first. Advice follows only after that. Each client’s situation is unique, so we design Customised Portfolios tailored to their Goals, Risk Profile, and Liquidity needs — it’s never a one-size-fits-all Model Portfolio.",
  },
  {
    title: "Client First.",
    description:
      "We just provide the Investment Advice and don’t force it upon any Client. The Client exercises own discretion before execution of any trade based on the Investment Advice. Hence, everything is in Client’s control.",
  },
  {
    title: "Simple Fee Structure.",
    description:
      "We charge a Fee based on the Assets on which the Client seeks our Investment Advice. Our Fee is 2% per annum. There are no hidden charges or commissions. Also, there is no Profit/Loss sharing.",
  },
  {
    title: "Clear Records and Clear Terms.",
    description:
      "Client receives a Written Agreement, including all the Terms & Conditions. This needs to be Signed compulsorily before any Investment Advice is given or any Fee is charged.",
  },
];

const whatsappUrl =
  "https://wa.me/919151636965?text=Hello%2C%20I%20would%20like%20to%20get%20started%20with%20HC%20Jain%20Equity%20Advisory.";

export default function HomepageContent() {
  return (
    <>
      <section aria-labelledby="preview-hero-title" className="preview-hero" id="home">
        <div className="preview-hero-inner">
          <div className="preview-hero-copy">
            <p className="preview-kicker">HC Jain Equity Advisory · SEBI Registered</p>
            <h1 id="preview-hero-title">
              Personalised Investment Advice, Built Around Client’s Risk Profile
            </h1>
            <div aria-label="Our commitments" className="preview-commitments">
              <span>No Intraday Calls</span>
              <span>No Stock Tips</span>
              <span>No Get-Rich-Quick Promises</span>
            </div>
            <div className="preview-actions">
              <Link className="preview-button preview-button-gold" href="/#services">
                Explore Advisory Service <span aria-hidden="true">↗</span>
              </Link>
              <a className="preview-text-link" href={whatsappUrl} rel="noreferrer" target="_blank">
                Get Started <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <aside aria-label="Our advice process" className="preview-process-card">
            <div className="preview-process-orbit" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p className="preview-card-kicker">A considered process</p>
            <h2>Advice with a reason behind it.</h2>
            <ol>
              <li><span>01</span> Understand your goals and risk profile</li>
              <li><span>02</span> Research the investment</li>
              <li><span>03</span> Explain the recommendation clearly</li>
            </ol>
          </aside>
        </div>
        <div aria-hidden="true" className="preview-hero-bottom" />
      </section>

      <section aria-labelledby="what-we-do-title" className="preview-what preview-section" id="what-we-do">
        <div className="preview-section-heading">
          <p className="preview-kicker">Independent. Transparent. Personal.</p>
          <h2 id="what-we-do-title">What We Do?</h2>
          <p className="preview-lead">
            We are a SEBI Registered, Fee-Only Investment Adviser
          </p>
        </div>
        <div className="preview-what-layout">
          <div className="preview-what-note">
            <span className="preview-note-mark" aria-hidden="true">“</span>
            <p>Clear advice, rooted in research and built around the person investing.</p>
            <span className="preview-note-caption">HC Jain Equity Advisory</span>
          </div>
          <div className="preview-points">
            <p><span aria-hidden="true">01</span> We Advise Clearly: What to Buy, Hold, Reduce or Exit in Listed Equities &amp; Mutual Funds</p>
            <p><span aria-hidden="true">02</span> Every Recommendation Starts with Client’s Goals and Risk Tolerance.</p>
            <p><span aria-hidden="true">03</span> We Analyse the Stock/Fund; Client Gets Advice That Is Reasoned and Explained.</p>
            <Link className="preview-button preview-button-purple" href="/#services">
              Explore Advisory Service <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="difference-title" className="preview-difference preview-section" id="difference">
        <div className="preview-section-heading preview-section-heading-centered">
          <p className="preview-kicker">Research before recommendation</p>
          <h2 id="difference-title">What Difference Can We Create?</h2>
          <p className="preview-lead">
            Markets do not reward activity; but reward decisions that are researched, sized correctly and stayed with through noise. Most investors lose money not because they lack information, but because they lack a process. We, as an Investment Adviser supply that process.
          </p>
        </div>
        <ScrollRevealGroup className="preview-principles">
          {principles.map((principle, index) => (
            <article
              className="preview-principle-card"
              data-reveal
              key={principle.title}
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <span className="preview-card-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
        <div className="preview-mid-cta">
          <p>Looking for advice built around your situation?</p>
          <a className="preview-button preview-button-gold" href={whatsappUrl} rel="noreferrer" target="_blank">
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="lag-title" className="preview-lag preview-section">
        <div className="preview-lag-heading">
          <p className="preview-kicker">A transparent relationship starts with honesty</p>
          <h2 id="lag-title">Where We Lag?</h2>
          <p>We want you to know what our service does—and does not—offer.</p>
          <div className="preview-lag-count">
            <span>04</span>
            <span>Clear service boundaries</span>
          </div>
        </div>
        <ScrollRevealGroup className="preview-limits">
          {limitations.map((limitation, index) => (
            <article
              className="preview-limit-card"
              data-reveal
              key={limitation.title}
              style={{ "--reveal-delay": `${index * 75}ms` } as CSSProperties}
            >
              <span aria-hidden="true" className="preview-limit-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{limitation.title}</h3>
              <p>{limitation.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
      </section>

      <section aria-labelledby="why-us-title" className="preview-why preview-section" id="why-us">
        <div className="preview-section-heading">
          <p className="preview-kicker">A relationship built on clarity</p>
          <h2 id="why-us-title">Why Prefer Us?</h2>
        </div>
        <ScrollRevealGroup className="preview-reasons">
          {reasons.map((reason, index) => (
            <article
              className="preview-reason-card"
              data-reveal
              key={reason.title}
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <span className="preview-reason-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
        <div className="preview-final-cta">
          <div>
            <p className="preview-kicker">Start with a conversation</p>
            <h2>Advice should fit you.</h2>
          </div>
          <a className="preview-button preview-button-gold" href={whatsappUrl} rel="noreferrer" target="_blank">
            Get Started on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
