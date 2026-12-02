import { Text } from "@react-three/drei";

export const SpringBootFrame = () => {
  return (
    <group
      // Mounted above the desk area inside the existing office model.
      position={[3.8, 2.45, -0.2]}
      rotation-y={Math.PI / 2}
      scale={0.66}
    >
      <mesh position={[0, 0, -0.055]} castShadow>
        <boxGeometry args={[1.9, 1.18, 0.1]} />
        <meshStandardMaterial color="#17151d" metalness={0.62} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[1.78, 1.06]} />
        <meshStandardMaterial color="#101a15" emissive="#173c25" emissiveIntensity={0.32} roughness={0.55} />
      </mesh>
      <mesh position={[-0.57, 0.22, 0.018]}>
        <circleGeometry args={[0.17, 6]} />
        <meshStandardMaterial color="#78be20" emissive="#4b8e20" emissiveIntensity={0.55} />
      </mesh>
      <Text position={[-0.57, 0.22, 0.035]} fontSize={0.13} color="#102015" anchorX="center" anchorY="middle" fontWeight="bold">S</Text>
      <Text position={[0.23, 0.25, 0.025]} fontSize={0.19} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.015}>SPRING BOOT</Text>
      <mesh position={[0.22, 0.02, 0.025]}>
        <boxGeometry args={[1.12, 0.012, 0.008]} />
        <meshBasicMaterial color="#78be20" />
      </mesh>
      <Text position={[0.22, -0.16, 0.025]} fontSize={0.085} color="#cce8d0" anchorX="center" anchorY="middle">JAVA BACKEND</Text>
      <Text position={[0.22, -0.34, 0.025]} fontSize={0.072} color="#a8cbb0" anchorX="center" anchorY="middle">REST APIs  •  POSTGRESQL</Text>
    </group>
  );
};
