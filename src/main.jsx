
import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React.js',
  'Node.js',
  'Python',
  'Java',
  'Git',
  'GitHub',
  'REST APIs',
  'AI Model Integration',
  'UI/UX Design'
];

const projects = [
  {
    name: 'Stock Market Trading Platform',
    accent: 'blue',
    description:
      'A full-stack platform to view market holdings, place buy/sell orders, and manage an investment portfolio through an intuitive dashboard.',
    stack: ['React', 'JavaScript', 'Node.js', 'Bootstrap'],
    github: 'https://github.com/codestack-12/Stock-Trade',
    label: 'Full-stack web app',
    symbol: '↗'
  },
  {
    name: 'AI Healthcare Assistant',
    accent: 'red',
    description:
      'An AI-powered healthcare chatbot offering basic health information and interactive health-related support in an accessible experience.',
    stack: [
      'React (Vite)',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'MongoDB'
    ],
    github:
      'https://github.com/codestack-12/AI_Agent_For_Healthcare_Assistance',
    label: 'AI application',
    symbol: '✦'
  },
  {
    name: 'Trinetra-AI — Safety Guardian',
    accent: 'green',
    description:
      'A safety monitoring system connecting wearable hardware with a dashboard for SOS alerts, readings, and location.',
    stack: ['React', 'IoT', 'ESP32', 'AI'],
    github: 'https://github.com/codestack-12/Trinetra-AI',
    label: 'Major project',
    symbol: '⌖'
  }
];

