import { Float, Text } from "@react-three/drei";

const panels = [
  { title: "SAJILO TAYAAR", subtitle: "JAVA  /  SPRING BOOT  /  REACT", x: -3.1, y: 0.45, color: "#72d6b4" },
  { title: "GYM UDAAN", subtitle: "REACT NATIVE  /  EXPO", x: 0, y: -0.25, color: "#73b8ff" },
  { title: "SITOULA", subtitle: "PROFESSIONAL EXPERIENCE", x: 3.1, y: 0.45, color: "#e8b86d" }
];

export function ProjectGallery3D() {
  return (
    <group>
      {panels.map((panel, index) => (
        <Float key={panel.title} speed={0.8 + index * 0.12} rotationIntensity={0.08} floatIntensity={0.16}>
          <group position={[panel.x, panel.y, -1.5 + (index === 1 ? 0.3 : 0)]} rotation-y={index === 0 ? 0.12 : index === 2 ? -0.12 : 0}>
            <mesh>
              <boxGeometry args={[2.45, 1.65, 0.12]} />
              <meshStandardMaterial color="#101b2d" metalness={0.45} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.69, 0.07]}>
              <boxGeometry args={[2.2, 0.025, 0.025]} />
              <meshBasicMaterial color={panel.color} />
            </mesh>
            <Text position={[0, 0.23, 0.09]} fontSize={0.2} color="#f7f8fa" anchorX="center">
              {panel.title}
            </Text>
            <Text position={[0, -0.18, 0.09]} fontSize={0.09} color={panel.color} anchorX="center" maxWidth={2.1} textAlign="center">
              {panel.subtitle}
            </Text>
            <Text position={[0, -0.56, 0.09]} fontSize={0.075} color="#aab7c8" anchorX="center">
              0{index + 1}  /  FEATURED WORK
            </Text>
          </group>
        </Float>
      ))}
    </group>
  );
}
