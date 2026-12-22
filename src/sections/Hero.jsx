import portfolioImage from "../assets/images/portfolio-img.png";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-content">
          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1>
            Mashair <span>Jafar.</span>
          </h1>

          <h2>
            IT Student & Aspiring Software Developer
          </h2>

          <p className="hero-description">
            I enjoy creating thoughtful digital experiences
            and building practical solutions through technology.
            Currently studying Information Technology at OAMK.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              View My Projects
            </a>

            <a href="#contact" className="button-secondary">
              Contact Me
            </a>
          </div>

          <p className="hero-location">
            Based in Oulu, Finland
          </p>
        </div>

        <div className="hero-image">
  <img
    src={portfolioImage}
    alt="Mashair Jafar"
    className="hero-portrait"
  />
</div>
      </div>
    </section>
  );
}

export default Hero;
