import { Scroll, useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { projects, skills } from "../data/portfolio";

const reveal = {
  hidden: { opacity: 0, y: 34, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } }
};

function Chapter({ index, label, children, className = "" }) {
  return (
    <section className={`paper-chapter ${className}`}>
      <motion.div
        className="paper-chapter-inner"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        <motion.div className="paper-kicker" variants={reveal}>
          <span>✳</span> {label}
        </motion.div>
        {children}
      </motion.div>
      <span className="paper-chapter-index">0{index}</span>
    </section>
  );
}

function ProjectCard({ project, index, cardRef, isActive }) {
  return (
    <motion.article
      ref={cardRef}
      className={`project-paper ${isActive ? "project-paper-active" : ""}`}
      animate={isActive ? { y: [0, -7, 0], boxShadow: ["4px 7px 0 rgba(0,0,0,.3)", "0 22px 48px rgba(0,0,0,.42)", "4px 7px 0 rgba(0,0,0,.3)"] } : { y: 0 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      variants={reveal}
      whileHover={{ y: -9, scale: 1.018, transition: { duration: 0.28 } }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="project-image-wrap">
        <motion.img
          src={project.image}
          alt={`${project.name} project preview`}
          loading="lazy"
          whileHover={{ scale: 1.045 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        />
        <span className="project-image-index">PROJECT / {String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="project-paper-top">
        <span>FIELD NOTES / 0{index + 1}</span>
        <span>{project.type}</span>
      </div>
      <div className="project-paper-body">
        <div className="project-stamp">
          {String(index + 1).padStart(2, "0")}
          <small>PROJECT</small>
        </div>
        <div>
          <h3>{project.name}</h3>
          <p className="project-lead">{project.summary}</p>
          <p className="project-detail">{project.details}</p>
          <div className="paper-tags">
            {project.stack.map(tag => <span key={tag}>{tag}</span>)}
          </div>
          <div className="paper-project-links">
            <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>
            {project.relatedLinks?.map(link => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>
            ))}
          </div>
        </div>
      </div>
      <div className="paper-tape" />
    </motion.article>
  );
}

export function PaperStory() {
  const scroll = useScroll();
  const progress = useRef(null);
  const projectGallery = useRef(null);
  const [activeProject, setActiveProject] = useState(0);

  const moveProject = (direction) => {
    const nextIndex = (activeProject + direction + projects.length) % projects.length;
    const gallery = projectGallery.current;
    if (!gallery) return;
    setActiveProject(nextIndex);
    gallery.scrollTo({
      left: nextIndex * gallery.clientWidth,
      behavior: "smooth"
    });
  };

  const syncActiveProject = () => {
    const gallery = projectGallery.current;
    if (!gallery) return;
    const nextIndex = Math.round(gallery.scrollLeft / gallery.clientWidth);
    setActiveProject(Math.max(0, Math.min(projects.length - 1, nextIndex)));
  };

  useFrame(() => {
    if (progress.current) {
      progress.current.style.transform = `scaleX(${Math.max(0.015, scroll.offset)})`;
    }
  });

  return (
    <Scroll html>
      <div className="paper-html-layer">
        <div className="paper-scroll-progress" ref={progress} />
        <div className="paper-story">
          <Chapter index={1} label="A SMALL INTRODUCTION" className="paper-hero">
            <motion.div variants={reveal}>
              <p className="paper-overline">FULL-STACK DEVELOPER <span>·</span> WEB &amp; MOBILE</p>
              <h1>Hi, I am<br/><em>Manoj</em><br/>Bhandari.</h1>
            </motion.div>
            <motion.p className="paper-intro" variants={reveal}>
              I build web and mobile applications, from clean, intuitive interfaces to the APIs and databases behind them. I enjoy solving practical problems and turning ideas into reliable products.
            </motion.p>
            <motion.div className="paper-hero-actions" variants={reveal}>
              <a href="#work">FOLLOW THE PATH <span>↓</span></a>
              <a href="mailto:bhandarimanoj612@gmail.com">SAY HELLO ↗</a>
            </motion.div>
            <motion.div className="paper-doodle" animate={{ rotate: [15, 35, 15], scale: [1, 1.08, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>✳</motion.div>
          </Chapter>

          <Chapter index={2} label="A LITTLE ABOUT ME" className="paper-about">
            <motion.div className="paper-note" variants={reveal} whileHover={{ rotate: 0, y: -5 }} transition={{ duration: 0.35 }}>
              <span className="note-pin">✳</span>
              <p className="paper-overline">THE PERSON BEHIND THE PIXELS</p>
              <h2>Curious by nature.<br/><em>Builder</em> by choice.</h2>
              <p>Based in Scotland, with a Master's in Information Technology with Web Development from the University of the West of Scotland. I enjoy working across the stack — shaping interfaces, building APIs and connecting the pieces into products people can use.</p>
              <div className="paper-signature">Manoj Bhandari</div>
            </motion.div>
            <div className="paper-side-label">A JOURNEY FROM NEPAL TO THE UK · ALWAYS LEARNING</div>
          </Chapter>

          <Chapter index={3} label="TOOLS IN MY BACKPACK" className="paper-skills">
            <motion.h2 variants={reveal}>Things I use<br/>to make <em>things.</em></motion.h2>
            <motion.div className="paper-skill-grid" variants={stagger}>
              {skills.map((skill, index) => (
                <motion.div
                  className={`skill-tile ${["JavaScript", "Java"].includes(skill.name) ? "skill-featured" : ""}`}
                  key={skill.name}
                  variants={reveal}
                  whileHover={{ y: -5, scale: 1.025 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <b>{skill.name}</b>
                    <p>{skill.group}</p>
                  </div>
                  <small>{skill.level}</small>
                </motion.div>
              ))}
            </motion.div>
          </Chapter>

          <Chapter index={4} label="SOME THINGS I'VE BUILT" className="paper-work">
            <motion.div className="paper-work-heading" variants={reveal}>
              <div>
                <p className="paper-overline">SELECTED WORK / 2023—2026</p>
                <h2>Little ideas.<br/><em>Real projects.</em></h2>
              </div>
              <p>Academic experiments, professional contributions and products built to solve real problems.</p>
            </motion.div>
            <div className="project-gallery-shell">
              <button className="project-gallery-arrow" type="button" onClick={() => moveProject(-1)} aria-label="Previous project">←</button>
              <motion.div
                className="paper-project-grid"
                variants={stagger}
                ref={projectGallery}
                onScroll={syncActiveProject}
              >
                {projects.map((project, index) => (
                  <ProjectCard
                    key={project.name}
                    project={project}
                    index={index}
                    isActive={activeProject === index}
                  />
                ))}
              </motion.div>
              <button className="project-gallery-arrow" type="button" onClick={() => moveProject(1)} aria-label="Next project">→</button>
              <div className="project-gallery-count">
                {String(activeProject + 1).padStart(2, "0")} <i>/</i> {String(projects.length).padStart(2, "0")}
              </div>
            </div>
          </Chapter>

          <Chapter index={5} label="THE NEXT CHAPTER" className="paper-contact-chapter">
            <motion.div variants={reveal}>
              <p className="paper-overline">THE PATH DOESN'T END HERE</p>
              <h2>Have a good<br/><em>idea?</em></h2>
            </motion.div>
            <motion.p className="paper-intro" variants={reveal}>
              I'm open to software development opportunities, collaborations and conversations about building useful things.
            </motion.p>
            <motion.a className="paper-big-link" href="mailto:bhandarimanoj612@gmail.com" variants={reveal} whileHover={{ x: 7 }}>
              LET'S MAKE SOMETHING ↗
            </motion.a>
            <motion.div className="paper-socials" variants={reveal}>
              <a href="https://github.com/bhandarimanoj612" target="_blank" rel="noreferrer">GITHUB ↗</a>
              <a href="https://linkedin.com/in/manoj-bhandari-532864276/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
              <a href="https://manojbhandari.vercel.app/" target="_blank" rel="noreferrer">CURRENT PORTFOLIO ↗</a>
            </motion.div>
            <small className="paper-copyright">MADE WITH CURIOSITY · MANOJ BHANDARI · 2026</small>
          </Chapter>
        </div>
      </div>
    </Scroll>
  );
}
