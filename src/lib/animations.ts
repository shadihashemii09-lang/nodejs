import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const FADE_IN_UP = {
  hidden: { opacity: 0, y: 60 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: custom * 0.15,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  }),
};

export const FADE_IN_SCALE = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const SLIDE_IN_RIGHT = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const SLIDE_IN_LEFT = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const WIGGLE = {
  animate: {
    rotate: [0, -5, 5, -5, 5, 0],
    transition: { duration: 1, repeat: Infinity, repeatDelay: 2 },
  },
};

export function useGsapScrollTrigger(
  ref: React.RefObject<HTMLElement | null>,
  animation: gsap.core.Tween | gsap.core.Timeline,
  start = "top 80%",
  end = "bottom 20%",
  scrub = false
) {
  useEffect(() => {
    if (!ref.current) return;
    ScrollTrigger.create({
      trigger: ref.current,
      start,
      end,
      scrub,
      animation,
      toggleActions: "play none none reverse",
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === ref.current) t.kill();
      });
    };
  }, [ref.current, animation]);
}

export function useCardTilt() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseXR = e.clientX - rect.left;
    const mouseYR = e.clientY - rect.top;
    const xPct = mouseXR / rect.width - 0.5;
    const yPct = mouseYR / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { rotateX, rotateY, handleMouseMove, handleMouseLeave };
}
