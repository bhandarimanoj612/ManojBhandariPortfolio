import { FeaturedProjects } from "./FeaturedProjects";

const skillGroups = [
  {
    title: "Frontend & Mobile",
    technologies: ["JavaScript", "TypeScript", "React", "React Native", "Expo", "Tailwind CSS", "Zustand", "React Query"],
  },
  {
    title: "Backend & Data",
    technologies: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "JWT", "C#", "ASP.NET Core", "SQL Server"],
  },
  {
    title: "Tools & Delivery",
    technologies: ["Git", "GitHub", "Vite", "Maven", "Vercel", "Render", "Neon", "Figma"],
  },
];

export function PortfolioDetails() {
  return (
    <>
      <FeaturedProjects />

      <section id="experience" className="portfolio-details-section">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-section-kicker">CAREER · EXPERIENCE</p>
            <h2>Building beyond personal projects.</h2>
          </div>
          <p className="portfolio-section-summary">
            Professional product development experience and a postgraduate
            background in web technologies.
          </p>
        </div>

        <div className="portfolio-timeline">
          <article className="portfolio-timeline-item">
            <span className="portfolio-timeline-date">SEP 2023 — MAY 2025</span>
            <div>
              <h3>Frontend Developer</h3>
              <p className="portfolio-timeline-company">Sitoula Tech Solution · Nepal</p>
              <p>
                Contributed to frontend development across web and mobile
                products, including restaurant management software used by
                businesses in Nepal.
              </p>
            </div>
          </article>
          <article className="portfolio-timeline-item">
            <span className="portfolio-timeline-date">JUN 2023 — AUG 2023</span>
            <div>
              <h3>Frontend Developer Intern</h3>
              <p className="portfolio-timeline-company">PL Multimedia · Nepal</p>
              <p>
                Gained practical experience building React interfaces and
                working within a frontend development workflow.
              </p>
            </div>
          </article>
          <article className="portfolio-timeline-item">
            <span className="portfolio-timeline-date">COMPLETED 2026</span>
            <div>
              <h3>MSc Information Technology with Web Development</h3>
              <p className="portfolio-timeline-company">University of the West of Scotland</p>
              <p>
                Developed a full-stack SaaS repair management platform as
                the master's project, using React, Spring Boot and PostgreSQL.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="skills" className="portfolio-skills-section">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-section-kicker">TECHNICAL TOOLKIT</p>
            <h2>Technologies I work with.</h2>
          </div>
          <p className="portfolio-section-summary">
            A practical toolkit across frontend, mobile, backend and delivery.
          </p>
        </div>

        <div className="portfolio-skill-grid">
          {skillGroups.map((group) => (
            <article className="portfolio-skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="portfolio-skill-tags">
                {group.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="portfolio-contact-section">
        <div>
          <p className="portfolio-section-kicker">HAVE A PROJECT IN MIND?</p>
          <h2>Let's build something useful.</h2>
          <p>
            I'm open to discussing software development opportunities,
            interesting products and collaborative projects.
          </p>
        </div>
        <div className="portfolio-contact-links">
          <a className="portfolio-button portfolio-button-primary" href="mailto:bhandarimanoj612@gmail.com">
            Email me <span aria-hidden="true">↗</span>
          </a>
          <a href="https://www.linkedin.com/in/manoj-bhandari-532864276/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/bhandarimanoj612" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <div className="portfolio-footer-bottom">
          <span>© {new Date().getFullYear()} Manoj Bhandari</span>
          <span>Designed & built with React</span>
        </div>
      </footer>
    </>
  );
}
