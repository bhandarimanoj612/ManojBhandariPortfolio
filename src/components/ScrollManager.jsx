import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

export const ScrollManager = (props) => {
  const { section, onSectionChange } = props;
  const data = useScroll();
  const tween = useRef(null);
  const isAnimating = useRef(false);

  data.fill.classList.add("top-0");
  data.fill.classList.add("absolute");

  useEffect(() => {
    tween.current?.kill();
    tween.current = gsap.to(data.el, {
      duration: 1.05,
      scrollTop: section * data.el.clientHeight,
      ease: "power3.inOut",
      overwrite: "auto",
      onStart: () => {
        isAnimating.current = true;
      },
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    return () => {
      tween.current?.kill();
      isAnimating.current = false;
    };
  }, [section, data.el]);

  useFrame(() => {
    if (isAnimating.current) return;

    // Drei normalises scroll progress from 0 to 1 across all pages.
    // Round against pages - 1 so the final page is reachable as section 2.
    const currentSection = Math.min(
      data.pages - 1,
      Math.max(0, Math.round(data.scroll.current * (data.pages - 1)))
    );

    if (currentSection !== section) {
      onSectionChange(currentSection);
    }
  });

  return null;
};
