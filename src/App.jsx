
import React from 'react';
import './App.css';

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Bootstrap',
  'MySQL'
];

const projects = [
  {
    number: '01',
    name: 'Funngro Website',
    category: 'React Development',
    description:
      'A responsive website developed using React with a modern and user-friendly interface.',
    tech: 'React • CSS • JavaScript',
    images: [
      '/projects/funngro-home.jpeg',
      '/projects/funngro-brands.jpeg',
      '/projects/funngro-teens.jpeg'
    ],
    live: 'https://earnest-gumption-d79f9c.netlify.app/',
    github:
      'https://github.com/premkumar-vivekanandhan/funngro-website'
  },
  {
    number: '02',
    name: 'Student Registration & Login System',
    category: 'JavaScript Development',
    description:
      'A student registration and login application with form validation and LocalStorage integration.',
    tech: 'HTML • CSS • JavaScript',
    images: [
      '/projects/student-registration/student-register.png',
      '/projects/student-registration/student-login.png',
      '/projects/student-registration/student-welcome.png'
    ],
    live: 'https://charming-empanada-b951d1.netlify.app/',
    github:
      'https://github.com/premkumar-vivekanandhan/Form-Validation-Using-Js'
  }
];

const certifications = [
  {
    number: '01',
    name: 'Creating Responsive Web Pages Using Bootstrap 4',
    organization: 'Infosys',
    category: 'Frontend Development',
    description:
      'Learning responsive web page development using Bootstrap 4 and its layout components.'
  },
  {
    number: '02',
    name: 'Web Development Using React',
    organization: 'GREEN CAD TECH',
    category: 'React Development',
    description:
      'Learning frontend web development and building user interfaces using React.'
  },
  {
    number: '03',
    name: 'MongoDB Basic for Students',
    organization: 'MongoDB',
    category: 'Database',
    description:
      'Learning the fundamentals of MongoDB and NoSQL database concepts.'
  }
];

function CertificationCard({ certification }) {
  const [showDetails, setShowDetails] = React.useState(false);

  return (
    <div className="certification-card">
      <span className="certification-number">
        {certification.number}
      </span>

      <div className="certification-icon">
        <span>✦</span>
      </div>

      <h3>{certification.name}</h3>

      <p className="certification-org">
        {certification.organization}
      </p>

      <span className="certification-category">
        {certification.category}
      </span>

      <button
        className="certificate-btn"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? 'Hide Details ↑' : 'View Details ↗'}
      </button>

      {showDetails && (
        <div className="certificate-details">
          <h4>Certificate Details</h4>
          <p>{certification.description}</p>
          <p>
            <strong>Issued by:</strong>{' '}
            {certification.organization}
          </p>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span>V.</span>Premkumar
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">

            <div className="welcome">
              ✦ Welcome to my portfolio
            </div>

            <h1>
              Hello, I'm <br />
              <span>Premkumar.</span>
            </h1>

            <h2>Frontend Developer</h2>

            <p>
              I create modern, responsive and beautiful
              digital experiences using React and JavaScript.
              Turning ideas into meaningful web experiences.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>

              <a
                href="/Premkumar_Frontend_Developer_Resume.pdf"
                download="Premkumar_Frontend_Developer_Resume.pdf"
                className="secondary-btn"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="socials">
              <a
                href="https://github.com/premkumar-vivekanandhan"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/premkumar-vivekanandhan-3460a0346/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>

          </div>

          <div className="hero-visual">
            <div className="profile-glow"></div>

            <div className="profile-frame">
              <img
                src="/Me.jpeg"
                alt="Premkumar - Frontend Developer"
                className="profile-image"
              />
            </div>

            <div className="floating-tag">
              ✦ Frontend Developer
            </div>
          </div>

          <div className="scroll-text">
            SCROLL TO EXPLORE ↓
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <span className="section-label">
            01 / ABOUT ME
          </span>

          <h2>
            Passionate about <span>building the web.</span>
          </h2>

          <p>
            I'm Premkumar, a passionate frontend developer
            from Salem, India. I enjoy building responsive
            websites and learning new technologies.
            My goal is to create useful and engaging
            digital experiences.
          </p>

          <div className="about-stats">
            <div>
              <h3>React</h3>
              <p>Frontend Development</p>
            </div>

            <div>
              <h3>Creative</h3>
              <p>Problem Solving</p>
            </div>

            <div>
              <h3>Always</h3>
              <p>Learning & Growing</p>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="education section" id="education">
          <span className="section-label">
            02 / MY EDUCATION
          </span>

          <h2>
            My Academic <span>Journey.</span>
          </h2>

          <p>
            My educational background and academic achievements.
          </p>

          <div className="education-card">
            <div className="education-year">
              2023 – 2026
            </div>

            <div className="education-details">
              <h3>Bachelor of Computer Science</h3>
              <h4>Paavendhar College of Arts and Science</h4>

              <p>Salem, Tamil Nadu</p>

              <span className="education-status">
                Graduated – 2026
              </span>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="certifications section" id="certifications">
          <span className="section-label">
            03 / MY CERTIFICATIONS
          </span>

          <h2>
            My Professional <span>Certifications.</span>
          </h2>

          <p>
            Courses and technical knowledge gained
            through continuous learning.
          </p>

          <div className="certification-grid">
            {certifications.map((certification) => (
              <CertificationCard
                key={certification.number}
                certification={certification}
              />
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section" id="skills">
          <span className="section-label">
            04 / MY SKILLS
          </span>

          <h2>
            My Technical <span>Expertise.</span>
          </h2>

          <p>
            Technologies and tools I use to create
            modern web experiences.
          </p>

          <div className="skill-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{skill}</h3>
                <p>Explore & Create ↗</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section" id="projects">
          <span className="section-label">
            05 / SELECTED WORK
          </span>

          <h2>
            My Creative <span>Work.</span>
          </h2>

          <p>
            A collection of projects that represent
            my learning and development journey.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
              >
                <div className="project-gallery">
                  {project.images.map((image, index) => (
                    <img
                      src={image}
                      alt={`${project.name} preview ${index + 1}`}
                      key={image}
                      className={
                        index === 0
                          ? 'project-main-image'
                          : 'project-small-image'
                      }
                    />
                  ))}
                </div>

                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech}
                </div>

                <div className="project-links">
                  {project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-github"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">
          <span className="section-label">
            06 / GET IN TOUCH
          </span>

          <h2>
            Let's Build Something <span>Great.</span>
          </h2>

          <p>
            Have an idea or opportunity?
            Let's connect and create something amazing together.
          </p>

          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=premkumar.vivekanandhan%40gmail.com"
  target="_blank"
  rel="noreferrer"
  className="primary-btn"
>
  Send Me An Email ↗
</a>
</section>

      </main>

      {/* FOOTER */}
      <footer>
        <a href="#home" className="logo">
          <span>V.</span>Premkumar
        </a>

        <p>
          Designed & Developed with passion © 2026
        </p>

        <a href="#home" className="back-top">
          Back to Top ↑
        </a>
      </footer>

    </div>
  );
}

export default App;
