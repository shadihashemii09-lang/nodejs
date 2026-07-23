"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const stories = [
  { title: "شاهنامه کودک", desc: "قصه‌های حماسی فروداد", age: "۵+ سال", icon: "👑", color: "from-amber-400 to-yellow-500" },
  { title: "ماجرهای جالب", desc: "پیرمرد وکیلی که به ماجرا می‌پرد", age: "۶+ سال", icon: "🚀", color: "from-blue-400 to-indigo-500" },
  { title: "سفر به ستارگان", desc: "کودک کوچک که می‌خواست ستاره باشد", age: "۴+ سال", icon: "🌟", color: "from-purple-400 to-pink-500" },
  { title: "جنگو و تیغه‌های بزرگ", desc: "ماجرای دوست نداری و دوست داشتن", age: "۵+ سال", icon: "🌴", color: "from-green-400 to-teal-500" },
];

export default function Stories() {
  return (
    <Section id="stories" title="داستان‌های جادویی" subtitle="📚 دنیای قصه">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stories.map((story, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, rotateY: 90 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.8 }}
            whileHover={{ y: -15, scale: 1.03 }}
            className="group relative bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br opacity-10 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-700" style={{ background: `linear-gradient(135deg, ${story.color.includes("amber") ? "#F59E0B" : story.color.includes("blue") ? "#3B82F6" : story.color.includes("purple") ? "#A855F7" : "#10B981"}, transparent)` }} />
            <motion.div
              className="text-6xl mb-4 text-center"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {story.icon}
            </motion.div>
            <div className="text-center">
              <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 text-pink-600 text-xs font-bold mb-3">
                {story.age}
              </span>
              <h3 className="text-xl font-bold font-baloo text-gray-800 mb-2">{story.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{story.desc}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 w-full py-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold cursor-pointer"
            >
              📖 بخوانید
            </motion.button>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
