import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { experience, profile, projects } from "../data/portfolio";

const ease = [0.22, 1, 0.36, 1];
function Eyebrow({ children }) { return <p className="eyebrow"><span />{children}</p>; }

function HomeSection({ setSection }) {
  return (
    <section className="screen hero-screen">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 38 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, ease }}>
        <Eyebrow>PORTFOLIO / 2026</Eyebrow>
        <p className="hero-greeting">Hello, I'm</p>
        <h1>Manoj<br /><span>Bhandari.</span></h1>
        <h2>Full-Stack Developer <i>—</i> <b>JavaScript & Java</b></h2>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={profile.cv} target="_blank" rel="noreferrer">View CV <span>↗</span></a>
          <button className="button button-ghost" onClick={() => setSection(2)}>Explore projects <span>↓</span></button>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`}>Email ↗</a>
        </div>
      </motion.div>
      <motion.div className="hero-side-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}><span className="side-line" /><span>DESIGNING & BUILDING<br />DIGITAL EXPERIENCES</span></motion.div>
      <div className="scroll-hint"><span />SCROLL TO EXPLORE</div>
    </section>
  );
}

function SkillsSection() {
  const groups = [
    { title: "Languages", items: ["JavaScript", "Java", "TypeScript"] },
    { title: "Frontend & Mobile", items: ["React", "React Native", "Expo", "Tailwind CSS"] },
    { title: "Backend & Data", items: ["Spring Boot", "REST APIs", "PostgreSQL", "JWT"] },
    { title: "Tools & State", items: ["Git", "GitHub", "Zustand", "React Query"] }
  ];
  return (
    <section className="screen skills-screen">
      <motion.div className="section-content" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.25 }} transition={{ duration: 0.7, ease }}>
        <Eyebrow>02 / TECHNOLOGY</Eyebrow>
        <div className="section-heading"><div><h2>Tools I use<br /><span>to build things.</span></h2></div><p>From interactive interfaces to reliable backend services, I enjoy working across the product stack.</p></div>
        <div className="skill-groups">
          {groups.map((group, index) => <motion.div className="skill-group" key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ delay: index * 0.08 }}><span className="group-index">0{index + 1}</span><div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></div></motion.div>)}
        </div>
        <div className="education-line"><span>EDUCATION</span><p>{profile.education} <b>·</b> {profile.university}</p></div>
      </motion.div>
    </section>
  );
}

function ProjectsSection() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  return (
    <section className="screen projects-screen">
      <motion.div className="section-content project-content" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.2 }} transition={{ duration: 0.7, ease }}>
        <Eyebrow>03 / SELECTED WORK</Eyebrow>
        <div className="section-heading project-heading"><h2>Projects &<br /><span>experience.</span></h2><div className="project-switcher"><button onClick={() => setActive((active + projects.length - 1) % projects.length)} aria-label="Previous project">←</button><span>0{active + 1} <i>/</i> 0{projects.length}</span><button onClick={() => setActive((active + 1) % projects.length)} aria-label="Next project">→</button></div></div>
        <motion.article className="project-feature" key={project.name} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease }}>
          <div className="project-number">{project.number}</div>
          <div className="project-details"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p className="project-summary">{project.summary}</p><p className="project-description">{project.details}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a></div>
        </motion.article>
        <div className="project-dots">{projects.map((item, index) => <button key={item.name} className={index === active ? "active" : ""} onClick={() => setActive(index)} aria-label={`Show ${item.name}`} />)}</div>
        <div className="experience-strip"><span>EXPERIENCE</span>{experience.map(item => <div key={item.company}><b>{item.company}</b><small>{item.role} · {item.period}</small></div>)}</div>
        <footer><span>© 2026 MANOJ BHANDARI</span><a href={`mailto:${profile.email}`}>LET'S BUILD SOMETHING ↗</a></footer>
      </motion.div>
    </section>
  );
}

export function Interface({ section, setSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(section);
  useEffect(() => setActiveSection(section), [section]);
  const navigate = (index) => { setActiveSection(index); setSection(index); setMenuOpen(false); };
  return (
    <div className="interface-shell">
      <header className="topbar">
        <a className="brand-mark" href="#home" onClick={(event) => { event.preventDefault(); navigate(0); }}>MB<span>.</span></a>
        <div className="topbar-meta"><span>FULL-STACK DEVELOPER</span><span>SCOTLAND, UK</span></div>
        <button className={`menu-toggle ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span /><span /></button>
      </header>
      {menuOpen && <motion.nav className="nav-panel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}><button onClick={() => navigate(0)}>01 — Home</button><button onClick={() => navigate(1)}>02 — Technology</button><button onClick={() => navigate(2)}>03 — Projects</button></motion.nav>}
      <div className="section-rail">{["01","02","03"].map((item,index)=><button key={item} className={activeSection===index?"active":""} onClick={()=>navigate(index)}>{item}</button>)}</div>
      <div className="html-scroll-sections"><HomeSection setSection={navigate} /><SkillsSection /><ProjectsSection /></div>
    </div>
  );
}
