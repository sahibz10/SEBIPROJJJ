import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import HomepageContent from "@/app/homepage-content";
import ContactForm from "@/app/contact-form";

const services = [
  {
    number: "01",
    name: "Listed equities",
    visual: "equities",
    description:
      "Research-led advice on what to buy, hold, reduce or exit, explained with reasons.",
  },
  {
    number: "02",
    name: "Mutual funds",
    visual: "funds",
    description:
      "Recommendations begin with your goals, risk tolerance and existing investments.",
  },
  {
    number: "03",
    name: "Portfolio construction",
    visual: "portfolio",
    description:
      "Position sizing, sector exposure and overlap considered across your portfolio.",
  },
  {
    number: "04",
    name: "Ongoing research",
    visual: "research",
    description:
      "Annual reports, results and business developments monitored consistently.",
  },
];

type ServiceVisual = (typeof services)[number]["visual"];

function ServiceArtwork({ visual }: { visual: ServiceVisual }) {
  if (visual === "equities") {
    return (
      <svg className="service-illustration" viewBox="0 0 320 265" aria-hidden="true">
        <rect x="38" y="46" width="244" height="164" rx="18" fill="#28134d" stroke="#a988ce" strokeOpacity=".7" />
        <circle cx="57" cy="64" r="3" fill="#f3d16a" />
        <circle cx="69" cy="64" r="3" fill="#a988ce" />
        <path d="M56 91h53M56 101h31" stroke="#a988ce" strokeOpacity=".55" strokeLinecap="round" />
        <path d="M60 172h204M60 145h204M60 118h204" stroke="#fff" strokeOpacity=".1" />
        <path d="M78 164v-21h12v21m20 0v-36h12v36m20 0v-50h12v50m20 0v-29h12v29m20 0v-67h12v67m20 0v-45h12v45" fill="#d7ad4c" fillOpacity=".8" />
        <path className="service-chart-line" d="m63 151 34-17 29 7 28-26 30 10 34-28 37-12" fill="none" stroke="#fff1b1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="255" cy="85" r="5" fill="#fff1b1" />
        <rect x="96" y="215" width="128" height="7" rx="3.5" fill="#d8c8ed" fillOpacity=".8" />
      </svg>
    );
  }

  if (visual === "funds") {
    return (
      <svg className="service-illustration" viewBox="0 0 320 265" aria-hidden="true">
        <rect x="54" y="39" width="212" height="190" rx="18" fill="#fffaf0" />
        <path d="M77 67h81M77 77h48" stroke="#7349a2" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
        <circle cx="125" cy="145" r="43" fill="none" stroke="#e9ddf5" strokeWidth="18" />
        <circle cx="125" cy="145" r="43" fill="none" stroke="#d4aa45" strokeWidth="18" strokeDasharray="93 270" transform="rotate(-90 125 145)" />
        <circle cx="125" cy="145" r="43" fill="none" stroke="#7651a0" strokeWidth="18" strokeDasharray="61 270" strokeDashoffset="-100" transform="rotate(-90 125 145)" />
        <circle cx="125" cy="145" r="43" fill="none" stroke="#b48bcf" strokeWidth="18" strokeDasharray="48 270" strokeDashoffset="-168" transform="rotate(-90 125 145)" />
        <path d="M190 117h48M190 128h34M190 153h48M190 164h34M190 189h48" stroke="#6b4b8a" strokeOpacity=".42" strokeWidth="5" strokeLinecap="round" />
        <circle className="service-fund-dot service-fund-dot-1" cx="181" cy="119" r="4" fill="#d4aa45" />
        <circle className="service-fund-dot service-fund-dot-2" cx="181" cy="155" r="4" fill="#7651a0" />
        <circle className="service-fund-dot service-fund-dot-3" cx="181" cy="191" r="4" fill="#b48bcf" />
        <path d="M82 213h156" stroke="#d8c8ed" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (visual === "portfolio") {
    return (
      <svg className="service-illustration" viewBox="0 0 320 265" aria-hidden="true">
        <rect x="39" y="48" width="242" height="168" rx="18" fill="#28134d" stroke="#a988ce" strokeOpacity=".7" />
        <path d="M60 72h72M60 82h42" stroke="#d8c8ed" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
        <circle cx="226" cy="79" r="17" fill="none" stroke="#d5aa45" strokeWidth="7" strokeDasharray="74 34" transform="rotate(-38 226 79)" />
        <path d="M62 112h196M62 148h196M62 184h196" stroke="#fff" strokeOpacity=".12" />
        <path className="service-allocation-bar service-allocation-bar-1" d="M62 113h83" stroke="#d5aa45" strokeWidth="11" strokeLinecap="round" />
        <path className="service-allocation-bar service-allocation-bar-2" d="M62 149h132" stroke="#b48bcf" strokeWidth="11" strokeLinecap="round" />
        <path className="service-allocation-bar service-allocation-bar-3" d="M62 185h108" stroke="#f3e8cb" strokeWidth="11" strokeLinecap="round" />
        <rect x="157" y="107" width="52" height="12" rx="6" fill="#d5aa45" fillOpacity=".35" />
        <rect x="207" y="143" width="42" height="12" rx="6" fill="#b48bcf" fillOpacity=".4" />
        <rect x="183" y="179" width="66" height="12" rx="6" fill="#f3e8cb" fillOpacity=".28" />
        <path d="M93 223h134" stroke="#d8c8ed" strokeWidth="7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className="service-illustration" viewBox="0 0 320 265" aria-hidden="true">
      <path d="M76 45h142l31 31v151H76z" fill="#fffaf0" />
      <path d="M218 45v32h31" fill="#eadcf6" />
      <path d="M99 84h92M99 96h65" stroke="#7651a0" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
      <rect x="99" y="116" width="96" height="70" rx="8" fill="#f0e7f7" />
      <path d="M111 173v-20h11v20m15 0v-34h11v34m15 0v-26h11v26" fill="#b48bcf" />
      <path d="m111 148 24-12 17 7 26-18" fill="none" stroke="#b98228" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M99 200h98M99 210h72" stroke="#7651a0" strokeOpacity=".35" strokeWidth="4" strokeLinecap="round" />
      <g className="service-research-glass">
        <circle cx="224" cy="169" r="28" fill="none" stroke="#d5aa45" strokeWidth="8" />
        <path d="m244 190 22 22" stroke="#d5aa45" strokeWidth="10" strokeLinecap="round" />
        <circle cx="224" cy="169" r="9" fill="#b48bcf" fillOpacity=".75" />
      </g>
    </svg>
  );
}

const steps = [
  ["First call", "You tell us what you need. We say honestly if we can help."],
  [
    "Agreement and KYC",
    "Scope, fees and terms are agreed before any advice begins.",
  ],
  [
    "Risk profile",
    "We assess how much risk you can take, and how much you want to take.",
  ],
  [
    "Written advice",
    "You receive reasoned recommendations and decide whether to act.",
  ],
  [
    "Ongoing research",
    "We monitor businesses and explain the advice through changing markets.",
  ],
];

const complaints = [
  "Directly from investors",
  "SEBI (SCORES)",
  "Other sources",
  "Total",
];

const registrationDetails = [
  ["Registered name", "[Name as shown on SEBI certificate]"],
  ["SEBI registration number", "[INA number]"],
  ["Type and validity", "[Individual / non-individual, validity]"],
  ["BSE enlistment number", "[Enlistment number]"],
  ["Registered address", "[Full address and phone]"],
  ["Principal officer", "[Name, phone and email]"],
  ["Compliance and grievance officer", "[Name, phone and email]"],
  ["SEBI regional or local office", "[Office address]"],
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <div className="home-preview">
          <HomepageContent />
        </div>

        <section aria-labelledby="services-title" className="section services-section" id="services">
          <div className="page-width">
            <div className="section-intro">
              <div>
                <p className="eyebrow">Focused investment advice</p>
                <h2 id="services-title">Listed equities and mutual funds</h2>
              </div>
              <p>
                Advice on securities markets, shaped by your goals and risk
                profile—not a one-size-fits-all model portfolio.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.name}>
                  <div className={`service-art service-art-${index + 1}`}>
                    <ServiceArtwork visual={service.visual} />
                  </div>
                  <p className="card-kicker">{service.number} / Advisory</p>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="promise-band">
          <div className="page-width promise-inner">
            <span aria-hidden="true" className="promise-mark">✳</span>
            <p>
              You pay us a fee, and nobody else pays us anything. No commission,
              no product to push, no promise of returns.
            </p>
          </div>
        </section>

        <section aria-labelledby="process-title" className="section process-section" id="how-it-works">
          <div className="page-width process-layout">
            <div className="process-aside">
              <p className="eyebrow">A considered process</p>
              <h2 id="process-title">Five calm,<br />careful steps</h2>
              <p>
                Nothing is recommended until the agreement is signed and your
                risk profile is done.
              </p>
            </div>
            <ol className="steps-list">
              {steps.map(([title, description], index) => (
                <li key={title}>
                  <span className="step-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="fees-title" className="section fees-section" id="fees">
          <div className="page-width">
            <div className="fees-intro">
              <div>
                <p className="eyebrow">Simple and transparent</p>
                <h2 id="fees-title">One clear fee, agreed<br />before we begin</h2>
              </div>
              <p>
                An annual advisory fee based on the assets on which you seek
                advice. Payments are made through banking channels, never in cash.
              </p>
            </div>
            <article className="fees-overview">
              <div className="fees-overview-rate">
                <span className="fees-overview-label">Annual advisory fee</span>
                <div className="fees-rate-lockup">
                  <span>2</span><span>%</span>
                </div>
                <p className="fees-rate-period">per annum</p>
                <div className="fees-rate-accent" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <p className="fees-rate-caption">Calculated on Assets Under Advice</p>
              </div>
              <div className="fees-overview-details">
                <div className="fees-overview-copy">
                  <p className="fees-overview-kicker">Fee basis</p>
                  <h3>Assets under advice</h3>
                  <p>The fee is based on the assets on which you seek advice.</p>
                </div>
                <ul aria-label="Fee assurances" className="fees-assurances">
                  <li><span aria-hidden="true">01</span>No hidden charges</li>
                  <li><span aria-hidden="true">02</span>No commissions</li>
                  <li><span aria-hidden="true">03</span>No profit/loss sharing</li>
                </ul>
                <div className="fees-overview-footer">
                  <p>Within applicable SEBI limits</p>
                  <Link className="button button-gold" href="/subscribe-now">
                    Subscribe Now <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="faq-section">
          <div className="page-width faq-layout">
            <div>
              <p className="eyebrow">A little clarity goes a long way</p>
              <h2 id="faq-title">Questions<br />people ask first</h2>
            </div>
            <div className="faq-list">
              <details open>
                <summary>Do you guarantee returns?</summary>
                <p>
                  No. Markets go up and down, and no registered adviser may
                  promise a return. Be careful of anyone who does.
                </p>
              </details>
              <details>
                <summary>Will you hold my money?</summary>
                <p>
                  No. Your investments stay in your own name and accounts. You
                  pay us only the advisory fee.
                </p>
              </details>
              <details>
                <summary>How do I check your registration?</summary>
                <p>
                  Verify the adviser’s name and registration number on SEBI’s
                  official website before engaging their services.
                </p>
              </details>
              <details>
                <summary>Do I have to follow your advice?</summary>
                <p>
                  No. The decision is always yours, and you can carry out the
                  plan through any provider you choose.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section section-dark" id="contact">
          <div className="page-width contact-layout">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-muted">A good first step</p>
              <h2 id="contact-title">Begin with a private<br />conversation</h2>
              <p>
                Get in touch to discuss our fee-only advisory service. Please
                don’t send PAN, bank or login details here.
              </p>
              <address>
                <a href="tel:+919151636965">+91-9151-63-69-65</a>
                <a href="mailto:iahcjainequityadvisory@gmail.com">iahcjainequityadvisory@gmail.com</a>
                <span>13/1034, Sector 13, Girdhar Marg, Malviya Nagar, Jaipur – 302017</span>
              </address>
            </div>
            <ContactForm />
          </div>
        </section>

        <section aria-labelledby="charter-title" className="section disclosures-section">
          <div className="page-width">
            <div className="charter-row" id="investor-charter">
              <div>
                <p className="eyebrow">Your rights and responsibilities</p>
                <h2 id="charter-title">Investor charter</h2>
              </div>
              <div>
                <p>
                  What you can expect from us, your rights as an investor, and
                  what we ask of you.
                </p>
                <a className="inline-link" href="#investor-charter">
                  Read the investor charter <span aria-hidden="true">↗</span>
                </a>
                {/* <p className="document-note">Add your approved investor charter PDF link here.</p> */}
              </div>
            </div>

            <div className="complaint-section" id="complaint-table">
              <div className="table-heading">
                <div>
                  <p className="eyebrow">Accountability, in the open</p>
                  <h2>Complaint table</h2>
                </div>
                <p>Investor complaints, month ending [Month YYYY]</p>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Received from</th>
                      <th scope="col">Pending last month</th>
                      <th scope="col">Received</th>
                      <th scope="col">Resolved</th>
                      <th scope="col">Total pending</th>
                      <th scope="col">Pending over 3 months</th>
                      <th scope="col">Average days to resolve</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((source) => (
                      <tr key={source}>
                        <th scope="row">{source}</th>
                        <td>[—]</td>
                        <td>[—]</td>
                        <td>[—]</td>
                        <td>[—]</td>
                        <td>[—]</td>
                        <td>[—]</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="document-note">
                Replace the placeholders with the latest verified monthly complaint data.
              </p>
            </div>

            <div className="regulatory-section" id="regulatory-disclosures">
              <p className="eyebrow">Clear information, always available</p>
              <h2>Regulatory disclosures</h2>
              <div className="regulatory-subsection" id="registration-details">
                <h3>Registration details</h3>
                <dl className="registration-grid">
                  {registrationDetails.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mitc-block" id="mitc">
                <div>
                  <h3>MITC</h3>
                  <p>
                    The most important terms and conditions of our advisory
                    agreement. Please read them before you sign.
                  </p>
                </div>
                <a className="inline-link" href="#mitc">
                  Read the MITC <span aria-hidden="true">↗</span>
                </a>
                {/* <p className="document-note">Add your approved MITC PDF link here.</p> */}
              </div>
              <div className="grievance-block" id="grievance-redressal">
                <h3>Grievance redressal</h3>
                <div className="grievance-grid">
                  <article>
                    <span className="grievance-number">01</span>
                    <h4>Write to us first</h4>
                    <p>[Grievance officer name, phone and email]</p>
                    <a className="inline-link" href="#contact">Contact us</a>
                  </article>
                  <article>
                    <span className="grievance-number">02</span>
                    <h4>Complain on SCORES</h4>
                    <p>If our reply does not settle it, take it to SEBI’s complaint portal.</p>
                    <a className="inline-link" href="https://scores.sebi.gov.in/" rel="noreferrer" target="_blank">
                      SEBI SCORES <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                  <article>
                    <span className="grievance-number">03</span>
                    <h4>Use Smart ODR</h4>
                    <p>If it is still not settled, ask for online dispute resolution.</p>
                    <a className="inline-link" href="https://smartodr.in/" rel="noreferrer" target="_blank">
                      Smart ODR portal <span aria-hidden="true">↗</span>
                    </a>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
