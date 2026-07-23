"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const galleryItems = [
  { title: "نقاشی‌های رنگین", desc: "نقاشی‌های کودکانه شگفتیانگیز", icon: "🎨", color: "from-pink-400 to-purple-500" },
  { title: "ساخت اسباب‌بازی", desc: "دست‌سازهای کودکانه", icon: "🧸", color: "from-blue-400 to-cyan-500" },
  { title: "رقص و سرگرمی", desc: "فیلم‌های رقص سرگرمی", icon: "💃", color: "from-yellow-400 to-orange-500" },
  { title: "کارگاه‌ها", desc: "تصاویر کارگاه‌های هنری", icon: "🖼️", color: "from-green-400 to-teal-500" },
  { title: "بازی گروهی", desc: "خوشحالی در بازی‌های گروهی", icon: "🎮", color: "from-purple-400 to-indigo-500" },
  { title: "آموزش تعاملی", desc: "ثبت‌های آموزشی", icon: "📹", color: "from-red-400 to-rose-500" },
];

export default function Gallery() {
  return (
    <Section id="gallery" title="گالری خلاقیت" subtitle="🖼️ دنیای رنگ کودکان">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100"
          >
            <div className={`h-48 bg-gradient-to-br ${item.color} flex items-center justify-center relative overflow-hidden`}>
              <motion.div
                className="text-6xl relative z-10"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
              >
                {item.icon}
              </motion.div>
              <motion.div
                className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-white font-bold text-lg font-baloo">بزرگ‌نمایی</span>
              </motion.div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-baloo text-gray-800 group-hover:text-pink-600 transition-colors">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
