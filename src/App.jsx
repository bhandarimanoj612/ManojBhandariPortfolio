import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { PaperWorld } from "./components/PaperWorld";
import { PaperStory } from "./components/PaperStory";
import "./index.css";


function PaperCursor() {
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 85, damping: 28, mass: 0.9 });
  const y = useSpring(pointerY, { stiffness: 85, damping: 28, mass: 0.9 });

  useEffect(() => {
    const move = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setIsInteractive(Boolean(event.target?.closest?.("a, button, input, textarea, select, [role='button'], .project-paper, .skill-tile, .paper-note, .paper-doodle")));
    };
    const down = () => setIsPressed(true);
    const up = () => setIsPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [pointerX, pointerY]);

  return (
    <motion.div className={`paper-cursor${isInteractive ? " is-interactive" : ""}${isPressed ? " is-pressed" : ""}`} style={{ x, y }} aria-hidden="true">
      <span className="paper-cursor-orbit" />
      <span className="paper-cursor-star">✳</span>
      <span className="paper-cursor-core" />
    </motion.div>
  );
}

export default function App() {
  return <main className="paper-app">
    <PaperCursor/>
    <motion.header
      className="paper-nav"
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.a className="paper-logo" href="#home" whileHover={{ scale: 1.08, rotate: -3 }} whileTap={{ scale: 0.95 }}>
        MB<span>✳</span>
      </motion.a>
      <div className="paper-nav-meta"><span>INDEPENDENT DEVELOPER</span><i/><span>SCOTLAND · UK</span></div>
      <motion.a
        className="paper-contact"
        href="mailto:bhandarimanoj612@gmail.com"
        whileHover={{ y: -3, borderColor: "rgba(231,226,213,.8)" }}
        whileTap={{ scale: 0.96 }}
      >
        LET'S TALK <span>↗</span>
      </motion.a>
    </motion.header>
    <div className="paper-scene"><Canvas shadows dpr={[1,1.6]} camera={{position:[0,4.6,13],fov:38}} gl={{antialias:true,alpha:false}}>
      <color attach="background" args={["#171c1a"]}/><ambientLight intensity={1.5}/><directionalLight castShadow position={[-5,9,7]} intensity={2.2} shadow-mapSize={[2048,2048]}/>
      <Suspense fallback={null}><ScrollControls pages={7} damping={0.18}><PaperWorld/><PaperStory/></ScrollControls></Suspense>
    </Canvas></div>
    <motion.div className="paper-fixed-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
      A LITTLE WORLD OF<br/>THINGS I'VE BUILT <span>↓</span>
    </motion.div>
    <motion.div className="paper-progress" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.7 }}>
      <span>SCROLL TO EXPLORE</span><i/>
    </motion.div>
  </main>;
}
