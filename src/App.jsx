import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PaperWorld } from "./components/PaperWorld";
import { PaperStory } from "./components/PaperStory";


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
  const [enabled, setEnabled] = useState(true);
  const contextRef = useRef(null);
  const voicesRef = useRef([]);
  const masterRef = useRef(null);
  const startedRef = useRef(false);
  const chordIndexRef = useRef(0);
  const chords = [
    [110, 164.81, 220, 329.63],
    [98, 146.83, 196, 293.66],
    [130.81, 196, 261.63, 392],
    [87.31, 130.81, 174.61, 261.63],
  ];

  const startAmbient = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      const context = contextRef.current || new AudioContextClass();
      contextRef.current = context;
      await context.resume();
      if (startedRef.current) {
        masterRef.current?.gain.setTargetAtTime(0.16, context.currentTime, 1.8);
        return;
      }
      const master = context.createGain();
      master.gain.setValueAtTime(0.0001, context.currentTime);
      master.connect(context.destination);
      masterRef.current = master;
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 720;
      filter.Q.value = 0.35;
      filter.connect(master);

      const frequencies = chords[0];
      voicesRef.current = frequencies.map((frequency, index) => {
        const oscillator = context.createOscillator();
        const voiceGain = context.createGain();
        oscillator.type = index === 0 ? "sine" : "triangle";
        oscillator.frequency.value = frequency;
        oscillator.detune.value = index % 2 ? -4 : 4;
        voiceGain.gain.value = index === 0 ? 0.24 : 0.075;
        oscillator.connect(voiceGain);
        voiceGain.connect(filter);
        oscillator.start();
        return { oscillator, voiceGain };
      });
      startedRef.current = true;
      master.gain.setTargetAtTime(0.16, context.currentTime, 3.5);

      const progression = window.setInterval(() => {
        if (!contextRef.current || context.state !== "running") return;
        chordIndexRef.current = (chordIndexRef.current + 1) % chords.length;
        const next = chords[chordIndexRef.current];
        voicesRef.current.forEach(({ oscillator }, index) => {
          oscillator.frequency.setTargetAtTime(next[index], context.currentTime, 3.2);
        });
      }, 9000);
      context.__portfolioProgression = progression;
    } catch {
      // Audio is an enhancement; the portfolio remains fully usable without it.
    }
  };

  const toggle = async () => {
    if (enabled) {
      setEnabled(false);
      if (contextRef.current && masterRef.current) {
        masterRef.current.gain.setTargetAtTime(0.0001, contextRef.current.currentTime, 0.7);
      }
    } else {
      setEnabled(true);
      await startAmbient();
    }
  };

  useEffect(() => {
    const unlock = () => {
      if (enabled) startAmbient();
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    // Attempt autoplay; browsers may defer playback until the first gesture.
    startAmbient();
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      if (contextRef.current?.__portfolioProgression) {
        window.clearInterval(contextRef.current.__portfolioProgression);
      }
      contextRef.current?.close();
    };
  }, []);

  return (
    <button
      className={`paper-sound-toggle${enabled ? " is-on" : ""}`}
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn ambient music off" : "Turn ambient music on"}
      title={enabled ? "Turn ambient music off" : "Turn ambient music on"}
    >
      <span className="paper-sound-bars" aria-hidden="true"><i/><i/><i/><i/></span>
      <span>{enabled ? "AMBIENCE ON" : "SOUND OFF"}</span>
    </button>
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
