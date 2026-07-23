"use client";

import { motion } from "framer-motion";

export default function Clouds() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-6xl sm:text-8xl opacity-20"
          style={{
            top: `${10 + i * 12}%`,
            filter: "blur(1px)",
          }}
          animate={{
            x: ["-100px", "100vw"],
            y: [0, 20, 0],
          }}
          transition={{
            x: {
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: "linear",
            },
            y: {
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          {["☁️", "☁️", "🌤️", "⛅", "☁️", "🌥️", "☁️", "☁️"][i]}
        </motion.div>
      ))}
    </div>
  );
}
