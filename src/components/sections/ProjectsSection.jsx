import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../../data/portfolio";

export function ProjectsSection({ onActive }) {
  return (
    <motion.section id="projects" className="section content-section projects-section" onViewportEnter={onActive} viewport={{ amount: 0.25 }}>
      <div className="section-kicker">04 / SELECTED WORK</div>
      <div className="section-heading-row"><h2 className="section-heading">Things I’ve<br /><span>made.</span></h2><p className="section-aside">A selection of academic, personal and professional work across web and mobile products.</p></div>
      <div className="project-list">
        {projects.map((project, index) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ delay: index * 0.1 }}>
          <div className="project-number">{project.number}</div>
          <div className="project-main"><span className="mono-label">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><span className="project-impact">{project.impact}</span></div>
          <div className="project-links">{project.links.map(link => <a href={link.url} key={link.label} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={15} /></a>)}</div>
        </motion.article>)}
      </div>
    </motion.section>
  );
}