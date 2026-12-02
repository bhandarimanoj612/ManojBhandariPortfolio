import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Scroll, ScrollControls } from "@react-three/drei";
import { MotionConfig } from "framer-motion";
import { Experience } from "./components/Experience";
import { Interface } from "./components/Interface";
import { Navigation } from "./components/Navigation";
import { ScrollManager } from "./components/ScrollManager";
import "./index.css";

export default function App() {
  const [section, setSection] = useState(0);
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <main className="portfolio-app">
        <Canvas shadows dpr={[1, 1.6]} camera={{ position: [1, 2.3, 9], fov: 42 }} gl={{ antialias: true, alpha: false }}>
          <ScrollControls pages={3} damping={0.22}>
            <ScrollManager section={section} onSectionChange={setSection} />
            <Scroll><Suspense fallback={null}><Experience section={section} /></Suspense></Scroll>
            <Scroll html><Interface setSection={setSection} /></Scroll>
          </ScrollControls>
        </Canvas>
        <Navigation section={section} setSection={setSection} />
      </main>
    </MotionConfig>
  );
}
