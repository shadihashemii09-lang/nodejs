"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const drawings = [
  { title: "مداد رنگی", desc: "طراحی با مداد رنگی", icon: "✏️", color: "from-pink-400 to-rose-500" },
  { title: "آبرنگ", desc: "نقاشی با آبرنگ", icon: "🎨", color: "from-blue-400 to-cyan-500" },
  { title: "گچ", desc: "رقابت با گچ", icon: "🖍️", color: "from-purple-400 to-indigo-500" },
  { title: "دیجیتال", desc: "نقاشی دیجیتال", icon: "🖌️", color: "from-green-400 to-teal-500" },
];

export default function Drawing() {
  return (
    <Section id="drawing" title="نقاشی و هنر" subtitle="🎨 خلاقیت بچه‌گونه">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {drawings.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring" }}
            whileHover={{ y: -10, rotate: 2 }}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
          >
            <div className={`h-40 bg-gradient-to-br ${item.color} flex items-center justify-center relative overflow-hidden`}>
              <motion.div
                className="text-6xl"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              >
                {item.icon}
              </motion.div>
              <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-colors" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold font-baloo text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg cursor-pointer"
              >
                شروع نقاشی ✏️
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
