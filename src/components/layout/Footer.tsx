"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = [
  {
    title: "دسترسی سریع",
    links: ["خانه", "درباره ما", "خدمات", "بازی‌ها", "گالری"],
  },
  {
    title: "منابع",
    links: ["مقالات", "ویدیوها", "داستان‌ها", "آموزش", "نقاشی"],
  },
  {
    title: "پشتیبانی",
    links: ["سوالات متداول", "تماس با ما", "قوانین", "حریم خصوصی", "کمک"],
  },
];

const socialIcons = ["📘", "📸", "📌", "🐦", "🎵"];

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-20 text-gray-900"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            d="M0,64 C480,150 960,-20 1440,64 L1440,0 L0,0 Z"
            className="animate-pulse-soft"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">🧸</span>
              <span className="text-2xl font-bold font-baloo bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                کودک پلاس
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 text-sm">
              دنیای جادویی آموزش و سرگرمی برای کودکان ایرانی. با ما دنیای رنگ و نور را کاوش کنید!
            </p>
            <div className="flex gap-3">
              {socialIcons.map((icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-lg hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition-all duration-300"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIndex * 0.1 }}
            >
              <h3 className="text-lg font-bold font-baloo mb-6 text-pink-400">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-gray-400 hover:text-pink-300 transition-colors text-sm hover:translate-x-[-4px] inline-block"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-gray-800 pt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            © ۱۴۰۵ کودک پلاس. تمامی حقوق محفوظ است. ساخته شده با 💖 برای کودکان ایرانی
          </p>
          <div className="mt-4 flex justify-center gap-2 text-2xl">
            {["🌟", "✨", "🌈", "🎈"].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
