import { motion } from "framer-motion";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/bhandarimanoj612",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/manoj-bhandari-532864276/",
  },
];

export function HeroSection() {
  return (
    <section id="home" className="portfolio-hero">
      <div className="portfolio-nav">
        <a className="portfolio-mark" href="#home" aria-label="Manoj Bhandari home">
          MB<span>.</span>
        </a>

        <nav className="portfolio-nav-links" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#interactive">3D Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="portfolio-nav-cta"
          href="mailto:bhandarimanoj612@gmail.com"
        >
          Let's talk <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="portfolio-hero-content">
        <motion.div
          className="portfolio-hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="portfolio-eyebrow">
            <span className="portfolio-status-dot" />
            FULL-STACK DEVELOPER
          </p>

          <h1>
            Building digital
            <br />
            products with <span>purpose.</span>
          </h1>

          <p className="portfolio-intro">
            I'm Manoj Bhandari — a developer focused on building useful web
            and mobile applications, from polished React interfaces to
            backend services and database-driven products.
          </p>

          <div className="portfolio-hero-actions">
            <a className="portfolio-button portfolio-button-primary" href="#work">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a
              className="portfolio-button portfolio-button-secondary"
              href="mailto:bhandarimanoj612@gmail.com"
            >
              Get in touch
            </a>
          </div>

          <div className="portfolio-socials" aria-label="Social profiles">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.aside
          className="portfolio-hero-card"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          aria-label="Developer focus"
        >
          <div className="portfolio-card-topline">
            <span>WHAT I BUILD</span>
            <span>01 — 03</span>
          </div>
          <div className="portfolio-card-orbit" aria-hidden="true">
            <div className="portfolio-orbit orbit-one" />
            <div className="portfolio-orbit orbit-two" />
            <div className="portfolio-orbit-core">MB</div>
            <span className="orbit-label orbit-label-one">WEB</span>
            <span className="orbit-label orbit-label-two">MOBILE</span>
            <span className="orbit-label orbit-label-three">BACKEND</span>
          </div>
          <div className="portfolio-card-footer">
            <div>
              <strong>Ideas into applications.</strong>
              <p>Design · Development · Delivery</p>
            </div>
            <span className="portfolio-card-arrow" aria-hidden="true">↗</span>
          </div>
        </motion.aside>
      </div>

      <div className="portfolio-hero-bottom">
        <span>BASED IN SCOTLAND, UK</span>
        <a href="#interactive">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
