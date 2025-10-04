// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { Calendar, Star, Users, Scissors, Sparkles, Clock } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import QuickBooking from "./QuickBooking";

const images = [
  "/images/hero/barbershop-1.jpg",
  "/images/hero/barbershop-2.jpg", 
  "/images/hero/barbershop-3.jpg",
  "/images/hero/barbershop-4.jpg",
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [showQuickBooking, setShowQuickBooking] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // تغییر خودکار اسلاید هر 4 ثانیه
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-100 pt-16">
        {/* بک‌گراند دکوراتیو */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-10 left-4 sm:top-20 sm:left-20 w-48 h-48 sm:w-72 sm:h-72 bg-purple-300 rounded-full blur-2xl sm:blur-3xl" />
          <div className="absolute bottom-10 right-4 sm:bottom-20 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-indigo-300 rounded-full blur-2xl sm:blur-3xl" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 bg-pink-200 rounded-full blur-2xl" />
        </div>

        {/* افکت‌های شناور */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 sm:top-32 sm:left-32 text-4xl opacity-10"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            ✂️
          </motion.div>
          <motion.div
            className="absolute bottom-32 right-10 sm:bottom-40 sm:right-32 text-3xl opacity-10"
            animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            💈
          </motion.div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* متن سمت راست */}
            <motion.div
              className="text-center lg:text-right order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-md rounded-full shadow-md mb-4 sm:mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-xs sm:text-sm font-medium text-gray-700">
                  شماره ۱ در خدمات آرایشگاهی بوکان
                </span>
              </motion.div>

             <motion.h1
             className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 sm:mb-6 text-gray-900"
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
>
             <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent block">
                بهترین تجربه
             </span>
             <span className="text-gray-800 block mt-2">
              آرایشگاه‌های <span className="text-purple-500">بوکان</span>
             </span>
            </motion.h1>

              <motion.p
                className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 md:mb-10 leading-relaxed font-medium max-w-2xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                با <span className="text-purple-600 font-semibold">حرفه‌ای‌ترین آرایشگران</span> بوکان آشنا شوید و 
                <span className="text-indigo-600 font-semibold"> به راحتی نوبت آنلاین رزرو کنید</span>
              </motion.p>

              {/* آمارها */}
              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8 md:mb-10 max-w-md mx-auto lg:mx-0 lg:max-w-none"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <div className="flex flex-col items-center lg:items-start p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-md shadow-md border border-white/50">
                  <Users className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mb-2" />
                  <span className="font-bold text-lg sm:text-xl text-gray-900">۱۲۰+</span>
                  <span className="text-xs sm:text-sm text-gray-600 mt-1">آرایشگر فعال</span>
                </div>
                
                <div className="flex flex-col items-center lg:items-start p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-md shadow-md border border-white/50">
                  <Star className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500 fill-yellow-500 mb-2" />
                  <span className="font-bold text-lg sm:text-xl text-gray-900">۴.۹</span>
                  <span className="text-xs sm:text-sm text-gray-600 mt-1">امتیاز کاربران</span>
                </div>
                
                <div className="flex flex-col items-center lg:items-start p-3 sm:p-4 rounded-2xl bg-white/80 backdrop-blur-md shadow-md border border-white/50 col-span-2 sm:col-span-1">
                  <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mb-2" />
                  <span className="font-bold text-lg sm:text-xl text-gray-900">۲۴/۷</span>
                  <span className="text-xs sm:text-sm text-gray-600 mt-1">پشتیبانی</span>
                </div>
              </motion.div>

              {/* دکمه‌ها */}
              <motion.div
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <motion.button
                  onClick={() => setShowQuickBooking(true)}
                  className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl transition-all flex items-center gap-2 sm:gap-3 justify-center text-sm sm:text-base w-full sm:w-auto"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Calendar className="w-5 h-5" />
                  <span>رزرو فوری نوبت</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </motion.button>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/salons"
                    className="group border-2 border-purple-600 text-purple-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-purple-600 hover:text-white transition-all flex items-center gap-2 sm:gap-3 justify-center text-sm sm:text-base w-full sm:w-auto"
                  >
                    <Scissors className="w-5 h-5" />
                    <span>مشاهده آرایشگاه‌ها</span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* ویژگی‌های اضافی */}
              <motion.div
                className="mt-6 sm:mt-8 flex flex-wrap justify-center lg:justify-start gap-4 text-xs sm:text-sm text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>تضمین بهترین قیمت</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>پشتیبانی فوری</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span>رزرو آنی</span>
                </div>
              </motion.div>
            </motion.div>

            {/* اسلایدر تصاویر */}
            <motion.div
              className="relative order-1 lg:order-2 mb-6 sm:mb-0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative w-full max-w-sm sm:max-w-md mx-auto overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl h-64 sm:h-80 md:h-96 lg:h-[420px] group">
                {images.map((src, index) => (
                  <motion.div
                    key={index}
                    className={`absolute top-0 left-0 w-full h-full rounded-2xl sm:rounded-3xl transition-opacity duration-1000 ${
                      index === current ? "opacity-100" : "opacity-0"
                    }`}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ 
                      opacity: index === current ? 1 : 0,
                      scale: index === current ? 1 : 1.1
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    {/* جایگزین تصاویر واقعی با گرادینت */}
                    <div className={`w-full h-full rounded-2xl sm:rounded-3xl ${
                      index === 0 ? "bg-gradient-to-br from-purple-500 to-pink-500" :
                      index === 1 ? "bg-gradient-to-br from-blue-500 to-cyan-500" :
                      index === 2 ? "bg-gradient-to-br from-amber-500 to-orange-500" :
                      "bg-gradient-to-br from-green-500 to-emerald-500"
                    } flex items-center justify-center`}>
                      <div className="text-white text-center p-8">
                        <Scissors className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 opacity-80" />
                        <h3 className="text-xl sm:text-2xl font-bold mb-2">
                          {index === 0 ? "آرایشگاه مدرن" :
                           index === 1 ? "خدمات حرفه‌ای" :
                           index === 2 ? "محیط لوکس" : "تیم متخصص"}
                        </h3>
                        <p className="text-sm sm:text-base opacity-90">
                          {index === 0 ? "بهترین تجربه آرایشگاهی" :
                           index === 1 ? "با جدیدترین متدها" :
                           index === 2 ? "فضایی دلباز و آرام" : "آرایشگران با تجربه"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* دکمه‌های کنترل اسلایدر */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
                >
                  ←
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
                >
                  →
                </button>
              </div>

              {/* نقاط پایین اسلایدر */}
              <div className="flex justify-center gap-2 mt-4 sm:mt-6">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                      index === current 
                        ? "bg-purple-600 scale-125" 
                        : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* کامپوننت رزرو فوری */}
      <QuickBooking 
        isOpen={showQuickBooking} 
        onClose={() => setShowQuickBooking(false)} 
      />
    </>
  );
};

export default Hero;