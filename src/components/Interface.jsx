import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { experience, profile, projects, skills } from "../data/portfolio";

const ease = [0.22, 1, 0.36, 1];
function Eyebrow({ children }) { return <p className="eyebrow"><span />{children}</p>; }

function HomeSection({ setSection }) {
  const reduceMotion = useReducedMotion();
  return (
    <section className="screen hero-screen">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
        <motion.div className="availability-pill" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <span className="availability-dot" /> OPEN TO SOFTWARE OPPORTUNITIES
        </motion.div>
        <Eyebrow>PORTFOLIO / 2026</Eyebrow>
        <p className="hero-greeting">Hello, I'm</p>
        <h1>Manoj<br /><span>Bhandari.</span></h1>
        <h2>Full-Stack Developer <i>—</i> <b>JavaScript & Java</b></h2>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <motion.a className="button button-primary" href={profile.cv} target="_blank" rel="noreferrer" whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(102,227,210,.2)" }} whileTap={{ scale: 0.97 }}>View CV <span>↗</span></motion.a>
          <motion.button className="button button-ghost" onClick={() => setSection(2)} whileHover={{ y: -4, borderColor: "#66e3d2" }} whileTap={{ scale: 0.97 }}>Explore projects <span>↓</span></motion.button>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </motion.div>
      <motion.div className="hero-side-note" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.8 }}><span className="side-line" /><span>DESIGNING & BUILDING<br />DIGITAL EXPERIENCES</span></motion.div>
      <motion.div className="scroll-hint" animate={reduceMotion ? {} : { x: [0, 8, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}><span />SCROLL TO EXPLORE <b>↓</b></motion.div>
    </section>
  );
}

function SkillsSection() {
  const groups = [
    { title: "Languages", items: skills.filter((item) => ["Core language", "Language"].includes(item.group)).map((item) => item.name) },
    { title: "Frontend & Mobile", items: skills.filter((item) => ["Web", "Mobile", "Frontend"].includes(item.group)).map((item) => item.name) },
    { title: "Backend & Data", items: skills.filter((item) => ["Backend", "Database"].includes(item.group)).map((item) => item.name) },
    { title: "Tools & State", items: skills.filter((item) => ["Tools", "State"].includes(item.group)).map((item) => item.name) }
  ];
  return (
    <section className="screen skills-screen">
      <motion.div className="section-content" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.7, ease }}>
        <Eyebrow>02 / TECHNOLOGY</Eyebrow>
        <div className="section-heading"><div><h2>Tools I use<br /><span>to build things.</span></h2></div><p>From interactive interfaces to reliable backend services, I enjoy working across the product stack.</p></div>
        <div className="skill-groups">
          {groups.map((group, index) => <motion.div className="skill-group" key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ delay: index * 0.08, duration: 0.55, ease }}>
            <span className="group-index">0{index + 1}</span><div><h3>{group.title}</h3><div className="skill-pills">{group.items.map((item, itemIndex) => <motion.span key={item} initial={{ opacity: 0, scale: 0.86 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false }} transition={{ delay: index * 0.06 + itemIndex * 0.035 }} whileHover={{ y: -4, scale: 1.06, borderColor: "rgba(102,227,210,.8)", color: "#eafffb" }}>{item}</motion.span>)}</div></div>
          </motion.div>)}
        </div>
        <div className="education-line"><span>EDUCATION</span><p>{profile.education} <b>·</b> {profile.university}</p></div>
      </motion.div>
    </section>
  );
}

function ProjectsSection() {
  const [active, setActive] = useState(0);
  const [autoExplore, setAutoExplore] = useState(false);
  const project = projects[active];
  const changeProject = (direction) => setActive((current) => (current + direction + projects.length) % projects.length);

  useEffect(() => {
    if (!autoExplore) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % projects.length), 5200);
    return () => window.clearInterval(timer);
  }, [autoExplore]);

  return (
    <section className="screen projects-screen">
      <motion.div className="section-content project-content" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7, ease }}>
        <Eyebrow>03 / SELECTED WORK</Eyebrow>
        <div className="section-heading project-heading"><h2>Projects &<br /><span>experience.</span></h2>
          <div className="project-controls">
            <button className={autoExplore ? "autoplay-toggle is-playing" : "autoplay-toggle"} onClick={() => setAutoExplore((value) => !value)}><span>{autoExplore ? "Ⅱ" : "▶"}</span>{autoExplore ? "PAUSE TOUR" : "AUTO TOUR"}</button>
            <div className="project-switcher"><motion.button whileHover={{ scale: 1.12, borderColor: "#66e3d2" }} whileTap={{ scale: .9 }} onClick={() => changeProject(-1)} aria-label="Previous project">←</motion.button><span>0{active + 1} <i>/</i> 0{projects.length}</span><motion.button whileHover={{ scale: 1.12, borderColor: "#66e3d2" }} whileTap={{ scale: .9 }} onClick={() => changeProject(1)} aria-label="Next project">→</motion.button></div>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.article className="project-feature" key={project.name} initial={{ opacity: 0, y: 22, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.48, ease }}>
            <motion.div className="project-visual" whileHover={{ scale: 1.025, rotateY: -2, rotateX: 1 }} transition={{ duration: 0.35, ease }}>
              <img src={project.image} alt={`${project.name} product interface concept`} />
              <div className="project-image-shade" />
              <span className="image-corner-label">PROJECT PREVIEW <b>↗</b></span>
              <span className="image-index">{project.number} / {String(projects.length).padStart(2, "0")}</span>
            </motion.div>
            <div className="project-details">
              <div className="project-meta-row"><span className="project-type">{project.type}</span><span className="project-number">{project.number}</span></div>
              <h3>{project.name}</h3>
              <p className="project-summary">{project.summary}</p>
              <p className="project-description">{project.details}</p>
              <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-links"><motion.a className="project-link" href={project.link} target="_blank" rel="noreferrer" whileHover={{ x: 5 }}>{project.linkLabel} <b>↗</b></motion.a>{project.relatedLinks?.map((item) => <motion.a className="project-related-link" key={item.url} href={item.url} target="_blank" rel="noreferrer" whileHover={{ x: 4 }}>{item.label} ↗</motion.a>)}</div>
            </div>
          </motion.article>
        </AnimatePresence>
        <div className="project-navigation-row">
          <div className="project-dots">{projects.map((item, index) => <button key={item.name} className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={`Show ${item.name}`}><span /></button>)}</div>
          <span className="project-hint">CHOOSE A PROJECT TO EXPLORE</span>
        </div>
        <div className="experience-strip"><span>EXPERIENCE</span>{experience.map(item => <div key={item.company}><b>{item.company}</b><small>{item.role} · {item.period}</small></div>)}</div>
        <footer><span>© 2026 MANOJ BHANDARI</span><a href={`mailto:${profile.email}`}>LET'S BUILD SOMETHING ↗</a></footer>
      </motion.div>
    </section>
  );
}

export function Interface({ setSection }) {
  return (
    <div className="interface-shell">
      <div className="html-scroll-sections">
        <HomeSection setSection={setSection} />
        <SkillsSection />
        <ProjectsSection />
      </div>
    </div>
  );
}
