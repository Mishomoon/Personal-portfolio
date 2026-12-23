
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <a href="#home" className="footer-logo">
            M<span>.</span>
          </a>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>

         <div className="footer-socials">
  <a href="https://github.com/Mishomoon" target="_blank" rel="noreferrer">
    GitHub
    <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </a>

  <a href="https://www.linkedin.com/in/mashair-jafer-9097232aa/" target="_blank" rel="noreferrer">
    LinkedIn
    <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </a>
</div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Mashair Jafer. All rights reserved.</span>
          <span>Designed & built with care.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
