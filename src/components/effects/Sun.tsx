"use client";

import { motion } from "framer-motion";

export default function Sun() {
  return (
    <div className="absolute top-10 left-10 sm:left-20 z-0">
      <motion.div
        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 shadow-2xl"
        style={{ boxShadow: "0 0 60px rgba(255, 217, 61, 0.6), 0 0 120px rgba(255, 159, 28, 0.3)" }}
        animate={{
          y: [0, -15, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="flex gap-3 mt-1">
            <div className="w-2 h-2 bg-gray-800 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-gray-800 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          </div>
          <motion.div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-6"
            animate={{ scaleX: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-full h-full bg-gradient-to-r from-transparent via-orange-400/30 to-transparent rounded-full blur-md" />
          </motion.div>
        </div>
      </motion.div>
      <motion.div
        className="absolute -top-4 -right-4 text-2xl"
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🎩
      </motion.div>
    </div>
  );
}
