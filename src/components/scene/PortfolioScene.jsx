import { Float, MeshDistortMaterial, Stars, Text, Torus } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function OrbitingTech({ radius = 2.7, speed = 0.18, offset = 0, color = "#8b7cff" }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 1.35) * 0.72, Math.sin(t) * 1.25);
    ref.current.rotation.x = t * 0.4;
    ref.current.rotation.y = t * 0.6;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.12, 1]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} roughness={0.25} metalness={0.55} />
    </mesh>
  );
}

function FloatingCore() {
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    core.current.rotation.x = t * 0.12 + pointer.y * 0.12;
    core.current.rotation.y = t * 0.2 + pointer.x * 0.18;
    ringA.current.rotation.x = Math.PI / 2.7 + Math.sin(t * 0.18) * 0.12;
    ringA.current.rotation.z = t * 0.12;
    ringB.current.rotation.y = t * -0.15;
  });

  return (
    <group position={[2.1, 0.05, 0]}>
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.28}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.15, 5]} />
          <MeshDistortMaterial color="#635bdb" emissive="#241d72" emissiveIntensity={0.65} roughness={0.22} metalness={0.68} distort={0.22} speed={1.3} />
        </mesh>
      </Float>
      <Torus ref={ringA} args={[1.65, 0.012, 12, 160]}>
        <meshBasicMaterial color="#9c91ff" transparent opacity={0.7} />
      </Torus>
      <Torus ref={ringB} args={[2.05, 0.006, 8, 160]}>
        <meshBasicMaterial color="#42d9c8" transparent opacity={0.48} />
      </Torus>
      <pointLight color="#756bff" intensity={18} distance={7} />
      <OrbitingTech radius={2.55} speed={0.17} color="#54e0ce" />
      <OrbitingTech radius={2.85} speed={-0.13} offset={2.2} color="#b2a8ff" />
      <OrbitingTech radius={3.1} speed={0.1} offset={4.1} color="#f0a86c" />
      <Text position={[0, -2.45, 0]} fontSize={0.105} letterSpacing={0.24} color="#aaa8c8" anchorX="center">IDEAS INTO SOFTWARE</Text>
    </group>
  );
}

export function PortfolioScene() {
  const group = useRef();
  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    const scroll = typeof window === "undefined" ? 0 : window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    group.current.position.y = -scroll * 1.3;
    group.current.rotation.y = pointer.x * 0.035 + Math.sin(t * 0.08) * 0.035;
    group.current.rotation.x = pointer.y * 0.025;
  });

  return (
    <>
      <color attach="background" args={["#080b12"]} />
      <fog attach="fog" args={["#080b12", 9, 22]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[-4, 5, 5]} intensity={1.1} color="#d7d2ff" />
      <pointLight position={[3, 1, 3]} intensity={8} color="#5549d6" distance={12} />
      <Stars radius={70} depth={35} count={1100} factor={2.2} saturation={0.25} fade speed={0.35} />
      <group ref={group}>
        <FloatingCore />
        <mesh position={[-3.2, 1.5, -3]} rotation={[0.4, 0.5, 0.2]}>
          <torusKnotGeometry args={[0.62, 0.012, 120, 12, 2, 5]} />
          <meshStandardMaterial color="#4bdfca" emissive="#124a49" emissiveIntensity={1.2} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-2.8, -2.1, -2]} rotation={[0.3, 0.2, 0.5]}>
          <octahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial color="#9b8cff" wireframe emissive="#5141bb" emissiveIntensity={0.7} />
        </mesh>
      </group>
    </>
  );
}