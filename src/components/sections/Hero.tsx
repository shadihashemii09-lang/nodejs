"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/Button";
import CustomCursor from "@/components/effects/CustomCursor";
import Rainbow from "@/components/effects/Rainbow";
import Sun from "@/components/effects/Sun";
import Clouds from "@/components/effects/Clouds";
import Stars from "@/components/effects/Stars";
import Balloons from "@/components/effects/Balloons";
import Butterflies from "@/components/effects/Butterflies";
import FloatingEmojis from "@/components/effects/FloatingEmojis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-title", { y: 100, opacity: 0, duration: 1.2, stagger: 0.2 })
        .from(".hero-subtitle", { y: 50, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-buttons", { y: 50, opacity: 0, duration: 0.8 }, "-=0.4")
        .from(".hero-decoration", { scale: 0, opacity: 0, duration: 0.8, stagger: 0.15 }, "-=0.8");

      gsap.to(".hero-floating", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900"
    >
      <CustomCursor />
      <FloatingEmojis />
      <Clouds />
      <Stars />
      <Balloons />
      <Butterflies />
      <Sun />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white/40 dark:via-black/20 dark:to-black/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.div className="mb-8">
            <motion.h1
              className="hero-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-baloo mb-6 leading-tight"
            >
              <span className="block bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                جهان شگفتی
              </span>
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mt-2">
                کودکان
              </span>
            </motion.h1>

            <motion.p
              className="hero-subtitle text-xl sm:text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-8 font-estedad max-w-3xl mx-auto leading-relaxed"
            >
              دنیای رنگارنگ آموزش، بازی، داستان و خلاقیت برای کودکان ایرانی 🧸✨
            </motion.p>

            <motion.div className="hero-buttons flex flex-wrap justify-center gap-4 mb-12">
              <Button variant="primary" gradient="from-pink-500 to-purple-600" size="lg">
                🎮 شروع بازی کنید
              </Button>
              <Button variant="secondary" size="lg">
                📚 داستان‌ها را بخوانید
              </Button>
            </motion.div>

            <motion.div className="hero-floating flex justify-center gap-6 text-4xl">
              {["🎨", "🎭", "🎪", "🎯", "🎲"].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <Rainbow />

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-8 h-12 border-2 border-gray-400 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-gray-400 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
