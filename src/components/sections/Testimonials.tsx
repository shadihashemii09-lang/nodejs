"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";

const testimonials = [
  { name: "مریم م.", role: "مادر هانا", text: "کودک پلاس بهترین سایت آموزشی برای بچه من است. هانا عاشق بازی‌ها و داستان‌های این سایت شده.", rating: 5, avatar: "👩🏻" },
  { name: "علی ر.", role: "پدر آرش", text: "آرش با این سایت اعداد و حروف را به راحتی یاد گرفته و از همه لذت می‌برد. خیلی خوشحالم.", rating: 5, avatar: "👨🏻" },
  { name: "سارا ک.", role: "مادر سارا", text: "نقاشی‌ها و رنگ‌آمیزی‌ها فوق‌العاده هستند و سارا ساعت‌ها با سایت سرگرم می‌شود.", rating: 4, avatar: "👩🏼" },
  { name: "محمد ص.", role: "پدر محمد", text: "محمد در کمتر از یک ماه همه حروف فارسی را یاد گرفت. مرسی کودک پلاس!", rating: 5, avatar: "👨🏽" },
];

export default function Testimonials() {
  return (
    <Section id="testimonials" title="نظرات والدین" subtitle="💬 تجربه واقعی خانواده‌ها" backgroundColor="gradient">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {testimonials.map((testi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring" }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 relative border border-gray-100"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute -top-4 -right-4 text-4xl opacity-30">"</div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{testi.avatar}</span>
              <div>
                <h4 className="font-bold font-baloo text-gray-800">{testi.name}</h4>
                <p className="text-sm text-gray-500">{testi.role}</p>
              </div>
            </div>
            <div className="flex gap-1 mb-3">
              {Array.from({ length: testi.rating }).map((_, ri) => (
                <span key={ri} className="text-yellow-400 text-xl">⭐</span>
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed italic">"{testi.text}"</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
