
import "./Experience.css";

const experience = [
  {
    role: "Community Manager",
    company: "Startup Refugees",
    url: "https://startuprefugees.com/",
    period: "Nov 2023 – Present",
    description:
      "Supported employment activities, workshops and community events. Assisted with CV preparation, communication and translation.",
  },
  {
    role: "Event Assistant",
    company: "University of Oulu · Prinse Seminar",
    url: "https://oulu.com/oia/ajankohtaista/prinse24-printocent-industry-seminar/",
    period: "Jun – Jul 2024",
    description:
      "Assisted with event coordination, guest guidance, registration and practical arrangements.",
  },
  {
    role: "Business & Marketing Intern",
    company: "Palasia Design",
    url: "https://palasia.design/fi/kauppa/",
    period: "Jan – Mar 2025",
    description:
      "Participated in marketing activities, campaign planning and service design.",
  },
  {
    role: "Sales & Marketing Assistant",
    company: "Areum Beauty",
    url: "https://areum.fi/",
    period: "Nov 2024 – Jan 2025",
    description:
      "Supported product displays, inventory, marketing, sales and customer service.",
  },
  {
    role: "Retail Assistant Intern",
    company: "K-Citymarket",
    url: "https://www.k-ruoka.fi/kauppa/k-citymarket-oulu-raksila",
    period: "Jul – Sep 2023",
    description:
      "Assisted customers, organised shelves, checked product prices and supported inventory tasks.",
  },
];

const education = [
  {
    qualification: "Bachelor of Engineering",
    subject: "Information Technology",
    school: "Oulu University of Applied Sciences (OAMK)",
    url: "https://oamk.fi/en/education/beng-information-technology/",
    period: "2025 – 2028",
  },
  {
    qualification: "Vocational Qualification",
    subject: "Business (Merkonomi)",
    school: "Oulu Vocational College (OSAO)",
    url: "https://www.osao.fi/opinnot/merkonomi-englanninkielinen-koulutus/",
    period: "2023 – 2025",
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <div className="experience-heading">
          <span className="section-eyebrow">MY BACKGROUND</span>
          <h2>
            Experience & Education<span>.</span>
          </h2>
          <p>
            My professional journey, learning experiences and education.
          </p>
        </div>

        <div className="experience-layout">
          <div className="experience-column">
            <h3 className="experience-column-title">Work Experience</h3>

            <div className="experience-list">
              {experience.map((item, index) => (
                <article className="experience-item" key={item.role}>
                  <span className="experience-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="experience-details">
                    <div className="experience-item-heading">
                      <h4>{item.role}</h4>
                      <span className="experience-period">
                        {item.period}
                      </span>
                    </div>

                    <a
                      className="experience-company experience-link"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.company}
                      <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>

                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="education-column">
            <h3 className="experience-column-title">Education</h3>

            <div className="education-list">
              {education.map((item) => (
                <article className="education-item" key={item.school}>
                  <span className="education-period">{item.period}</span>

                  <h4>{item.qualification}</h4>

                  <span className="education-subject">
                    {item.subject}
                  </span>

                  <a
                    className="education-link"
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.school}
                    <svg className="external-link-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M5 11L11 5M6 5H11V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
