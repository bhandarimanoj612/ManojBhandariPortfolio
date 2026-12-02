import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { MotionConfig } from "framer-motion";
import { PortfolioScene } from "./components/scene/PortfolioScene";
import { Navigation } from "./components/layout/Navigation";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { SkillsSection } from "./components/sections/SkillsSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactSection } from "./components/sections/ContactSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [sceneReady, setSceneReady] = useState(false);
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <div className="site-shell">
        <div className="scene-layer" aria-hidden="true">
          <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 9], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={() => setSceneReady(true)}>
            <PortfolioScene />
          </Canvas>
          <div className="scene-vignette" />
        </div>
        {!sceneReady && <div className="scene-loader"><span />Building the scene</div>}
        <Navigation activeSection={activeSection} onNavigate={setActiveSection} />
        <main>
          <HeroSection onActive={() => setActiveSection("home")} />
          <AboutSection onActive={() => setActiveSection("about")} />
          <ExperienceSection onActive={() => setActiveSection("experience")} />
          <SkillsSection onActive={() => setActiveSection("skills")} />
          <ProjectsSection onActive={() => setActiveSection("projects")} />
          <ContactSection onActive={() => setActiveSection("contact")} />
        </main>
        <footer className="site-footer"><span>© {new Date().getFullYear()} Manoj Bhandari</span><span>Designed & built with React + Three.js</span></footer>
      </div>
    </MotionConfig>
  );
}