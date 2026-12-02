import { motion } from "framer-motion";
import { useState } from "react";

export function Navigation({ section, setSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (index) => {
    setSection(index);
    setMenuOpen(false);
  };

  return (
    <div className="portfolio-navigation">
      <header className="topbar">
        <button className="brand-mark" onClick={() => navigate(0)} aria-label="Go to home">MB<span>.</span></button>
        <div className="topbar-meta"><span>FULL-STACK DEVELOPER</span><span>SCOTLAND, UK</span></div>
        <button className={`menu-toggle ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span /><span /></button>
      </header>
      {menuOpen && (
        <motion.nav className="nav-panel" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <button onClick={() => navigate(0)}>01 — Home</button>
          <button onClick={() => navigate(1)}>02 — Technology</button>
          <button onClick={() => navigate(2)}>03 — Projects</button>
        </motion.nav>
      )}
      <div className="section-rail">
        {["01", "02", "03"].map((item, index) => (
          <button key={item} className={section === index ? "active" : ""} onClick={() => navigate(index)}>{item}</button>
        ))}
      </div>
    </div>
  );
}
