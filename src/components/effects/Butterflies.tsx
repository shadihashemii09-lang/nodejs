"use client";

import { motion } from "framer-motion";

const butterflyColors = ["#FF6EC7", "#58CCFF", "#FFD93D", "#9B5DE5", "#6EE7B7"];

export default function Butterflies() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          style={{
            top: `${10 + i * 10}%`,
            left: `${5 + i * 11}%`,
            color: butterflyColors[i % butterflyColors.length],
          }}
          animate={{
            x: [0, 100, 0, -100, 0],
            y: [0, -30, 30, -20, 0],
            scale: [1, 1.2, 0.9, 1.1, 1],
            rotate: [0, 10, 0, -10, 0],
          }}
          transition={{
            duration: 6 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
          style={{ filter: `drop-shadow(0 0 10px ${butterflyColors[i % butterflyColors.length]}40)` }}
        >
          🦋
        </motion.div>
      ))}
    </div>
  );
}
