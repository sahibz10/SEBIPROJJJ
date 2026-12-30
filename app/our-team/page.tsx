import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/app/components/site-footer";
import SiteHeader from "@/app/components/site-header";
import ScrollRevealGroup from "@/app/components/scroll-reveal-group";

export const metadata: Metadata = {
  title: "Meet the Founders | HC JAIN EQUITY ADVISORY",
  description:
    "Meet Rajat Jain and Niraj Jain, founders of HC Jain Equity Advisory.",
};

const founders = [
  {
    name: "Rajat Jain",
    initials: "RJ",
    qualifications: ["CA", "CS", "CMA"],
    certifications: [
      "CISA",
      "DISA",
      "NISM XV (Research Analyst)",
      "NISM XA (Investment Adviser Level 1)",
      "NISM XB (Investment Adviser Level 2)",
    ],
    currentWorkProfile: [
      "Educator for Financial Markets",
      "Mentoring start-ups on Strategy and Finance",
      "Research Analyst",
      "Investment Adviser",
    ],
    specialisations: [
      "IPOs",
      "Turnaround Strategy",
      "Fundamental Investing",
      "Futuristic Themes",
    ],
    pastExperience: [
      "Educator for Strategic Management, Business Laws, Financial Management, Cost Accounting and Information Technology for 10+ years.",
      "Worked with Aldine CA, Allen Ace and Unacademy.",
    ],
    focus: "Fundamental investing · IPOs · Turnaround strategy",
  },
  {
    name: "Niraj Jain",
    initials: "NJ",
    qualifications: ["CA"],
    certifications: [
      "NISM XV (Research Analyst)",
      "NISM XA (Investment Adviser Level 1)",
      "NISM XB (Investment Adviser Level 2)",
    ],
    currentWorkProfile: [
      "Educator for Financial Markets",
      "Research Analyst",
      "Investment Adviser",
    ],
    specialisations: [
      "Technical Analysis",
      "Stable and Growth Businesses",
      "ETF and Mutual Fund Investing",
    ],
    pastExperience: [
      "Educator for Financial Reporting, Accounting, Financial Management, Economics and Business Management for 15+ years.",
      "Worked with Allen Ace and Unacademy.",
    ],
    focus: "Technical analysis · Growth businesses · Mutual funds",
  },
];

export default function OurTeam() {
  return (
    <div className="team-page">
      <SiteHeader activePage="Our Team" />

      <main>
        <section aria-labelledby="team-page-title" className="team-page-hero">
          <div className="page-width team-page-hero-inner">
            <div className="team-page-intro">
              <p className="team-page-eyebrow">The people behind the advice</p>
              <h1 id="team-page-title">Meet the Founders</h1>
              <p>
                Rajat Jain and Niraj Jain lead the HC Jain Equity Advisory
                team. Together, they bring more than 8 years of hands-on
                personal investing and trading experience. They have spent the
                past couple of years simplifying equity investing for a wide
                retail audience through education-focused content.
              </p>
            </div>
            <ScrollRevealGroup className="team-founder-cards">
              {founders.map((founder, index) => (
                <article
                  className="team-founder-card"
                  data-reveal
                  key={founder.name}
                >
                  <span className="team-founder-number">0{index + 1}</span>
                  <span aria-hidden="true" className="team-founder-monogram">
                    {founder.initials}
                  </span>
                  <h2>{founder.name}</h2>
                  <p className="team-founder-qualification">{founder.qualifications.join(" · ")}</p>
                  <p className="team-founder-focus">{founder.focus}</p>
                </article>
              ))}
            </ScrollRevealGroup>
          </div>
        </section>

        <section aria-labelledby="team-story-title" className="team-story-section">
          <div className="page-width team-story-layout">
            <div className="team-story-heading">
              <p className="team-page-eyebrow">Where it began</p>
              <h2 id="team-story-title">The story behind HC Jain</h2>
            </div>
            <div className="team-story-copy">
              <p>
                Their passion for equities took root early and inspired them
                to advise family, friends and acquaintances on wealth
                management and equity investments—eventually leading to HC
                JAIN EQUITY ADVISORY.
              </p>
              <p>
                The founders named the firm in honour of their beloved father,
                Harish Chand Jain, who passed away at an early age. They intend
                to keep their father’s name alive for generations to come.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="founder-details-title" className="team-details-section">
          <div className="page-width">
            <div className="team-details-heading">
              <p className="team-page-eyebrow">Experience and expertise</p>
              <h2 id="founder-details-title">Two perspectives. One shared purpose.</h2>
              <p>
                Learn more about the founders’ qualifications, work and areas
                of specialisation.
              </p>
            </div>
            <ScrollRevealGroup className="team-profile-grid">
              {founders.map((founder, index) => (
                <article
                  className="team-profile-card"
                  data-reveal
                  key={founder.name}
                >
                  <header className="team-profile-header">
                    <span aria-hidden="true" className="team-profile-monogram">
                      {founder.initials}
                    </span>
                    <div>
                      <p className="team-profile-index">Founder 0{index + 1}</p>
                      <h3>{founder.name}</h3>
                      <p className="team-profile-qualifications">
                        {founder.qualifications.join(" · ")}
                      </p>
                    </div>
                  </header>
                  <div className="team-profile-sections">
                    <section className="team-profile-section team-certifications">
                      <h4>Certifications</h4>
                      <ul className="team-profile-list">
                        {founder.certifications.map((certification) => (
                          <li key={certification}>{certification}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="team-profile-section team-work-profile">
                      <h4>Current Work Profile</h4>
                      <ul className="team-profile-list">
                        {founder.currentWorkProfile.map((role) => (
                          <li key={role}>{role}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="team-profile-section team-specialisations">
                      <h4>Specialisation</h4>
                      <ul className="team-specialisation-list">
                        {founder.specialisations.map((specialisation) => (
                          <li key={specialisation}>{specialisation}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="team-profile-section team-past-experience">
                      <h4>Past Experience / Work</h4>
                      <ul className="team-profile-list">
                        {founder.pastExperience.map((experience) => (
                          <li key={experience}>{experience}</li>
                        ))}
                      </ul>
                    </section>
                  </div>
                </article>
              ))}
            </ScrollRevealGroup>
            <div className="team-page-cta">
              <div>
                <p className="team-page-eyebrow">Thoughtful, research-led guidance</p>
                <h2>See how our advisory service works.</h2>
              </div>
              <Link className="button button-gold" href="/#services">
                Explore Advisory Service <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter activePage="Our Team" />
    </div>
  );
}
