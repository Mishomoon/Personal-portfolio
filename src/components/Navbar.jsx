
import { useState } from "react";
import { usePreferences } from "../context/PreferencesContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, theme, toggleLanguage, toggleTheme } = usePreferences();

  const navigation = [
    { label: language === "en" ? "Home" : "Etusivu", href: "#home" },
    { label: language === "en" ? "About" : "Minusta", href: "#about" },
    { label: language === "en" ? "Skills" : "Taidot", href: "#skills" },
    { label: language === "en" ? "Projects" : "Projektit", href: "#projects" },
    { label: language === "en" ? "Experience" : "Kokemus", href: "#experience" },
    { label: language === "en" ? "Contact" : "Yhteystiedot", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          M<span>.</span>
        </a>

        <nav
          id="main-navigation"
          className={`navbar-links ${menuOpen ? "active" : ""}`}
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            className="navbar-control language-toggle"
            onClick={toggleLanguage}
            aria-label={language === "en" ? "Vaihda suomeksi" : "Switch to English"}
          >
            {language.toUpperCase()}
          </button>

          <button
            className="navbar-control theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" width="19" height="19">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M4.93 19.07L6.34 17.66M17.66 6.34L19.07 4.93"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" width="19" height="19">
                <path
                  d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <a href="#contact" className="navbar-cta" onClick={closeMenu}>
            {language === "en" ? "Let's Talk" : "Ota yhteyttä"}
          </a>

         <button
  className="menu-toggle"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label={menuOpen ? "Close menu" : "Open menu"}
  aria-expanded={menuOpen}
  aria-controls="main-navigation"
>
  <span className="menu-icon">
    <span />
    <span />
    <span />
  </span>
</button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
