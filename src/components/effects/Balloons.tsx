"use client";

import { motion } from "framer-motion";

const balloonColors = ["#FF6EC7", "#FFD93D", "#58CCFF", "#6EE7B7", "#9B5DE5", "#FF9F1C"];
const balloonEmojis = ["🎈", "🎈", "🎈", "🎈", "🎈", "🎈"];

export default function Balloons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl sm:text-5xl"
          style={{
            left: `${5 + (i * 8)}%`,
            bottom: "-100px",
          }}
          animate={{
            y: ["0px", "-80vh", "-90vh"],
            x: [0, Math.sin(i) * 50, Math.cos(i) * 30],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeInOut",
          }}
        >
          {balloonEmojis[i % balloonEmojis.length]}
        </motion.div>
      ))}
    </div>
  );
}
