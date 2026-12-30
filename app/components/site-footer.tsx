import Image from "next/image";
import Link from "next/link";
import logo from "../logosebi.png";

const footerQuickLinks = [
  { label: "Services", href: "/services" },
  { label: "Fees", href: "/fees" },
  { label: "Our Team", href: "/our-team" },
  { label: "Subscribe Now", href: "/subscribe-now" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Investor Charter", href: "/#investor-charter" },
  { label: "MITC – Investment Adviser", href: "/#mitc" },
  { label: "Complaint Table", href: "/#complaint-table" },
  { label: "Grievance Redressal", href: "/#grievance-redressal" },
  { label: "Refund Policy", href: "/#refund-policy" },
  { label: "Privacy Policy", href: "/#privacy-policy" },
  { label: "Terms & Conditions", href: "/#terms-conditions" },
  { label: "SEBI SCORES", href: "https://scores.sebi.gov.in/", external: true },
  { label: "SMART ODR", href: "https://smartodr.in/", external: true },
];

type SiteFooterProps = {
  activePage?: "Our Team" | "Subscribe Now" | "Contact Us" | "Fees" | "How it Works" | "Services";
};

export default function SiteFooter({ activePage }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-top">
          <Link aria-label="HC JAIN EQUITY ADVISORY home" className="brand" href="/">
            <Image alt="" className="brand-logo" height={44} src={logo} width={44} />
            <span className="brand-name">HC JAIN EQUITY ADVISORY</span>
          </Link>
        </div>
        <div className="footer-details">
          <div className="footer-registrations">
            <p className="footer-adviser-type">SEBI Registered Investment Adviser</p>
            <p className="footer-registration-line">
              <span>SEBI Registration Number</span>
              <strong>INA000024259</strong>
            </p>
            <p className="footer-registration-line">
              <span>BSE Enlistment Number</span>
              <strong>2668</strong>
            </p>
          </div>
          <address className="footer-contact-list">
            <div className="footer-contact-item">
              <span aria-hidden="true" className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span>13/1034, Sector 13, Girdhar Marg, Malviya Nagar, Jaipur – 302017</span>
            </div>
            <a className="footer-contact-item" href="tel:+919151636965">
              <span aria-hidden="true" className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z" />
                </svg>
              </span>
              <span>+91-9151-63-69-65</span>
            </a>
            <a className="footer-contact-item" href="mailto:iahcjainequityadvisory@gmail.com">
              <span aria-hidden="true" className="footer-contact-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <span>iahcjainequityadvisory@gmail.com</span>
            </a>
          </address>
        </div>
        <nav aria-labelledby="footer-quick-links-title" className="footer-quick-links">
          <h2 id="footer-quick-links-title">Quick Links</h2>
          <div className="footer-quick-links-grid">
            {footerQuickLinks.map((link) => (
              link.external ? (
                <a href={link.href} key={link.label} rel="noreferrer" target="_blank">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link
                  aria-current={link.label === activePage ? "page" : undefined}
                  href={link.href}
                  key={link.label}
                >
                  {link.label}
                </Link>
              )
            ))}
          </div>
        </nav>
        <div className="policy-placeholders">
          <Link className="policy-placeholder-link" href="/#refund-policy" id="refund-policy">
            <h3>Refund Policy</h3>
          </Link>
          <Link className="policy-placeholder-link" href="/#terms-conditions" id="terms-conditions">
            <h3>Terms &amp; Conditions</h3>
          </Link>
        </div>
        <section aria-label="Investment risk disclaimers" className="footer-disclaimer">
          <p>
            <strong>Warning:</strong> Investment in Securities Market are
            Subject to Market Risks. Read all the Related Documents Carefully
            Before Investing.
          </p>
          <p>
            <strong>Disclaimer:</strong> Registration Granted by SEBI,
            Membership of BSE &amp; Certification from NISM in no way
            Guarantee Performance of the Intermediary or Provide any
            Assurance of Returns to Investors.
          </p>
        </section>
        <p className="copyright">© 2026 HC JAIN EQUITY ADVISORY. All rights reserved.</p>
      </div>
    </footer>
  );
}
