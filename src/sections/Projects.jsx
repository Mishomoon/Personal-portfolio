
import "./Projects.css";
import { usePreferences } from "../context/PreferencesContext";

import gfeImage from "../assets/images/gfe-project.png";
import rioImage from "../assets/images/rio-cinema-project.png";
import marioImage from "../assets/images/animated-portfolio.png";
import personalImage from "../assets/images/personal-portfolio.png";

const projects = [
  {
    number: "01",
    title: "Gig For Everyone",
    category: { en: "Web Development", fi: "Verkkokehitys" },
    type: { en: "Team Project", fi: "Ryhmäprojekti" },
    description: {
      en: "A web platform connecting people who need small local jobs done with trusted workers. Includes gig browsing, job posting, user profiles and authentication.",
      fi: "Verkkopalvelu, joka yhdistää pieniä paikallisia töitä tarvitsevat ihmiset luotettaviin työntekijöihin. Palveluun kuuluu työtehtävien selaaminen ja julkaiseminen sekä käyttäjäprofiilit ja kirjautuminen.",
    },
    image: gfeImage,
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL"],
    demo: "https://gfe-project-frontend3.onrender.com/",
    github: "https://github.com/trandiem-cmd/GFE-Project",
  },
  {
    number: "02",
    title: "RIO Cinema",
    category: { en: "Full-Stack Development", fi: "Full-stack-kehitys" },
    type: { en: "Team Project", fi: "Ryhmäprojekti" },
    description: {
      en: "A cinema management platform where customers can book movie tickets while staff and administrators manage reservations, payments and cinema operations.",
      fi: "Elokuvateatterin hallintajärjestelmä, jossa asiakkaat voivat varata elokuvalippuja ja henkilökunta sekä ylläpitäjät hallinnoivat varauksia, maksuja ja teatterin toimintaa.",
    },
    image: rioImage,
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Stripe", "TMDB"],
    demo: "https://rio-theater-frontend-aqg4hmbje5b4bagb.switzerlandnorth-01.azurewebsites.net/",
    github: "https://github.com/trandiem-cmd/movie-theater-management-system",
  },
  {
    number: "03",
    title: "Interactive Pixel-Art Portfolio",
    category: { en: "Frontend Development", fi: "Frontend-kehitys" },
    type: { en: "Personal Project", fi: "Oma projekti" },
    description: {
      en: "An interactive, game-inspired portfolio featuring a pixel-art character, keyboard controls, English and Finnish language support, and day and night themes.",
      fi: "Pelihenkinen interaktiivinen portfolio, jossa on pikselitaidehahmo, näppäimistöohjaus, englannin ja suomen kielen tuki sekä päivä- ja yöteemat.",
    },
    image: marioImage,
    technologies: ["React", "JavaScript", "CSS", "Vite", "i18next"],
    demo: "https://my-portfolio-cq4.pages.dev/",
    github: "https://github.com/Mishomoon/my-portfolio",
  },
  {
    number: "04",
    title: "Personal Portfolio",
    category: { en: "Frontend Development", fi: "Frontend-kehitys" },
    type: { en: "Personal Project", fi: "Oma projekti" },
    description: {
      en: "A personal developer portfolio designed to showcase my background, technical skills, experience and projects through a clean, interactive design.",
      fi: "Henkilökohtainen kehittäjäportfolio, joka esittelee taustaani, teknistä osaamistani, kokemustani ja projektejani selkeän ja interaktiivisen ulkoasun avulla.",
    },
    image: personalImage,
    technologies: ["React", "JavaScript", "Vite", "CSS", "Formspree"],
    demo: "https://personal-portfolio-btv.pages.dev/",
    github: "https://github.com/Mishomoon/Personal-portfolio",
  },
];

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

function Projects() {
  const { language } = usePreferences();
  const fi = language === "fi";

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="section-eyebrow">
            {fi ? "PROJEKTINI" : "MY WORK"}
          </span>

          <h2>
            {fi ? "Valitut projektit." : "Selected Projects."}
          </h2>

          <p>
            {fi
              ? "Valikoima ryhmä- ja omia projektejani, joissa olen tutustunut verkkokehitykseen ja ohjelmistoteknologioihin."
              : "A selection of team and personal projects exploring web development and software technologies."}
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
              role="link"
              tabIndex={0}
              aria-label={
                fi
                  ? `Avaa ${project.title} -projektin esittely`
                  : `Open ${project.title} live demo`
              }
              onClick={() => {
                window.open(project.demo, "_blank", "noopener,noreferrer");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  window.open(project.demo, "_blank", "noopener,noreferrer");
                }
              }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-content">
                <div className="project-meta">
                  <span className="project-category">
                    {project.category[language]}
                  </span>
                  <span className="project-type">
                    {project.type[language]}
                  </span>
                </div>

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-status">
                    {fi ? "Valmis" : "Completed"}
                  </span>
                </div>

                <p className="project-description">
                  {project.description[language]}
                </p>

                <div
                  className="project-tech"
                  aria-label={fi ? "Käytetyt teknologiat" : "Technologies used"}
                >
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    {fi ? "Esittely" : "Live Demo"}
                    <ExternalLinkIcon />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                  >
                    GitHub
                    <ExternalLinkIcon />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
