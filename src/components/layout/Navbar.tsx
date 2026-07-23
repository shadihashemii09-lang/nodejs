"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "#hero", label: "خانه" },
  { href: "#about", label: "درباره ما" },
  { href: "#services", label: "خدمات" },
  { href: "#games", label: "بازی‌ها" },
  { href: "#stories", label: "داستان‌ها" },
  { href: "#drawing", label: "نقاشی" },
  { href: "#videos", label: "ویدیوها" },
  { href: "#education", label: "آموزش" },
  { href: "#gallery", label: "گالری" },
  { href: "#contact", label: "تماس" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 rounded-full ${
          isScrolled
            ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-2xl border border-purple-200/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="#hero" className="flex items-center gap-3">
              <span className="text-3xl">🧸</span>
              <span className="text-2xl font-bold font-baloo bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                کودک پلاس
              </span>
            </Link>
          </motion.div>

          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-pink-600 dark:hover:text-pink-400 transition-colors rounded-full hover:bg-pink-50 dark:hover:bg-gray-800 group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full group-hover:w-3/4 transition-all duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg"
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 10 : 0 }}
                className="block w-full h-0.5 bg-white rounded-full"
              />
              <motion.span
                animate={{ opacity: isMobileOpen ? 0 : 1 }}
                className="block w-full h-0.5 bg-white rounded-full"
              />
              <motion.span
                animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -10 : 0 }}
                className="block w-full h-0.5 bg-white rounded-full"
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl z-50 p-8 rounded-l-3xl"
            >
              <div className="flex flex-col gap-4 mt-16">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-3 px-4 text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-pink-600 rounded-2xl hover:bg-pink-50 dark:hover:bg-gray-800 transition-all"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