function App() {
  return (
    <div className="site">

      {/* Navigation */}
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">⌘</span>
          <strong>Sujal Bhupal</strong>
        </a>

        <nav aria-label="Main navigation">
          {[
            'Home',
            'About',
            'Skills',
            'Projects',
            'Experience',
            'Education',
            'Achievements',
            'Contact'
          ].map(item => (
            <a
              key={item}
              href={'#' + item.toLowerCase()}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          className="button primary small"
          href="/resume.pdf"
          download
        >
          ↓ Resume
        </a>
      </header>

      <main>

        {/* Hero */}
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              Open to SDE / Full-Stack opportunities
            </p>

            <p className="hello">Hi, I'm</p>

            <h1>
              Sujal <span>Bhupal</span>
            </h1>

            <h2>
              Full-Stack Developer <b>·</b> AI Enthusiast
            </h2>

            <p className="intro">
              Building interactive web applications
              <br className="desktop" />
              and AI-powered solutions.
            </p>

            <div className="actions">
              <a className="button primary" href="#projects">
                View my projects ↗
              </a>

              <a className="button outline" href="#contact">
                ✉ Contact me
              </a>
            </div>

            <div className="socials">
              <a
                href="https://github.com/codestack-12"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                GH
              </a>

              <a
                href="https://www.linkedin.com/in/sujal-bhupal-639570351/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                in
              </a>

              <a
                href="mailto:sujalbhupal@gmail.com"
                aria-label="Email"
              >
                @
              </a>
            </div>
          </div>

          {/* Decorative hero illustration */}
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="art-card">
              <span className="art-code">&lt;/&gt;</span>
              <span>Build · Learn · Create</span>
            </div>

            <div className="bubble bubble-yellow" />
            <div className="bubble bubble-blue" />

            <div className="art-caption">
              Ideas into
              <br />
              <b>reality.</b>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="about-card wrap card" id="about">
          <div className="about-text">
            <p className="section-kicker">ABOUT ME</p>

            <h2>
              Passionate developer
              <br />
              &amp; problem solver
            </h2>

            <p>
              I'm a B.Tech student in Artificial Intelligence
              at G H Raisoni College of Engineering, Nagpur.
              I specialize in full-stack development and enjoy
              building useful, user-friendly software with AI.
            </p>

            <a className="text-link" href="#experience">
              More about my journey →
            </a>
          </div>

          <div className="about-facts">
            <div>
              <span className="fact-icon blue">🎓</span>
              <p>
                <strong>B.Tech — Artificial Intelligence</strong>
                <br />
                G H Raisoni College of Engineering, Nagpur
                <br />
                9.1 CGPA · Expected 2027
              </p>
            </div>

            <div>
              <span className="fact-icon yellow">🏆</span>
              <p>
                <strong>Academic achievement</strong>
                <br />
                Top 3 academic scorer in class
              </p>
            </div>

            <div>
              <span className="fact-icon green">&lt;/&gt;</span>
              <p>
                <strong>Career focus</strong>
                <br />
                SDE and Full-Stack Developer roles
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section wrap" id="skills">
          <div className="section-heading">
            <div>
              <p className="section-kicker">TECHNICAL SKILLS</p>
              <h2>Tools I work with</h2>
            </div>

            <span className="muted">
              Always learning, always building.
            </span>
          </div>

          <div className="skill-list">
            {skills.map((skill, i) => (
              <span
                className={'skill skill-' + (i % 4)}
                key={skill}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section wrap" id="projects">
          <div className="section-heading">
            <div>
              <p className="section-kicker">SELECTED WORK</p>
              <h2>Featured projects</h2>
              <p className="muted">
                A few things I've been building.
              </p>
            </div>
          </div>

          <div className="project-grid">
            {projects.map(project => (
              <article
                className="project card"
                key={project.name}
              >
                <div className={'project-visual ' + project.accent}>
                  <span className="visual-chip">
                    {project.label}
                  </span>

                  <div className="visual-window">
                    <div className="window-dots">
                      <i />
                      <i />
                      <i />
                    </div>

                    <div className="visual-lines">
                      <span />
                      <span />
                      <span />
                    </div>

                    <div className="visual-symbol">
                      {project.symbol}
                    </div>
                  </div>
                </div>

                <div className="project-content">
                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.stack.map(tag => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.github ? (
                    <a
                      className="project-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GH View on GitHub ↗
                    </a>
                  ) : (
                    <span className="project-link muted">
                      Repository/demo link to be added
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience and Education */}
        <section className="journey wrap" id="experience">

          <article className="card journey-card">
            <p className="section-kicker">EXPERIENCE</p>
            <h2>What I've done</h2>

            <div className="timeline-item">
              <span className="fact-icon blue">💼</span>

              <div>
                <h3>Codec Technology</h3>
                <p className="muted">AI Intern</p>

                <p>
                  Developed AI-powered applications using
                  Large Language Models (LLMs) and prompt
                  engineering techniques.
                </p>
              </div>
            </div>
          </article>

          <article
            className="card journey-card"
            id="education"
          >
            <p className="section-kicker">EDUCATION</p>
            <h2>My education</h2>

            <div className="timeline-item">
              <span className="fact-icon blue">🎓</span>

              <div>
                <h3>B.Tech — Artificial Intelligence</h3>
                <p>
                  G H Raisoni College of Engineering, Nagpur
                </p>
                <p className="muted">9.1 CGPA · 2027</p>
              </div>
            </div>

            <div className="education-sub">
              <strong>HSC</strong> · 65% · 2023
              <span />
              <strong>SSC</strong> · 87% · 2021
            </div>

            <p className="muted certificate">
              Web Development — APNA College
            </p>
          </article>

        </section>


{/* Achievements */}
<section className="section wrap" id="achievements">
  <div className="section-heading">
    <div>
      <p className="section-kicker">ACHIEVEMENTS & CERTIFICATIONS</p>
      <h2>Milestones I'm proud of</h2>
      <p className="muted">
        Recognizing my academic performance and continuous learning.
      </p>
    </div>
  </div>

  <div className="project-grid">

    {/* Academic Achievement */}
    <article className="card journey-card">
      <span className="fact-icon yellow">🏆</span>

      <h3>Top 3 Academic Scorer</h3>

      <p>
        Recognized among the top 3 academic scorers in my class,
        demonstrating consistency, discipline, and dedication
        to academic excellence.
      </p>
    </article>

    {/* Certification */}
    <article className="card journey-card">
      <span className="fact-icon blue">🎓</span>

      <h3>Web Development Certification</h3>

      <p>
        Completed Web Development training from APNA College,
        strengthening my foundation in web development.
      </p>

      <p className="muted">
        Certification: APNA College
      </p>
    </article>

  </div>
</section>


        {/* Contact */}
        <section className="contact wrap" id="contact">
          <div>
            <p className="section-kicker">LET'S CONNECT</p>
            <h2>Have a project in mind?</h2>

            <p>
              Feel free to reach out about opportunities,
              collaborations, or just to say hello.
            </p>
          </div>

          <a
            className="button primary"
            href="mailto:sujalbhupal@gmail.com"
          >
            Say hello ↗
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">⌘</span>
          <strong>Sujal Bhupal</strong>
        </a>

        <span>
          Full-Stack Developer · AI Enthusiast
        </span>

        <span>
          © {new Date().getFullYear()} Sujal Bhupal
        </span>
      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);
