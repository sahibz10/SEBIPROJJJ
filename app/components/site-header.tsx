import Image from "next/image";
import Link from "next/link";
import logo from "../logosebi.png";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/services" },
  { label: "Fees", href: "/fees" },
  { label: "Our Team", href: "/our-team" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Investor Charter", href: "/#investor-charter" },
  { label: "Complaint Table", href: "/#complaint-table" },
];

type SiteHeaderProps = {
  activePage?: "Our Team" | "Subscribe Now" | "Contact Us" | "Fees" | "How it Works" | "Services";
};

export default function SiteHeader({ activePage }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="header-top page-width">
        <Link aria-label="HC JAIN EQUITY ADVISORY home" className="brand" href="/">
          <Image alt="" className="brand-logo" height={44} priority src={logo} width={44} />
          <span className="brand-name">HC JAIN EQUITY ADVISORY</span>
        </Link>
        <div className="header-actions">
          <Link
            aria-current={activePage === "Subscribe Now" ? "page" : undefined}
            className="button button-gold button-small"
            href="/subscribe-now"
          >
            Subscribe Now
          </Link>
          <Link
            aria-current={activePage === "Contact Us" ? "page" : undefined}
            className="button button-outline button-small"
            href="/contact-us"
          >
            Contact Us
          </Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Toggle navigation menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map(({ label, href }) => (
              <Link
                aria-current={label === activePage ? "page" : undefined}
                href={href}
                key={label}
              >
                {label}
              </Link>
            ))}
            <Link
              aria-current={activePage === "Subscribe Now" ? "page" : undefined}
              href="/subscribe-now"
            >
              Subscribe Now
            </Link>
            <Link
              aria-current={activePage === "Contact Us" ? "page" : undefined}
              href="/contact-us"
            >
              Contact Us
            </Link>
            <Link href="/#regulatory-disclosures">Regulatory Disclosures</Link>
          </nav>
        </details>
      </div>
      <nav aria-label="Main navigation" className="main-nav">
        <div className="page-width nav-inner">
          {navigation.map(({ label, href }) => (
            <Link
              aria-current={label === activePage ? "page" : undefined}
              href={href}
              key={label}
            >
              {label}
            </Link>
          ))}
          <details className="disclosure-menu">
            <summary>
              Regulatory Disclosures <span aria-hidden="true">⌄</span>
            </summary>
            <div className="disclosure-dropdown">
              <Link href="/#registration-details">Registration Details</Link>
              <Link href="/#mitc">MITC</Link>
              <Link href="/#grievance-redressal">Grievance Redressal</Link>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
