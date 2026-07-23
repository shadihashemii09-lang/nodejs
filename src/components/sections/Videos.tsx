"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const videos = [
  { title: "آموزش رنگ‌ها", duration: "۵ دقیقه", icon: "🌈", views: "۱۲K", color: "from-pink-400 to-red-500" },
  { title: "شعر کودکانه", duration: "۳ دقیقه", icon: "🎵", views: "۸K", color: "from-blue-400 to-cyan-500" },
  { title: "شکل‌های هندسی", duration: "۸ دقیقه", icon: "⭐", views: "۱۵K", color: "from-purple-400 to-indigo-500" },
  { title: "حیوانات جنگلی", duration: "۶ دقیقه", icon: "🦁", views: "۲۲K", color: "from-green-400 to-teal-500" },
  { title: "اعداد فارسی", duration: "۱۰ دقیقه", icon: "🔢", views: "۱۹K", color: "from-yellow-400 to-orange-500" },
  { title: "حروف الفبا", duration: "۴ دقیقه", icon: "🔤", views: "۲۵K", color: "from-indigo-400 to-blue-500" },
];

export default function Videos() {
  return (
    <Section id="videos" title=" ویدیوهای آموزشی" subtitle="🎬 یادگیری با تصویر">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {videos.map((video, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100"
          >
            <div className={`relative h-48 bg-gradient-to-br ${video.color} flex items-center justify-center`}>
              <motion.div className="text-5xl" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}>
                {video.icon}
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl">
                  <span className="text-3xl text-gray-800 mr-[-2px]">▶️</span>
                </div>
              </motion.div>
              <div className="absolute bottom-3 left-3 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
                {video.duration}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-baloo text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                {video.title}
              </h3>
              <p className="text-gray-500 text-sm flex items-center gap-1">
                👁️ {video.views} بازدید
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
