import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export function ScrollManager({ section, onSectionChange }) {
  const scroll = useScroll();
  const activeTween = useRef(null);
  const isProgrammatic = useRef(false);
  const lastSection = useRef(section);

  useEffect(() => {
    lastSection.current = section;
    isProgrammatic.current = true;
    activeTween.current?.kill();
    activeTween.current = gsap.to(scroll.el, {
      scrollTop: (section / 2) * (scroll.el.scrollHeight - scroll.el.clientHeight),
      duration: 1.15,
      ease: "power3.inOut",
      overwrite: true,
      onComplete: () => { isProgrammatic.current = false; },
      onInterrupt: () => { isProgrammatic.current = false; }
    });

    return () => {
      activeTween.current?.kill();
      isProgrammatic.current = false;
    };
  }, [section, scroll]);

  useFrame(() => {
    if (isProgrammatic.current) return;
    const nextSection = Math.min(2, Math.round(scroll.offset * 2));
    if (nextSection !== lastSection.current) {
      lastSection.current = nextSection;
      onSectionChange(nextSection);
    }
  });

  return null;
}
