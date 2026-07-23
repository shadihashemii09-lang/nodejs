import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "کودک پلاس | دنیای جادویی آموزش و سرگرمی کودکان",
  description: "وب‌سایت آموزشی و سرگرمی کودک با بازی‌های آموزشی، داستان‌های جذاب، نقاشی، ویدیوها و آموزش‌های متفاوت برای کودکان ایرانی",
  keywords: "کودک, آموزش, بازی, داستان, کودک ایرانی, کودک پلاس, فارسی",
  authors: [{ name: "Koodak Plus" }],
  openGraph: {
    title: "کودک پلاس | دنیای جادویی کودکان",
    description: "وب‌سایت آموزشی و سرگرمی کودک",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col font-sans custom-scrollbar">
        {children}
      </body>
    </html>
  );
}
