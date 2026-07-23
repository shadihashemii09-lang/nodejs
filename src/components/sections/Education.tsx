"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const education = [
  { title: "حروف فارسی", desc: "آموزش خواندن و نوشتن حروف", icon: "🅰️", color: "from-pink-400 to-purple-500" },
  { title: "اعداد", desc: "یادگیری اعداد از ۱ تا ۱۰۰", icon: "🔢", color: "from-blue-400 to-cyan-500" },
  { title: "هجا و کلمات", desc: "آموزش هجا و کلمات ساده", icon: "📝", color: "from-green-400 to-teal-500" },
  { title: "شعر کودکانه", desc: "یادگیری شعرهای کودکانه", icon: "🎵", color: "from-yellow-400 to-orange-500" },
  { title: "طبقه‌بندی", desc: "آموزش دسته‌بندی اشیاء", icon: "📂", color: "from-purple-400 to-indigo-500" },
  { title: "آمار", desc: "مفهوم جمع و تفریق", icon: "➕", color: "from-red-400 to-rose-500" },
];

export default function Education() {
  return (
    <Section id="education" title="آموزش جذاب" subtitle="📚 دانش با شادی">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {education.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 relative overflow-hidden"
          >
            <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${item.color} opacity-50 group-hover:h-3 transition-all duration-300`} />
            <div className="flex items-start gap-4">
              <motion.div
                className="text-4xl shrink-0"
                whileHover={{ scale: 1.2, rotate: 15 }}
              >
                {item.icon}
              </motion.div>
              <div>
                <h3 className="text-xl font-bold font-baloo text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
