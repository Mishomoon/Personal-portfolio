
import portfolioImage from "../assets/images/portfolio-img.png";
import { usePreferences } from "../context/PreferencesContext";

function Hero() {
  const { language } = usePreferences();

  const isFinnish = language === "fi";

  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">
            {isFinnish ? "HEI, OLEN" : "HELLO, I'M"}
          </p>

          <h1>
            Mashair <span>Jafar.</span>
          </h1>

          <h2>
            {isFinnish
              ? "Tietotekniikan opiskelija"
              : "Information Technology Student"}
          </h2>

          <p className="hero-description">
            {isFinnish
              ? "Pidän merkityksellisten digitaalisten kokemusten luomisesta ja käytännön ratkaisujen kehittämisestä teknologian avulla. Opiskelen parhaillani tietotekniikan insinööriksi Oulun ammattikorkeakoulussa."
              : "I enjoy creating thoughtful digital experiences and building practical solutions through technology. Currently pursuing a Bachelor's degree in Information Technology at Oulu University of Applied Sciences."}
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              {isFinnish ? "Katso projektini" : "View My Projects"}
            </a>

            <a href="#contact" className="button-secondary">
              {isFinnish ? "Ota yhteyttä" : "Contact Me"}
            </a>
          </div>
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
