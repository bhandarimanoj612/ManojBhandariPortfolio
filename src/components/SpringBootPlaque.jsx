import { Float, Text } from "@react-three/drei";

export const SpringBootPlaque = () => (
  <Float speed={1.2} rotationIntensity={0.035} floatIntensity={0.1}>
    <group position={[2.35, 1.85, 0.55]} rotation-y={Math.PI / 2}>
      <mesh position={[0, 0, -0.035]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.92, 0.07]} />
        <meshStandardMaterial color="#f7fff8" roughness={0.42} metalness={0.12} />
      </mesh>
      <mesh position={[-0.62, 0.12, 0.012]}>
        <circleGeometry args={[0.19, 32]} />
        <meshStandardMaterial color="#6db33f" />
      </mesh>
      <Text
        position={[-0.32, 0.13, 0.018]}
        fontSize={0.17}
        anchorX="left"
        anchorY="middle"
        color="#18351c"
        letterSpacing={-0.015}
      >
        SPRING BOOT
      </Text>
      <Text
        position={[-0.32, -0.16, 0.018]}
        fontSize={0.085}
        anchorX="left"
        anchorY="middle"
        color="#49634b"
      >
        JAVA BACKEND · REST APIs
      </Text>
      <mesh position={[-0.62, -0.19, 0.02]}>
        <circleGeometry args={[0.055, 24]} />
        <meshStandardMaterial color="#6db33f" />
      </mesh>
    </group>
  </Float>
);
