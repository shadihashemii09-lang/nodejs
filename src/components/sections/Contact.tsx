"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("پیام شما با موفقیت ارسال شد! 🙏");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Section id="contact" title="تماس با ما" subtitle="📬 در تماس باشید" backgroundColor="dark">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h3 className="text-3xl font-bold font-baloo text-white mb-6">با ما در تماس باشید</h3>
          {[
            { icon: "📍", title: "آدرس", desc: "تهران، خیابان ولیعصر، پلاک ۱۲۳" },
            { icon: "📞", title: "تلفن", desc: "۰۲۱-۱۲۳۴۵۶۷۸" },
            { icon: "✉️", title: "ایمیل", desc: "info@koodak-plus.ir" },
            { icon: "🕐", title: "ساعات کاری", desc: "شنبه تا چهارشنبه: ۹ صبح تا ۶ بعدازظهر" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all"
            >
              <span className="text-3xl">{item.icon}</span>
              <div>
                <h4 className="font-bold font-baloo text-white">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: "name", type: "text", placeholder: "نام و نام خانوادگی", icon: "👤" },
              { name: "email", type: "email", placeholder: "ایمیل شما", icon: "✉️" },
              { name: "subject", type: "text", placeholder: "موضوع پیام", icon: "📝" },
            ].map((field) => (
              <motion.div key={field.name} whileFocus={{ scale: 1.02 }} className="relative">
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xl">{field.icon}</span>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full px-12 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 transition-all text-base"
                  required
                />
              </motion.div>
            ))}
            <motion.div className="relative">
              <span className="absolute right-3 top-4 text-xl">📝</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="پیام شما..."
                rows={4}
                className="w-full px-12 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 transition-all text-base resize-none"
                required
              />
            </motion.div>
            <Button variant="primary" gradient="from-pink-500 to-purple-600" fullWidth size="lg">
              📩 ارسال پیام
            </Button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
