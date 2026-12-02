import { Image, Text } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { animate, useMotionValue } from "framer-motion";
import { motion } from "framer-motion-3d";
import { atom, useAtom } from "jotai";
import { useEffect, useRef } from "react";

export const projects = [
  {
    title: "Sajilo Tayaar",
    category: "MSc DISSERTATION · FULL-STACK SAAS",
    url: null,
    initials: "ST",
    accent: "#7c3aed",
    description:
      "Multi-tenant repair management for shops, customers and technicians, covering bookings, estimates, repair tracking, invoicing and stock.",
    stack: "Java · Spring Boot · React · PostgreSQL",
  },
  {
    title: "Gym Udaan",
    category: "MOBILE APP · DEVELOPMENT CONTRIBUTION",
    url: "https://udaantechsolution.com/",
    linkLabel: "COMPANY WEBSITE ↗",
    initials: "GU",
    accent: "#2563eb",
    description:
      "React Native and Expo mobile app contribution for a gym-management platform supporting 25+ gyms.",
    stack: "JavaScript · React Native · Expo · Zustand",
  },
  {
    title: "Sitoula Restaurant",
    category: "PROFESSIONAL EXPERIENCE · 2023–2025",
    url: null,
    initials: "SR",
    accent: "#ea580c",
    description:
      "Frontend Developer at Sitoula Tech Solution, contributing to restaurant-management software and customer-facing product interfaces.",
    stack: "JavaScript · React · React Native · TypeScript",
  },
  {
    title: "SahajYatri",
    url: "https://github.com/bhandarimanoj612/FrontendSahajYatriUserReactNative?tab=readme-ov-file",
    image: "projects/sahajyatri.png",
    description: "A travel application built with React Native and ASP.NET.",
    stack: "React Native · ASP.NET",
  },
  {
    title: "YataiEats",
    url: "https://github.com/bhandarimanoj612/YetaiEats-Frontend-React-Native-customer",
    image: "projects/yetai.png",
    description: "A food ordering application for customers.",
    stack: "React Native · ASP.NET",
  },
  {
    title: "Baslerium",
    url: "https://github.com/bhandarimanoj612/BisleriumWebsiteReactJS-",
    image: "projects/Baslerium.png",
    description: "A community blogging platform with posts and reactions.",
    stack: "React · ASP.NET",
  },
  {
    title: "IoT Grass Cutter",
    url: "https://www.linkedin.com/posts/manoj-bhandari-532864276_iot-grass-cutting-car-project-activity-7070087289623699457-1wF3/",
    image: "projects/rc.png",
    description: "An IoT grass-cutting car prototype using Arduino and electronics.",
    stack: "Arduino · C · IoT",
  },
];

const Project = (props) => {
  const { project, highlighted } = props;
  const background = useRef();
  const bgOpacity = useMotionValue(0.4);

  useEffect(() => {
    animate(bgOpacity, highlighted ? 0.78 : 0.48);
  }, [highlighted, bgOpacity]);

  useFrame(() => {
    if (background.current) {
      background.current.material.opacity = bgOpacity.get();
    }
  });

  const openProject = () => {
    if (project.url) window.open(project.url, "_blank", "noopener,noreferrer");
  };

  return (
    <group {...props}>
      <mesh
        position-z={-0.001}
        onClick={openProject}
        ref={background}
      >
        <planeGeometry args={[2.2, 2]} />
        <meshBasicMaterial
          color={project.accent || (highlighted ? "#b91c1c" : "#7f1d1d")}
          transparent
        />
      </mesh>

      {project.image ? (
        <Image
          scale={[2, 1.05, 1]}
          url={project.image}
          toneMapped={false}
          position-y={0.42}
          onClick={openProject}
        />
      ) : (
        <Text
          position={[0, 0.42, 0.08]}
          fontSize={0.62}
          anchorX="center"
          anchorY="middle"
          color="white"
          outlineWidth={0.012}
          outlineColor="#160d20"
        >
          {project.initials}
        </Text>
      )}

      <Text
        position={[-1, -0.22, 0.1]}
        maxWidth={2}
        fontSize={0.17}
        anchorX="left"
        anchorY="top"
        color="white"
        letterSpacing={-0.02}
      >
        {project.title.toUpperCase()}
      </Text>

      <Text
        position={[-1, -0.48, 0.1]}
        maxWidth={2}
        fontSize={0.075}
        anchorX="left"
        anchorY="top"
        color="#f3d9ff"
      >
        {project.category || "PERSONAL PROJECT"}
      </Text>

      {project.stack && (
        <Text
          position={[-1, -0.62, 0.1]}
          maxWidth={1.95}
          fontSize={0.062}
          anchorX="left"
          anchorY="top"
          color="#d8c5f4"
        >
          {project.stack.toUpperCase()}
        </Text>
      )}

      <Text
        position={[-1, -0.77, 0.1]}
        maxWidth={1.95}
        fontSize={0.072}
        anchorX="left"
        anchorY="top"
        color="white"
      >
        {project.description}
      </Text>

      {project.url && (
        <Text
          position={[-1, -0.97, 0.1]}
          maxWidth={1.95}
          fontSize={0.07}
          anchorX="left"
          anchorY="top"
          color="#fde68a"
        >
          {project.linkLabel || "OPEN PROJECT ↗"}
        </Text>
      )}
    </group>
  );
};

export const currentProjectAtom = atom(0);

export const Projects = () => {
  const { viewport } = useThree();
  const [currentProject, setCurrentProject] = useAtom(currentProjectAtom);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [setCurrentProject]);

  return (
    <group position-y={-viewport.height * 2 + 1}>
      {projects.map((project, index) => (
        <motion.group
          key={project.title}
          position={[index * 2.5, 0, -3]}
          animate={{
            x: 1 + (index - currentProject) * 2,
            y: currentProject === index ? 1.4 : -0.1,
            z: currentProject === index ? 2 : -1,
            rotateX: currentProject === index ? 0 : -Math.PI / 3,
            rotateZ: currentProject === index ? 0 : -0.1 * Math.PI,
          }}
        >
          <Project project={project} highlighted={index === currentProject} />
        </motion.group>
      ))}
    </group>
  );
};
