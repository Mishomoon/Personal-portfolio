
import "./Skills.css";

const softSkills = [
  "Communication",
  "Teamwork",
  "Motivation",
  "Creativity",
  "Problem-solving",
  "Adaptability",
  "Organization",
  "Responsibility",
  "Self-motivation",
];

const softSkillIcons = [
  // Communication
  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />,
  // Teamwork
  <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18 14a5 5 0 0 1 3 5v1" /></>,
  // Motivation
  <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1 1-2.5Z" /></>,
  // Creativity
  <><path d="M9 18h6M10 22h4" /><path d="M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.4-1.3 2.5h-4.4c-.1-1.1-.5-1.9-1.3-2.5Z" /></>,
  // Problem-solving
  <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8.5 11h5M11 8.5v5" /></>,
  // Adaptability
  <><path d="M20 7h-7a4 4 0 0 0-4 4v2" /><path d="m16 3 4 4-4 4" /><path d="M4 17h7a4 4 0 0 0 4-4v-2" /><path d="m8 21-4-4 4-4" /></>,
  // Organization
  <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 9h8M8 13h8M8 17h5" /></>,
  // Responsibility
  <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  // Self-motivation
  <><path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1" /><path d="M8 16a5 5 0 1 1 8 0c-.7.6-1 1.2-1 2h-6c0-.8-.3-1.4-1-2Z" /><path d="M9 21h6" /></>,
];

const skillRings = [
  {
    id: "outer",
    radius: 250,
    skills: [
      "Web Development",
      "Cloud Services",
      "Azure Deployment",
      "Neon",
      "Kubernetes",
      "IoT",
      "Data Analysis",
      "Software Testing",
      "Data Storage",
      "Object-oriented Programming",
    ],
  },
  {
    id: "middle",
    radius: 170,
    skills: [
      "Git",
      "GitHub",
      "Figma",
      "VS Code",
      "Linux",
      "YAML",
      "MySQL",
      "PostgreSQL",
      "Database Design",
      "API Integration",
    ],
  },
  {
    id: "inner",
    radius: 90,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Python",
      "Node.js",
      "Express.js",
      "SQL",
      "REST APIs",
      "JSON",
    ],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills-heading">
          <span className="skills-eyebrow">MY TOOLKIT</span>
          <h2>
            Skills & <span>Technologies.</span>
          </h2>
          <p>
            A combination of technical knowledge, practical experience
            and a problem-solving mindset.
          </p>
        </div>

        <div className="skills-layout">
          <div className="soft-skills">
            <div className="skills-subheading">
              <h3>Soft Skills</h3>
              <span className="heading-line" />
            </div>

            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <div className="soft-skill-card" key={skill}>
                  <div className="soft-skill-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {softSkillIcons[index]}
                    </svg>
                  </div>

                  <span className="soft-skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="soft-skill-name">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="technical-skills">
            <div className="skills-subheading">
              <h3>Technical Skills</h3>
              <span className="heading-line" />
            </div>

            {/* Desktop orbit */}
            <div className="skills-orbit-area">
              {skillRings.map((ring) => (
                <div
                  key={ring.id}
                  className={`orbit-circle orbit-circle-${ring.id}`}
                />
              ))}

              {skillRings.map((ring) => (
                <div
                  key={ring.id}
                  className={`orbit-dot-track orbit-dot-${ring.id}`}
                >
                  <span className="orbit-dot" />
                </div>
              ))}

              {skillRings.map((ring) => (
                <div key={ring.id} className="orbit-label-group">
                  {ring.skills.map((skill, index) => {
                    const angle =
                      (360 / ring.skills.length) * index - 90;
                    const radians = (angle * Math.PI) / 180;
                    const distance = (ring.radius / 280) * 50;

                    const left =
                      50 + Math.cos(radians) * distance;
                    const top =
                      50 + Math.sin(radians) * distance;

                    return (
                      <span
                        key={skill}
                        className={`orbit-label orbit-label-${ring.id}`}
                        style={{
                          left: `${left}%`,
                          top: `${top}%`,
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              ))}

              <div className="skills-center">
                <span className="skills-center-symbol">&lt;/&gt;</span>
                <span className="skills-center-text">Development</span>
              </div>
            </div>

            {/* Mobile skill list */}
            <div className="technical-skills-mobile">
              {skillRings.map((ring) => (
                <div className="mobile-skill-group" key={ring.id}>
                  <h4>
                    {ring.id === "inner"
                      ? "Development"
                      : ring.id === "middle"
                      ? "Tools & Databases"
                      : "IT & Other Technologies"}
                  </h4>

                  <div className="mobile-skill-tags">
                    {ring.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="orbit-caption">
              Always exploring, learning and building something new.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
