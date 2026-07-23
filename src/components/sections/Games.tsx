"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const games = [
  { name: "آمار خوان", desc: "یادگیری اعداد با بازی", icon: "🔢", color: "from-pink-400 to-red-500" },
  { name: "حروف و کلمات", desc: "یادگیری زبان فارسی", icon: "🔤", color: "from-blue-400 to-cyan-500" },
  { name: "طراحی و رنگ", desc: "نقاشی و رنگ‌آمیزی", icon: "🎨", color: "from-purple-400 to-indigo-500" },
  { name: "حیوانات", desc: "آشنایی با حیوانات", icon: "🦁", color: "from-yellow-400 to-orange-500" },
  { name: "فضا و ستاره‌ها", desc: "سفر به کهکشان", icon: "🚀", color: "from-indigo-400 to-purple-500" },
  { name: "اشکال و رنگ‌ها", desc: "یادگیری اشکال هندسی", icon: "⭐", color: "from-green-400 to-teal-500" },
  { name: "موسیقی", desc: "یادگیری نت موسیقی", icon: "🎵", color: "from-pink-400 to-purple-500" },
  { name: "پازل", desc: "حل معماهای پازلی", icon: "🧩", color: "from-amber-400 to-orange-500" },
];

export default function Games() {
  return (
    <Section id="games" title="بازی‌های آموزشی" subtitle="🎮 یادگیری از طریق بازی">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {games.map((game, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative aspect-square rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
            <div className="relative h-full flex flex-col items-center justify-center p-6 text-center">
              <motion.span className="text-5xl mb-3" animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                {game.icon}
              </motion.span>
              <h3 className="text-lg font-bold font-baloo text-gray-800 mb-1">{game.name}</h3>
              <p className="text-sm text-gray-600">{game.desc}</p>
            </div>
            <motion.div
              className="absolute inset-0 border-4 border-transparent rounded-3xl group-hover:border-white/20 transition-all"
              style={{ boxShadow: `0 0 20px ${game.color.includes("pink") ? "#FF6EC7" : game.color.includes("blue") ? "#58CCFF" : game.color.includes("purple") ? "#9B5DE5" : "#FFD93D"}20` }}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
