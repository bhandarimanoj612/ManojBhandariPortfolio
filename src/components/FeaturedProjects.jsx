const featuredProjects = [
  {
    number: "01",
    name: "Sajilo Tayaar",
    category: "FULL-STACK SAAS · MSc PROJECT",
    description:
      "A multi-tenant repair service management platform connecting electronics repair shops, customers and technicians. It supports repair requests, appointments, estimates, repair tracking, invoicing and stock workflows.",
    stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "JWT"],
    status: "DEPLOYED",
    accent: "project-accent-purple",
  },
  {
    number: "02",
    name: "Gym Udaan",
    category: "MOBILE APPLICATION · CONTRIBUTION",
    description:
      "A mobile application for a gym management platform serving multiple gyms. Focused on a maintainable React Native architecture, app navigation, state management, data fetching and a consistent themed experience.",
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "React Query"],
    status: "IN DEVELOPMENT",
    website: "https://udaantechsolution.com/",
    accent: "project-accent-blue",
  },
  {
    number: "03",
    name: "Sitoula Restaurant Management",
    category: "PROFESSIONAL EXPERIENCE",
    description:
      "Contributed to the frontend development of restaurant management software used by restaurants in Nepal, building practical interfaces for day-to-day business workflows.",
    stack: ["React", "React Native", "TypeScript", "Tailwind CSS"],
    status: "PRODUCTION USE",
    accent: "project-accent-orange",
  },
];

function ProjectCard({ project }) {
  return (
    <article className={`featured-project-card ${project.accent}`}>
      <div className="featured-project-top">
        <span className="featured-project-number">{project.number}</span>
        <span className="featured-project-status">{project.status}</span>
      </div>

      <div className="featured-project-main">
        <p className="featured-project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="featured-project-description">{project.description}</p>
      </div>

      <div className="featured-project-bottom">
        <div className="featured-project-tags">
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        {project.website && (
          <a
            className="featured-project-link"
            href={project.website}
            target="_blank"
            rel="noreferrer"
          >
            Company website <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <section id="work" className="portfolio-work-section">
      <div className="portfolio-section-heading">
        <div>
          <p className="portfolio-section-kicker">SELECTED WORK · 2024—2026</p>
          <h2>Projects built to solve real problems.</h2>
        </div>
        <p className="portfolio-section-summary">
          A selection of product, mobile and professional development work.
        </p>
      </div>

      <div className="featured-project-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}
