"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";
import { useCardTilt } from "@/lib/animations";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  title?: string;
  description?: string;
  icon?: ReactNode;
  gradient?: string;
  glowColor?: string;
  tilt?: boolean;
}

export default function Card({
  children,
  title,
  description,
  icon,
  gradient = "from-pink-400 to-purple-500",
  glowColor = "pink",
  tilt = true,
  className = "",
  ...props
}: CardProps) {
  const { rotateX, rotateY, handleMouseMove, handleMouseLeave } = useCardTilt();

  const glowStyles: Record<string, string> = {
    pink: "shadow-glow-pink",
    blue: "shadow-glow-blue",
    purple: "shadow-glow-purple",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onMouseMove={tilt ? handleMouseMove : undefined}
      onMouseLeave={tilt ? handleMouseLeave : undefined}
      style={tilt ? { rotateX, rotateY, perspective: 1000 } : undefined}
      whileHover={{ y: tilt ? -8 : undefined }}
      className={`relative group rounded-3xl p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-white/50 dark:border-gray-700/50 shadow-xl ${glowStyles[glowColor] || ""} ${className}`}
      {...props}
    >
      {icon && (
        <motion.div
          className="mb-4 text-4xl"
          whileHover={{ scale: 1.2, rotate: 10 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {icon}
        </motion.div>
      )}
      {title && (
        <h3 className="text-2xl font-bold font-baloo mb-3 text-gray-800 dark:text-white">
          {title}
        </h3>
      )}
      {description && (
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
          {description}
        </p>
      )}
      {children}
      <div
        className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(135deg, ${gradient.includes("from-pink") ? "#FF6EC7" : "#58CCFF"}, #9B5DE5)` }}
      />
    </motion.div>
  );
}
