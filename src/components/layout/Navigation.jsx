import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = ["home", "about", "experience", "skills", "projects", "contact"];

export function Navigation({ activeSection, onNavigate }) {
  const [open, setOpen] = useState(false);
  const navigate = (id) => {
    onNavigate(id);
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header className="topbar">
      <a className="brand-mark" href="#home" onClick={() => navigate("home")} aria-label="Manoj Bhandari home">MB<span>.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {items.map((item) => <button key={item} className={activeSection === item ? "nav-link active" : "nav-link"} onClick={() => navigate(item)}>{item}</button>)}
      </nav>
      <a className="nav-cta" href="mailto:bhandarimanoj612@gmail.com">Let’s talk <ArrowUpRight size={15} /></a>
      <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          {items.map((item) => <button key={item} onClick={() => navigate(item)}>{item}</button>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}