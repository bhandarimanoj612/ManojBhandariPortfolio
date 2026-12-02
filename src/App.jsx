import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PaperWorld } from "./components/PaperWorld";
import { PaperStory } from "./components/PaperStory";


function PaperCursor() {
  const [isInteractive, setIsInteractive] = useState(false);
  const [cursorTone, setCursorTone] = useState("default");
  const [isPressed, setIsPressed] = useState(false);
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  // A softer spring makes the cursor follow the pointer about 20% more slowly.
  const x = useSpring(pointerX, { stiffness: 68, damping: 34, mass: 0.9 });
  const y = useSpring(pointerY, { stiffness: 68, damping: 34, mass: 0.9 });

  useEffect(() => {
    const move = (event) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      const target = event.target?.closest?.("a, button, input, textarea, select, [role='button'], .project-paper, .skill-tile, .paper-note, .paper-doodle, .project-gallery-arrow");
      setIsInteractive(Boolean(target));
      setCursorTone(target?.closest?.(".skill-tile") ? "skill" : target?.closest?.(".project-paper") ? "project" : target?.closest?.(".paper-doodle") ? "playful" : target ? "action" : "default");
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
    <motion.div className={`paper-cursor tone-${cursorTone}${isInteractive ? " is-interactive" : ""}${isPressed ? " is-pressed" : ""}`} style={{ x, y }} aria-hidden="true">
      <span className="paper-cursor-orbit" />
      <span className="paper-cursor-star">✳</span>
      <span className="paper-cursor-core" />
    </motion.div>
  );
}


function PortfolioLoader() {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let value = 0;
    const timer = window.setInterval(() => {
      value = Math.min(100, value + 4);
      setProgress(value);
      if (value >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setFinished(true), 180);
      }
    }, 72);
    return () => window.clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="portfolio-loader"
      initial={{ opacity: 1 }}
      animate={{ opacity: finished ? 0 : 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (finished) setVisible(false);
      }}
      aria-label="Loading Manoj Bhandari portfolio"
      role="status"
      aria-live="polite"
    >
      <div className="portfolio-loader-inner">
        <span className="portfolio-loader-kicker">INDEPENDENT DEVELOPER <i /> PORTFOLIO</span>
        <div className="portfolio-loader-name" aria-label="Manoj Bhandari">
          <svg viewBox="0 0 760 112" role="img" aria-hidden="true">
            <text x="50%" y="79" textAnchor="middle">MANOJ BHANDARI</text>
          </svg>
        </div>
        <div className="portfolio-loader-bottom">
          <span>BUILDING A LITTLE WORLD</span>
          <span className="portfolio-loader-percent">{progress}%</span>
        </div>
        <div className="portfolio-loader-track"><span style={{ width: `${Math.max(4, progress)}%` }} /></div>
        <span className="portfolio-loader-location">SCOTLAND · UNITED KINGDOM</span>
      </div>
      <span className="portfolio-loader-mark">MB<span>✳</span></span>
    </motion.div>
  );
}


function AmbientSound() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const playingRef = useRef(false);

  const fadeTo = (target, onComplete) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    const step = 0.035;
    fadeTimerRef.current = window.setInterval(() => {
      const next = audio.volume + (target > audio.volume ? step : -step);
      const reached = target > audio.volume ? next >= target : next <= target;
      audio.volume = reached ? target : Math.max(0, Math.min(1, next));
      if (reached) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        onComplete?.();
      }
    }, 45);
  };

  const startTrack = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.loop = true;
      audio.volume = 0;
      await audio.play();
      playingRef.current = true;
      setIsPlaying(true);
      fadeTo(0.28);
    } catch {
      // Browsers can block autoplay until the visitor interacts with the page.
      playingRef.current = false;
      setIsPlaying(false);
    }
  };

  const stopTrack = () => {
    const audio = audioRef.current;
    playingRef.current = false;
    setIsPlaying(false);
    fadeTo(0, () => audio?.pause());
  };

  const toggle = () => {
    if (playingRef.current) {
      stopTrack();
    } else {
      startTrack();
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    const unlockAudio = (event) => {
      if (event.target?.closest?.(".paper-sound-toggle")) return;
      if (!playingRef.current) startTrack();
    };

    // Attempt autoplay; if the browser blocks it, the first page interaction starts it.
    startTrack();
    window.addEventListener("pointerdown", unlockAudio);
    window.addEventListener("keydown", unlockAudio);

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
      audio?.pause();
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/audio/jungle.mp3" preload="auto" autoPlay loop playsInline />
      <button
        className={`paper-sound-toggle${isPlaying ? " is-on" : ""}`}
        type="button"
        onClick={toggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Turn safari music off" : "Turn safari music on"}
        title={isPlaying ? "Turn safari music off" : "Turn safari music on"}
      >
        <span className="paper-sound-bars" aria-hidden="true"><i/><i/><i/><i/></span>
        <span>{isPlaying ? "SAFARI SOUND ON" : "SOUND OFF"}</span>
      </button>
    </>
  );
}

export default function App() {
  return <main className="paper-app">
    <PortfolioLoader/>\n    <PaperCursor/>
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
      <div className="paper-nav-actions"><AmbientSound/>
      <motion.a
        className="paper-contact"
        href="mailto:bhandarimanoj612@gmail.com"
        whileHover={{ y: -3, borderColor: "rgba(231,226,213,.8)" }}
        whileTap={{ scale: 0.96 }}
      >
        LET'S TALK <span>↗</span>
      </motion.a></div>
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
