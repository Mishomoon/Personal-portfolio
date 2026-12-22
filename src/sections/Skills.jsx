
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

        {/* SECTION INTRO */}

        <div className="skills-heading">
          <span className="skills-eyebrow">
            MY TOOLKIT
          </span>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            A combination of technical knowledge,
            practical experience and a problem-solving mindset.
          </p>
        </div>

        {/* TWO COLUMN LAYOUT */}

        <div className="skills-layout">

          {/* SOFT SKILLS */}

          <div className="soft-skills">

            <div className="skills-subheading">
              <h3>Soft Skills</h3>
              <span className="heading-line" />
            </div>

            <div className="soft-skills-grid">

              {softSkills.map((skill, index) => (
                <div className="soft-skill-card" key={skill}>

                  <div className="soft-skill-icon">
                    {["✳", "◎", "◈", "✧", "⌘",
                      "↗", "▱", "◇", "✦"][index]}
                  </div>

                  <span className="soft-skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="soft-skill-name">
                    {skill}
                  </span>

                </div>
              ))}

            </div>
          </div>

          {/* TECHNICAL SKILLS */}

          <div className="technical-skills">

            <div className="skills-subheading">
              <h3>Technical Skills</h3>
              <span className="heading-line" />
            </div>

            <div className="skills-orbit-area">

              {/* STATIC ORBIT RINGS */}

              {skillRings.map((ring) => (
                <div
                  key={ring.id}
                  className={`orbit-circle orbit-circle-${ring.id}`}
                />
              ))}

              {/* ANIMATED DOTS */}

              {skillRings.map((ring) => (
                <div
                  key={ring.id}
                  className={`orbit-dot-track orbit-dot-${ring.id}`}
                >
                  <span className="orbit-dot" />
                </div>
              ))}

              {/* SKILL LABELS */}

              {skillRings.map((ring) => (
                <div
                  key={ring.id}
                  className="orbit-label-group"
                >
                  {ring.skills.map((skill, index) => {
                    const angle =
                      (360 / ring.skills.length) * index - 90;

                    const radians = (angle * Math.PI) / 180;

                    const distance =
                      (ring.radius / 280) * 50;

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

              {/* CENTRE */}

              <div className="skills-center">
                <span className="skills-center-symbol">
                  &lt;/&gt;
                </span>

                <span className="skills-center-text">
                  Development
                </span>
              </div>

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
