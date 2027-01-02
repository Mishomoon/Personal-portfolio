
import "./About.css";
import { usePreferences } from "../context/PreferencesContext";

function About() {
  const { language } = usePreferences();
  const isFinnish = language === "fi";

  const aboutDetails = [
    {
      number: "01",
      title: isFinnish ? "Koulutus" : "Education",
      description: isFinnish
        ? "Opiskelen tietotekniikan insinööriksi Oulun ammattikorkeakoulussa."
        : "Pursuing a Bachelor's degree in Information Technology at Oulu University of Applied Sciences.",
    },
    {
      number: "02",
      title: isFinnish ? "Kiinnostuksen kohteet" : "Areas of interest",
      description: isFinnish
        ? "Verkkokehitys, ohjelmistotekniikka ja käytännön sovellusten rakentaminen."
        : "Web development, software engineering and building practical applications.",
    },
    {
      number: "03",
      title: isFinnish ? "Tämänhetkinen painopiste" : "Current focus",
      description: isFinnish
        ? "Ohjelmointitaitojeni kehittäminen opintojen, ryhmäprojektien ja omien projektien kautta."
        : "Developing my programming skills through coursework, team projects and personal projects.",
    },
  ];

  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-heading">
          <span className="about-label">
            {isFinnish ? "MINUSTA" : "ABOUT"}
          </span>

          <h2>
            {isFinnish
              ? "Taustani ja kiinnostuksen kohteeni."
              : "Background & interests."}
          </h2>

          <p>
            {isFinnish
              ? "Tutustu koulutukseeni ja kiinnostukseeni teknologiaa kohtaan."
              : "A closer look at my education and interests in technology."}
          </p>
        </div>

        <div className="about-content">
          <div className="about-intro">
            <span className="about-intro-label">
              {isFinnish ? "HIEMAN MINUSTA" : "A BIT ABOUT ME"}
            </span>

            <h3>
              {isFinnish
                ? "Tietotekniikan opiskelija, jota kiinnostaa verkkokehitys."
                : "Information Technology student with an interest in web development."}
            </h3>

            <p>
              {isFinnish
                ? "Opiskelen tietotekniikan insinööriksi Oulun ammattikorkeakoulussa. Opintoihini kuuluu verkkokehitystä, ohjelmointia, tietokantoja ja ohjelmistoteknologioita."
                : "I'm studying for a Bachelor's degree in Information Technology at Oulu University of Applied Sciences. My studies include web development, programming, databases and software technologies."}
            </p>

            <p>
              {isFinnish
                ? "Opintojeni ohella työskentelen opintoihin liittyvien ja omien projektien parissa soveltaakseni oppimaani ja saadakseni käytännön kokemusta ohjelmistokehityksestä."
                : "Alongside my studies, I work on academic and personal projects to apply what I learn and gain practical development experience."}
            </p>
          </div>

          <div className="about-details">
            {aboutDetails.map((item) => (
              <article className="about-detail" key={item.number}>
                <span className="about-detail-number">
                  {item.number}
                </span>

                <div className="about-detail-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
