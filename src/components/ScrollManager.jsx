import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export function ScrollManager({ section, onSectionChange }) {
  const scroll = useScroll();
  const activeTween = useRef(null);
  const lastSection = useRef(section);

  useEffect(() => {
    const target = section / 2;
    activeTween.current?.kill();
    activeTween.current = gsap.to(scroll.el, {
      scrollTop: target * (scroll.el.scrollHeight - scroll.el.clientHeight),
      duration: 1.15,
      ease: "power3.inOut",
      overwrite: true
    });
    return () => activeTween.current?.kill();
  }, [section, scroll]);

  useFrame(() => {
    const next = Math.min(2, Math.round(scroll.offset * 2));
    if (next !== lastSection.current) {
      lastSection.current = next;
      onSectionChange(next);
    }
  });

  return null;
}
