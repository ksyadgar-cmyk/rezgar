// src/components/Footer.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Phone, 
  MapPin, 
  Mail, 
  Instagram,
  MessageSquare,
  Clock,
  Shield,
  Heart
} from "lucide-react";
import { useState } from "react";

interface FooterLink {
  name: string;
  href: string;
  icon?: React.ReactNode;
}

const Footer: React.FC = () => {
  const currentYear: number = new Date().getFullYear();
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const footerLinks: Record<string, FooterLink[]> = {
    خدمات: [
      { name: "رزرو نوبت آنلاین", href: "/booking", icon: "📅" },
      { name: "آرایشگاه‌ها", href: "/salons", icon: "💈" },
      { name: "آرایشگران", href: "/barbers", icon: "✂️" },
      { name: "قیمت‌ها", href: "/pricing", icon: "💰" },
      { name: "خدمات ویژه", href: "/premium", icon: "⭐" },
    ],
    راهنما: [
      { name: "سوالات متداول", href: "/faq", icon: "❓" },
      { name: "راهنمای استفاده", href: "/guide", icon: "📖" },
      { name: "شرایط استفاده", href: "/terms", icon: "📝" },
      { name: "حریم خصوصی", href: "/privacy", icon: "🔒" },
      { name: "قوانین", href: "/rules", icon: "⚖️" },
    ],
    ارتباط: [
      { name: "تماس با ما", href: "/contact", icon: "📞" },
      { name: "درباره ما", href: "/about", icon: "👥" },
      { name: "همکاری با ما", href: "/careers", icon: "🤝" },
      { name: "پشتیبانی", href: "/support", icon: "💬" },
      { name: "ثبت آرایشگاه", href: "/register-salon", icon: "🏪" },
    ],
  };

  const copyToClipboard = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
      } else {
        setPhoneCopied(true);
        setTimeout(() => setPhoneCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white relative overflow-hidden">
      {/* افکت زمینه */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {/* درباره ما */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <motion.div
              className="flex items-center gap-3 mb-4"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">✂️</span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                بوکان‌کات
              </h3>
            </motion.div>
            
            <p className="text-gray-300 mb-6 leading-relaxed text-base">
              اولین پلتفرم تخصصی رزرو نوبت آرایشگاه‌های مردانه در بوکان. 
              با بهترین آرایشگران شهر آشنا شوید و به راحتی نوبت رزرو کنید.
            </p>
            
            {/* ویژگی‌ها */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-5 h-5 text-green-400" />
                <span className="text-sm">۲۴ ساعته، ۷ روز هفته</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Shield className="w-5 h-5 text-blue-400" />
                <span className="text-sm">پشتیبانی و تضمین کیفیت</span>
              </div>
            </div>
            
            {/* شبکه‌های اجتماعی */}
            <div className="flex gap-3">
              <motion.a
                href="https://instagram.com/bokancut"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                whileHover={{ 
                  scale: 1.1, 
                  y: -2,
                  boxShadow: "0 10px 25px -5px rgba(236, 72, 153, 0.4)"
                }}
                whileTap={{ scale: 0.9 }}
                aria-label="اینستاگرام بوکان‌کات"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              
              <motion.a
                href="https://t.me/bokancut"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
                whileHover={{ 
                  scale: 1.1, 
                  y: -2,
                  boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)"
                }}
                whileTap={{ scale: 0.9 }}
                aria-label="تلگرام بوکان‌کات"
              >
                <MessageSquare className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>

          {/* لینک‌های فوتر */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <h4 className="font-bold text-lg mb-4 text-white flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full" />
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link: FooterLink) => (
                  <li key={link.name}>
                    <motion.div whileHover={{ x: 5 }}>
                      <Link
                        href={link.href}
                        className="text-gray-300 hover:text-white transition-all duration-300 text-sm flex items-center gap-2 group py-1"
                      >
                        <span className="text-base opacity-70 group-hover:opacity-100 transition-opacity">
                          {link.icon}
                        </span>
                        <span className="border-b border-transparent group-hover:border-purple-400 transition-all">
                          {link.name}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* اطلاعات تماس */}
        <motion.div
          className="border-t border-white/20 pt-8 lg:pt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <motion.div 
              className="flex items-center gap-3 text-gray-300 justify-center md:justify-start group cursor-pointer p-3 rounded-lg hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.02 }}
              onClick={() => copyToClipboard('09146332236', 'phone')}
            >
              <div className="p-2 bg-green-500/20 rounded-lg">
                <Phone className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <span className="font-medium text-white">تلفن پشتیبانی</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-300">09146332236</span>
                  {phoneCopied && (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-green-400 bg-green-400/20 px-2 py-1 rounded"
                    >
                      کپی شد!
                    </motion.span>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 text-gray-300 justify-center md:justify-start group cursor-pointer p-3 rounded-lg hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.02 }}
              onClick={() => copyToClipboard('rezgarkakehsour@gmail.com', 'email')}
            >
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1">
                <span className="font-medium text-white">ایمیل</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-300 text-sm">rezgarkakehsour@gmail.com</span>
                  {emailCopied && (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-green-400 bg-green-400/20 px-2 py-1 rounded"
                    >
                      کپی شد!
                    </motion.span>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 text-gray-300 justify-center md:justify-start p-3 rounded-lg hover:bg-white/5 transition-all"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-2 bg-purple-500/20 rounded-lg">
                <MapPin className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <span className="font-medium text-white">آدرس</span>
                <div className="mt-1">
                  <span className="text-gray-300">بوکان، استان آذربایجان غربی</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* کپی رایت */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container mx-auto px-4 py-6">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <p>© {currentYear} بوکان‌کات. تمام حقوق محفوظ است.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <p>ساخته شده با عشق برای مردم شریف بوکان</p>
            </div>
            
            <div className="flex items-center gap-4 text-xs">
              <Link href="/privacy" className="hover:text-white transition-colors">
                حریم خصوصی
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                شرایط استفاده
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;