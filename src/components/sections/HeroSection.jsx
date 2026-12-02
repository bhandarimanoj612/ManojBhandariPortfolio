import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "../../data/portfolio";

export function HeroSection({ onActive }) {
  return (
    <motion.section id="home" className="section hero-section" onViewportEnter={onActive} viewport={{ amount: 0.45 }}>
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><span className="status-dot" /> AVAILABLE FOR SOFTWARE OPPORTUNITIES <span className="eyebrow-line" /></motion.div>
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>Building digital<br /><span>experiences</span><br />that move ideas.</motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>{profile.intro}</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }}>
          <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button-quiet" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
        </motion.div>
        <div className="hero-meta"><span>BASED IN {profile.location.toUpperCase()}</span><span>JAVA · JAVASCRIPT · REACT</span></div>
      </div>
      <div className="hero-side-note"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></div>
      <div className="hero-index">01 <i /> 06</div>
    </motion.section>
  );
}