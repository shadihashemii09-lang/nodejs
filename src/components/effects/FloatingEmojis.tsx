"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const emojis = ["⭐", "🌈", "🎈", "🦋", "🌟", "💫", "✨", "🎉", "🎊", "🎁", "🍭", "🌸"];

export default function FloatingEmojis() {
  const [floatingEmojis, setFloatingEmojis] = useState<
    { id: number; x: number; y: number; emoji: string }[]
  >([]);
  const counterRef = useRef(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (Math.random() > 0.9) {
        const newEmoji = {
          id: Date.now() + counterRef.current++,
          x: e.clientX,
          y: e.clientY,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
        };
        setFloatingEmojis((prev) => [...prev.slice(-10), newEmoji]);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {floatingEmojis.map((item, index) => (
        <motion.div
          key={item.id}
          className="absolute text-2xl"
          style={{
            left: item.x,
            top: item.y,
          }}
          initial={{
            opacity: 1,
            scale: 0,
            rotate: 0,
          }}
          animate={{
            opacity: [1, 0],
            scale: [0, 1.5, 0],
            rotate: [0, 360],
            y: [0, -100],
            x: [0, (Math.random() - 0.5) * 200],
          }}
          transition={{
            duration: 2,
            delay: index * 0.1,
          }}
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
}
