import { Float, Text } from "@react-three/drei";

const technologies = [
  { label: "JAVASCRIPT", color: "#f4d35e", position: [-3.2, 1.4, 0.2] },
  { label: "JAVA", color: "#f89820", position: [2.8, 1.9, -0.6] },
  { label: "SPRING BOOT", color: "#79bd43", position: [-2.7, -1.1, 0.1] },
  { label: "REACT", color: "#61dafb", position: [2.9, -1.2, -0.4] },
  { label: "REACT NATIVE", color: "#8edcf5", position: [0.1, 2.7, -1.1] }
];

function TechPanel({ label, color, position }) {
  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.25}>
      <group position={position}>
        <mesh>
          <boxGeometry args={[2.05, 0.62, 0.08]} />
          <meshStandardMaterial color="#101a2b" metalness={0.55} roughness={0.28} transparent opacity={0.94} />
        </mesh>
        <mesh position={[-0.91, 0, 0.052]}>
          <boxGeometry args={[0.045, 0.4, 0.025]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <Text position={[0.05, 0, 0.07]} fontSize={0.19} color="#f5f7fb" anchorX="center" anchorY="middle" letterSpacing={0.025}>
          {label}
        </Text>
        <pointLight color={color} intensity={0.35} distance={2.5} />
      </group>
    </Float>
  );
}

export function TechOrbit() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={-2.25}>
        <ringGeometry args={[2.6, 2.64, 96]} />
        <meshBasicMaterial color="#66e3d2" transparent opacity={0.55} />
      </mesh>
      {technologies.map((tech) => <TechPanel key={tech.label} {...tech} />)}
      <Float speed={0.7} floatIntensity={0.12}>
        <mesh position={[0, 0, -1.4]}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial color="#142b43" wireframe metalness={0.8} roughness={0.2} transparent opacity={0.35} />
        </mesh>
      </Float>
    </group>
  );
}
