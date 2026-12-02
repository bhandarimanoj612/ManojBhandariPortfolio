import { motion } from "framer-motion";
import { profile } from "../../data/portfolio";

export function AboutSection({ onActive }) {
  return (
    <motion.section id="about" className="section content-section" onViewportEnter={onActive} viewport={{ amount: 0.35 }}>
      <div className="section-kicker">01 / ABOUT</div>
      <div className="section-grid">
        <div><h2 className="section-heading">Curiosity meets<br /><span>craft.</span></h2></div>
        <div className="about-body">
          <p className="lead-copy">I’m Manoj — a full-stack developer interested in building useful products with considered design and dependable engineering.</p>
          <p>My work spans frontend interfaces, mobile applications and backend services. I enjoy taking a product from its first user flow through to the API and data model behind it.</p>
          <div className="education-card"><span className="mono-label">EDUCATION</span><strong>{profile.education}</strong><span>{profile.university}</span></div>
        </div>
      </div>
    </motion.section>
  );
}