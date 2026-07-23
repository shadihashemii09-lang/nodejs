"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";

const services = [
  { title: "بازی‌های آموزشي", desc: "بازی‌های خلاقانه برای یادگیری مفاهیم اولیه", icon: "🎮", gradient: "from-pink-400 to-purple-500", color: "pink" },
  { title: "داستان‌های جالب", desc: "داستان‌های فارسی جذاب و آموزنده برای کودکان", icon: "📖", gradient: "from-blue-400 to-cyan-500", color: "blue" },
  { title: "نقاشی و رنگ‌آمیزی", desc: "کتاب‌های نقاشی آنلاین و رنگ‌آمیزی خلاقانه", icon: "🎨", gradient: "from-yellow-400 to-orange-500", color: "yellow" },
  { title: "آموزش خوشگل", desc: "فیلم‌های آموزشی جذاب به زبان ساده برای کودکان", icon: "📚", gradient: "from-green-400 to-teal-500", color: "green" },
  { title: "ویدیوهای سرگرمی", desc: "کارتون، انیمیشن و ویدیوهای سرگرمی کودک", icon: "🎬", gradient: "from-purple-400 to-pink-500", color: "purple" },
  { title: "گالری خلاقیت", desc: "اشتراک‌گذاری نقاشی‌ها و ساخت‌های کودکانه", icon: "🖼️", gradient: "from-indigo-400 to-blue-500", color: "blue" },
];

export default function Services() {
  return (
    <Section id="services" title="خدمات ما" subtitle="🌟 چطور به کودکان کمک می‌کنیم" backgroundColor="gradient">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <Card
            key={i}
            title={service.title}
            description={service.desc}
            icon={service.icon}
            gradient={service.gradient}
            glowColor={service.color}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold cursor-pointer"
            >
              بیشتر بخوانید →
            </motion.button>
          </Card>
        ))}
      </div>
    </Section>
  );
}
