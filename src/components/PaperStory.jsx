import { useScroll } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { createRoot } from "react-dom/client";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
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
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } }
};

const textStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } }
};


function SafeScrollHtml({ children }) {
  const scroll = useScroll();
  const { width, height } = useThree((state) => state.size);
  const group = useRef(null);
  const [root, setRoot] = useState(null);

  useEffect(() => {
    const nextRoot = createRoot(scroll.fixed);
    setRoot(nextRoot);
    return () => {
      nextRoot.unmount();
    };
  }, [scroll.fixed]);

  useEffect(() => {
    if (!root) return;
    root.render(
      <div
        ref={group}
        className="paper-html-layer"
        style={{ position: "absolute", top: 0, left: 0, willChange: "transform" }}
      >
        {children}
      </div>
    );
  }, [root, children]);

  useFrame(() => {
    if (!group.current || scroll.delta <= scroll.eps) return;
    const x = scroll.horizontal ? -width * (scroll.pages - 1) * scroll.offset : 0;
    const y = scroll.horizontal ? 0 : height * (scroll.pages - 1) * -scroll.offset;
    group.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });

  return null;
}

function TypewriterHeading() {
  const fullText = "Hi, I am Manoj Bhandari.";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(fullText.slice(0, index));
      if (index >= fullText.length) window.clearInterval(timer);
    }, 95);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.h1 variants={reveal} aria-label={fullText}>
      {typedText.slice(0, 9)}
      <br />
      <em>{typedText.slice(9, 14)}</em>
      <br />
      {typedText.slice(16)}
      <span className="paper-type-caret" aria-hidden="true" />
    </motion.h1>
  );
}

const floatIn = {
  hidden: { opacity: 0, y: 18, scale: 0.985, filter: "blur(5px)" },
  visible: {
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] }
  }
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

function ProjectCard({ project, index, isActive }) {
  return (
    <motion.article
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
          <motion.div variants={textStagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
            <motion.h3 variants={floatIn}>{project.name}</motion.h3>
            <motion.p className="project-lead" variants={floatIn}>{project.summary}</motion.p>
            <motion.p className="project-detail" variants={floatIn}>{project.details}</motion.p>
            <motion.div className="paper-tags" variants={textStagger}>
              {project.stack.map((tag, tagIndex) => (
                <motion.span key={tag} variants={floatIn} whileHover={{ y: -3, scale: 1.06, rotate: tagIndex % 2 ? 1 : -1 }}>{tag}</motion.span>
              ))}
            </motion.div>
            <motion.div className="paper-project-links" variants={textStagger}>
              <motion.a variants={floatIn} whileHover={{ x: 4 }} href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} ↗</motion.a>
              {project.relatedLinks?.map(link => (
                <motion.a variants={floatIn} whileHover={{ x: 4 }} key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</motion.a>
              ))}
            </motion.div>
          </motion.div>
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
    <SafeScrollHtml>
      <div className="paper-html-layer">
        <div className="paper-scroll-progress" ref={progress} />
        <div className="paper-story">
          <Chapter index={1} label="A SMALL INTRODUCTION" className="paper-hero">
            <motion.div variants={textStagger}>
              <motion.p className="paper-overline" variants={floatIn}>FULL-STACK DEVELOPER <span>·</span> WEB &amp; MOBILE</motion.p>
              <TypewriterHeading />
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
                  whileHover={{ y: -8, scale: 1.035, rotate: index % 2 ? 0.7 : -0.7, boxShadow: "0 16px 32px rgba(0,0,0,.28)" }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                  <motion.div variants={textStagger}>
                    <motion.b variants={floatIn}>{skill.name}</motion.b>
                    <motion.p variants={floatIn}>{skill.group}</motion.p>
                  </motion.div>
                  <motion.small variants={floatIn}>{skill.level}</motion.small>
                </motion.div>
              ))}
            </motion.div>
          </Chapter>

          <Chapter index={4} label="SOME THINGS I'VE BUILT" className="paper-work">
            <motion.div className="paper-work-heading" variants={reveal}>
              <motion.div variants={textStagger}>
                <motion.p className="paper-overline" variants={floatIn}>SELECTED WORK / 2023—2026</motion.p>
                <motion.h2 variants={reveal}>Little ideas.<br/><em>Real projects.</em></motion.h2>
              </motion.div>
              <motion.p variants={floatIn}>Academic experiments, professional contributions and products built to solve real problems.</motion.p>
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
              <motion.p className="paper-overline" variants={floatIn}>THE PATH DOESN'T END HERE</motion.p>
              <motion.h2 variants={reveal}>Have a good<br/><em>idea?</em></motion.h2>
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
    </SafeScrollHtml>
  );
}
