"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-pink-400 via-purple-500 to-blue-500">
      <motion.div
        className="relative mb-8"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-7xl">🧸</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              top: `${Math.sin(i * 45) * 60}px`,
              left: `${Math.cos(i * 45) * 60}px`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.25,
            }}
          >
            ⭐
          </motion.div>
        ))}
      </motion.div>

      <motion.h1
        className="text-4xl font-bold font-baloo text-white mb-4"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        کودک پلاس
      </motion.h1>

      <motion.div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 rounded-full bg-white"
            animate={{ y: [0, -20, 0], opacity: [1, 0.3, 1] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      <motion.p
        className="mt-8 text-white/80 text-lg font-estedad"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        در حال بارگذاری دنیای جادویی...
      </motion.p>
    </div>
  );
}
