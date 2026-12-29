import "./About.css";
function About() {
  return (
    <section className="about" id="about">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">A LITTLE ABOUT ME</span>
          <h2>Getting to know <span>me.</span></h2>
          <p>
            A little about my background, interests and
            what motivates me as a developer.
          </p>
        </div>

        <div className="about-content">

          <div className="about-intro">
            <h3>Learning, developing and building with technology.</h3>

            <p>
              I'm an Information Technology student at Oulu University of Applied Sciences.
               My studies focus on web development and software technologies.
                I work on academic and personal projects to develop my programming skills
                 and practical experience.
            </p>

            <p>
              I enjoy learning new technologies, solving problems
              and turning ideas into practical projects.
              I'm continuously developing my skills through
              university studies and personal projects.
            </p>
          </div>

          <div className="about-cards">

            <article className="about-card">
              <span>01</span>
              <h3>My Background</h3>
              <p>
                IT student at OAMK, building a foundation
                in software development and technology.
              </p>
            </article>

            <article className="about-card">
              <span>02</span>
              <h3>What I Enjoy</h3>
              <p>
                Creating websites, exploring new technologies
                and working on meaningful projects.
              </p>
            </article>

            <article className="about-card">
              <span>03</span>
              <h3>My Approach</h3>
              <p>
                Curious, adaptable and always willing
                to learn something new.
              </p>
            </article>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
