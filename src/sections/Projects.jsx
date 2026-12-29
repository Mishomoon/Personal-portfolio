import "./Projects.css";

import gfeImage from "../assets/images/gfe-project.png";
import rioImage from "../assets/images/rio-cinema-project.png";
import marioImage from "../assets/images/animated-portfolio.png";
import personalImage from "../assets/images/personal-portfolio.png";

const projects = [
  {
    number: "01",
    title: "Gig For Everyone",
    category: "Web Development · Team Project",
    description:
      "A web platform connecting people who need small local jobs done with trusted workers. Includes gig browsing, job posting, user profiles and authentication.",
    image: gfeImage,
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL"],
    demo: "https://gfe-project-frontend3.onrender.com/",
    github: "https://github.com/trandiem-cmd/GFE-Project",
    status: "Completed",
  },
  {
    number: "02",
    title: "RIO Cinema",
    category: "Full-Stack Development · Team Project",
    description:
      "A cinema management platform where customers can book movie tickets while staff and administrators manage reservations, payments and cinema operations.",
    image: rioImage,
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Stripe", "TMDB"],
    demo: "https://rio-theater-frontend-aqg4hmbje5b4bagb.switzerlandnorth-01.azurewebsites.net/",
    github: "https://github.com/trandiem-cmd/movie-theater-management-system",
    status: "Completed",
  },
  {
    number: "03",
    title: "Interactive Pixel-Art Portfolio",
    category: "Frontend Development · Personal Project",
    description:
      "An interactive, game-inspired portfolio featuring a pixel-art character, keyboard controls, English and Finnish language support, and day and night themes.",
    image: marioImage,
    technologies: ["React", "JavaScript", "CSS", "Vite", "i18next"],
    demo: "https://my-portfolio-cq4.pages.dev/",
    github: "https://github.com/Mishomoon/my-portfolio",
    status: "Completed",
  },
  {
    number: "04",
    title: "Personal Portfolio",
    category: "Frontend Development · Personal Project",
    description:
      "A personal developer portfolio designed to showcase my background, technical skills, experience and projects through a clean, interactive design.",
    image: personalImage,
    technologies: ["React", "JavaScript", "Vite", "CSS","Formspree"],
    demo: "https://personal-portfolio-btv.pages.dev/",
    github: "https://github.com/Mishomoon/Personal-portfolio",
    status: "Completed",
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
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="section-eyebrow">MY WORK</span>

          <h2>
            Selected Projects<span>.</span>
          </h2>

          <p>
            A collection of projects where I explore ideas,
            build applications and put my skills into practice.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
              role={project.demo ? "link" : undefined}
              tabIndex={project.demo ? 0 : undefined}
              onClick={() => {
                if (project.demo) {
                  window.open(project.demo, "_blank", "noopener,noreferrer");
                }
              }}
              onKeyDown={(event) => {
                if (
                  project.demo &&
                  (event.key === "Enter" || event.key === " ")
                ) {
                  event.preventDefault();
                  window.open(project.demo, "_blank", "noopener,noreferrer");
                }
              }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-content">
                <span className="project-category">{project.category}</span>

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-status">{project.status}</span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.demo && (
                    <span className="project-demo-link">
                      Live Demo
                      <ExternalLinkIcon />
                    </span>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      GitHub
                      <ExternalLinkIcon />
                    </a>
                  )}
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