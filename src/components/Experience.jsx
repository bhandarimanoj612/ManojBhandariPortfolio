import { Environment, Float, Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { Office } from "./Office";
import { TechOrbit } from "./TechOrbit";
import { ProjectGallery3D } from "./ProjectGallery3D";
import { Avatar } from "./Avatar";

export function Experience({ section }) {
  const { camera } = useThree();
  const lookTarget = useRef(new THREE.Vector3(1, -3.8, -58));

  useFrame((state, delta) => {
    // Keep the original office camera framing; the original scene is a large,
    // pre-built GLTF environment with its own coordinate system.
    const targetPosition = section === 0
      ? new THREE.Vector3(1, 2.3, 9)
      : new THREE.Vector3(0, 0.2, 10.5);
    const targetLook = section === 0
      ? new THREE.Vector3(1, -3.8, -58)
      : new THREE.Vector3(0, 0, 0);
    camera.position.lerp(targetPosition, 1 - Math.exp(-delta * 2.1));
    lookTarget.current.lerp(targetLook, 1 - Math.exp(-delta * 2.1));
    camera.lookAt(lookTarget.current);
  });

  return (
    <>
      <color attach="background" args={["#07111f"]} />
      <fog attach="fog" args={["#07111f", 13, 34]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 8, 7]} intensity={1.8} castShadow />
      <pointLight position={[-6, 3, 3]} color="#4cc9f0" intensity={16} distance={18} />
      <pointLight position={[6, -2, -2]} color="#66e3d2" intensity={10} distance={16} />
      <Stars radius={70} depth={35} count={900} factor={2.4} saturation={0} fade speed={0.35} />
      <Environment preset="city" />
      <group
        visible={section === 0}
        position={[1.5, 3, 2.9]}
        scale={[1.05, 0.81, 0.9]}
        rotation-y={-Math.PI / 2}
      >
        <Office />
      </group>
      <group visible={section === 1}><TechOrbit /><group position={[0, -2.25, -3.2]} scale={2.15}><Avatar animation="Greeting" wireframe={false} /></group></group>
      <group visible={section === 2}><ProjectGallery3D /></group>
      <Float speed={0.45} rotationIntensity={0.05} floatIntensity={0.08}>
        <mesh position={[0, -4.4, -3]}>
          <torusGeometry args={[4.8, 0.012, 8, 120]} />
          <meshBasicMaterial color="#66e3d2" transparent opacity={0.32} />
        </mesh>
      </Float>
    </>
  );
}
