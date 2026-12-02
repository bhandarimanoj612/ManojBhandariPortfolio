import { motion } from "framer-motion";
import { skills } from "../../data/portfolio";

const groups = ["Core language", "Frontend", "Backend", "Mobile", "Language", "Database", "UI", "State management", "Tooling", "3D web"];

export function SkillsSection({ onActive }) {
  return (
    <motion.section id="skills" className="section content-section skills-section" onViewportEnter={onActive} viewport={{ amount: 0.3 }}>
      <div className="section-kicker">03 / TOOLKIT</div>
      <div className="section-heading-row"><h2 className="section-heading">Tools for<br /><span>the build.</span></h2><p className="section-aside">My current stack, centred around JavaScript and Java across web, mobile and backend development.</p></div>
      <div className="skills-grid">
        {groups.map((group, index) => {
          const entries = skills.filter(skill => skill.group === group);
          return entries.length ? <motion.div className="skill-card" key={group} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.035 }}>
            <span className="mono-label">{group.toUpperCase()}</span><strong>{entries.map(entry => entry.name).join(" · ")}</strong><span className="skill-level">{entries.map(entry => entry.level).join(" / ")}</span>
          </motion.div> : null;
        })}
      </div>
    </motion.section>
  );
}