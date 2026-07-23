"use client";

import { motion } from "framer-motion";

const rainbowColors = [
  "#FF6EC7",
  "#FF9F1C",
  "#FFD93D",
  "#6EE7B7",
  "#58CCFF",
  "#9B5DE5",
];

export default function Rainbow() {
  return (
    <motion.div
      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-32 opacity-60 pointer-events-none"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 0.6 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      {rainbowColors.map((color, i) => (
        <motion.div
          key={color}
          className="absolute bottom-0 left-0 right-0 rounded-full"
          style={{
            height: `${32 - i * 4}px`,
            marginBottom: `${i * 4}px`,
            backgroundColor: color,
            boxShadow: `0 0 20px ${color}40`,
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}
