"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
  backgroundColor?: "white" | "gradient" | "light" | "dark";
  centered?: boolean;
}

export default function Section({
  id,
  children,
  title,
  subtitle,
  className = "",
  backgroundColor = "white",
  centered = false,
}: SectionProps) {
  const bgStyles: Record<string, string> = {
    white: "bg-white",
    gradient: "bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50",
    light: "bg-gray-50",
    dark: "bg-gray-900 text-white",
  };

  return (
    <section
      id={id}
      className={`relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${bgStyles[backgroundColor]} ${className}`}
    >
      <div className={`max-w-7xl mx-auto w-full ${centered ? "text-center" : ""}`}>
        {(title || subtitle) && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.2 }}
            className={`mb-16 ${centered ? "flex flex-col items-center" : ""}`}
          >
            {subtitle && (
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="text-lg font-medium text-pink-500 mb-2 font-estedad"
              >
                {subtitle}
              </motion.p>
            )}
            {title && (
              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold font-baloo text-gray-800 dark:text-white leading-tight"
              >
                {title}
              </motion.h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
