
import "./Footer.css";
import { usePreferences } from "../context/PreferencesContext";

function ExternalLinkIcon() {
  return (
    <svg
      className="external-link-icon"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 11L11 5M6 5H11V10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Footer() {
  const { language } = usePreferences();
  const fi = language === "fi";

  const navigation = [
    { label: fi ? "Etusivu" : "Home", href: "#home" },
    { label: fi ? "Minusta" : "About", href: "#about" },
    { label: fi ? "Taidot" : "Skills", href: "#skills" },
    { label: fi ? "Projektit" : "Projects", href: "#projects" },
    { label: fi ? "Kokemus" : "Experience", href: "#experience" },
    { label: fi ? "Yhteystiedot" : "Contact", href: "#contact" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <a href="#home" className="footer-logo">
            M<span>.</span>
          </a>

          <nav
            className="footer-nav"
            aria-label={fi ? "Alatunnisteen navigointi" : "Footer navigation"}
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href="https://github.com/Mishomoon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
            >
              GitHub
              <ExternalLinkIcon />
            </a>

            <a
              href="https://www.linkedin.com/in/mashair-jafer-9097232aa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn profile"
            >
              LinkedIn
              <ExternalLinkIcon />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Mashair Jafer.{" "}
            {fi ? "Kaikki oikeudet pidätetään." : "All rights reserved."}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
