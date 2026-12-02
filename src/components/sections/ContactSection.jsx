import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../data/portfolio";

export function ContactSection({ onActive }) {
  return (
    <motion.section id="contact" className="section content-section contact-section" onViewportEnter={onActive} viewport={{ amount: 0.35 }}>
      <div className="section-kicker">05 / CONTACT</div>
      <div className="contact-content"><span className="mono-label">HAVE A PROJECT OR ROLE IN MIND?</span><h2>Let’s build<br /><span>something useful.</span></h2><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20} /></a>
        <div className="social-row"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a></div>
      </div>
    </motion.section>
  );
}