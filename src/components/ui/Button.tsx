"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  gradient?: string;
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  gradient = "from-pink-500 via-purple-500 to-blue-500",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 cursor-pointer select-none relative overflow-hidden ripple";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-4 text-lg",
    lg: "px-10 py-5 text-xl",
  };

  const variantStyles = {
    primary: `bg-gradient-to-r ${gradient} text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 hover:-translate-y-1`,
    secondary:
      "bg-white text-purple-600 border-2 border-purple-200 shadow-md hover:shadow-lg hover:border-purple-400 transform hover:scale-105",
    outline:
      "border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 backdrop-blur-sm transform hover:scale-105",
    ghost:
      "text-purple-600 hover:bg-purple-50 dark:text-purple-300 dark:hover:bg-purple-950 transform hover:scale-105",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      <motion.span
        className="absolute inset-0 opacity-0 hover:opacity-20 transition-opacity duration-300"
        style={{
          background: "radial-gradient(circle at center, white 0%, transparent 70%)",
        }}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
