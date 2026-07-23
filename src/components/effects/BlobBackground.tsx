"use client";

import { motion } from "framer-motion";

export default function BlobBackground() {
  const blobs = [
    { color: "bg-pink-400", size: "w-96 h-96", top: "10%", left: "10%", delay: 0 },
    { color: "bg-blue-400", size: "w-80 h-80", top: "60%", left: "70%", delay: 2 },
    { color: "bg-purple-400", size: "w-72 h-72", top: "30%", left: "50%", delay: 4 },
    { color: "bg-yellow-400", size: "w-64 h-64", top: "70%", left: "20%", delay: 3 },
    { color: "bg-green-400", size: "w-60 h-60", top: "20%", left: "80%", delay: 1 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute ${blob.size} ${blob.color} rounded-full blur-3xl opacity-30`}
          style={{ top: blob.top, left: blob.left }}
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -30, 30, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: blob.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
