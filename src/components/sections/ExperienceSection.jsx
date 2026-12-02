import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experience } from "../../data/portfolio";

export function ExperienceSection({ onActive }) {
  return (
    <motion.section id="experience" className="section content-section" onViewportEnter={onActive} viewport={{ amount: 0.3 }}>
      <div className="section-kicker">02 / EXPERIENCE</div>
      <div className="section-heading-row"><h2 className="section-heading">Where I’ve<br /><span>contributed.</span></h2><p className="section-aside">Building products with teams, learning through delivery, and turning requirements into usable interfaces.</p></div>
      <div className="timeline">
        {experience.map((item, i) => <motion.article className="timeline-item" key={item.company} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.12 }}>
          <div className="timeline-period">{item.period}</div><div className="timeline-marker" /><div className="timeline-content"><div className="timeline-title"><h3>{item.role}</h3><span>{item.company}</span></div><p>{item.detail}</p><div className="tag-row">{item.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="timeline-arrow" size={18} />
        </motion.article>)}
      </div>
    </motion.section>
  );
}