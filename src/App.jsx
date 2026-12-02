import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import { PaperWorld } from "./components/PaperWorld";
import { PaperStory } from "./components/PaperStory";
import "./index.css";

export default function App() {
  return <main className="paper-app">
    <header className="paper-nav">
      <a className="paper-logo" href="#home">MB<span>✳</span></a>
      <div className="paper-nav-meta"><span>INDEPENDENT DEVELOPER</span><i/><span>SCOTLAND · UK</span></div>
      <a className="paper-contact" href="mailto:bhandarimanoj612@gmail.com">LET'S TALK <span>↗</span></a>
    </header>
    <div className="paper-scene"><Canvas shadows dpr={[1,1.6]} camera={{position:[0,4.6,13],fov:38}} gl={{antialias:true,alpha:false}}>
      <color attach="background" args={["#e9e0cc"]}/><ambientLight intensity={1.5}/><directionalLight castShadow position={[-5,9,7]} intensity={2.2} shadow-mapSize={[2048,2048]}/>
      <Suspense fallback={null}><ScrollControls pages={7} damping={0.18}><PaperWorld/><PaperStory/></ScrollControls></Suspense>
    </Canvas></div>
    <div className="paper-fixed-note">A LITTLE WORLD OF<br/>THINGS I'VE BUILT <span>↓</span></div>
    <div className="paper-progress"><span>SCROLL TO EXPLORE</span><i/></div>
  </main>;
}