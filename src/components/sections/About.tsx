"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

export default function About() {
  return (
    <Section id="about" title="درباره ما" subtitle="✨ معرفی سایت">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "ایده‌آل بچه‌ها",
            description:
              "ما بهترین تجربه آموزشی و سرگرمی را برای کودکان و نوجوانان فراهم می‌کنیم. با بازی‌های خلاقانه، داستان‌های چشمگیر و آموزش‌های تعاملی، دنیای دانش را به سرگرمی تبدیل می‌کنیم.",
            icon: "🎯",
            gradient: "from-pink-400 to-rose-500",
          },
          {
            title: "امتحان شده و تأیید شده",
            description:
               "تمام محتوای سایت توسط متخصصان آموزش و روانشناسی کودک بررسی و تأیید شده است. والدین می‌توانند با خیال راحت کودکان را به دنیای معرفت و شادمانی بفرستند.",
            icon: "✅",
            gradient: "from-blue-400 to-cyan-500",
          },
          {
            title: "یادگیری از طریق بازی",
            description:
              "ما به کودکان یاد می‌دهیم که یادگیری خسته‌کننده نیست. با بازی‌های آموزشی، نقاشی، موسیقی و داستان، آموزش را تجربه‌ای شاد و ماندگار می‌کنیم.",
            icon: "🧠",
            gradient: "from-purple-400 to-indigo-500",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.2, duration: 0.7, ease: "easeOut" }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="about-card group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-20 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-700" style={{ background: `linear-gradient(135deg, ${item.gradient.includes("pink") ? "#FF6EC7" : item.gradient.includes("blue") ? "#58CCFF" : "#9B5DE5"}, transparent)` }} />
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold font-baloo text-gray-800 mb-3">{item.title}</h3>
            <p className="text-gray-600 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
