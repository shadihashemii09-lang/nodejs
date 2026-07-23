"use client";

import { motion } from "framer-motion";
import { useState } from "react";import Section from "@/components/ui/Section";

const faqs = [
  { q: "کودک پلاس برای چه سنی مناسب است؟", a: "کودک پلاس برای کودکان ۳ تا ۱۲ سال طراحی شده است و محتوای متناسب با هر گروه سنی ارائه می‌دهد.", icon: "🎂" },
  { q: "آیا استفاده از کودک پلاس رایگان است؟", a: "بله، بخش‌های زیادی از سایت کاملاً رایگان است و برای دسترسی به محتوای ویژه اپلیکیشن ما موجود است.", icon: "🎁" },
  { q: "چگونه از دانش‌آموزان محافظت می‌کنید؟", a: "تمام محتوا بررسی می‌شود، لینک‌های خارجی حذف می‌شود و نظارت والدین فعال است.", icon: "🛡️" },
  { q: "آیاOffline می‌توان از کودک پلاس استفاده کرد؟", a: "برای استفاده آفلاین باید اپلیکیشن موبایل را دانلود کنید. وب‌سایت نیاز به اینترنت دارد.", icon: "📱" },
  { q: "چگونه می‌توان با Childhood پلاس همکاری کرد؟", a: "می‌توانید با ایمیل team@koodak-plus.ir با ما در تماس باشید.", icon: "💌" },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" title="سوالات متداول" subtitle="❓ پاسخ به پرسش‌های شما" backgroundColor="light">
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
          >
            <motion.button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-6 py-5 flex items-center justify-between text-right cursor-pointer"
              whileHover={{ backgroundColor: "rgba(255, 110, 199, 0.05)" }}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{faq.icon}</span>
                <span className="text-lg font-bold font-baloo text-gray-800">{faq.q}</span>
              </div>
              <motion.span
                className="text-2xl text-pink-500"
                animate={{ rotate: openIndex === i ? 180 : 0 }}
              >
                ▼
              </motion.span>
            </motion.button>
            <AnimateAnswers isOpen={openIndex === i}>
              <p className="px-6 pb-5 text-gray-600 text-base leading-relaxed pr-14">{faq.a}</p>
            </AnimateAnswers>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function AnimateAnswers({ children, isOpen }: { children: React.ReactNode; isOpen: boolean }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      {children}
    </motion.div>
  );
}
