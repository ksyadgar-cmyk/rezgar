// src/app/page.tsx
"use client";

import { motion, LazyMotion, domAnimation } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import SalonCard from "./components/SalonCard";
import AppointmentManager from "./components/AppointmentManager";
import { useState, useMemo, useCallback, useEffect } from "react";
import { Salon, Barber, Appointment, SearchFilters } from "./types";

// داده‌های استاتیک کامل - 6 آرایشگاه با اطلاعات دقیق
const STATIC_SALONS: Salon[] = [
  {
    id: "1",
    salonName: "آرایشگاه ایده‌آل",
    rating: 4.8,
    avatar: "/images/salons/salon-1.jpg",
    location: "مرکز شهر",
    address: "بوکان، خیابان امام، کوچه ۱۲",
    phone: "044-37234567",
    reviewCount: 127,
    barbers: [
      { 
        id: "samane1", 
        name: "سامان", 
        specialty: "مدل موی مردانه", 
        experience: "۵ سال",
        avatar: "/images/barbers/barber-1.jpg",
        phone: "09141234567",
        bio: "متخصص مدل‌های مدرن مردانه",
        services: ["کوتاهی مو", "اصلاح", "رنگ مو"],
        workingHours: {
          start: "09:00",
          end: "18:00",
          breakStart: "13:00",
          breakEnd: "14:00"
        },
        rating: 4.9
      },
      // ... سایر آرایشگران
    ]
  },
  // ... 5 آرایشگاه دیگر
];

export default function Home() {
  // State های اصلی برنامه
  const [expandedSalonId, setExpandedSalonId] = useState<string | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<{barber: Barber, salonName: string} | null>(null);
  const [showAppointmentManager, setShowAppointmentManager] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    location: '',
    selectedFilter: 'همه'
  });
  const [mounted, setMounted] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // اثر برای تشخیص mount شدن کامپوننت (برای انیمیشن‌ها)
  useEffect(() => {
    setMounted(true);
  }, []);

  // 📍 هندلر جستجو
  const handleSearch = useCallback((filters: SearchFilters): void => {
    setIsSearching(true);
    setSearchFilters(filters);
    setExpandedSalonId(null);
    
    // شبیه‌سازی تاخیر جستجو برای UX بهتر
    setTimeout(() => {
      setIsSearching(false);
    }, 300);
  }, []);

  // 📍 هندلر رزرو نوبت
  const handleReserve = useCallback((barber: Barber, salonName: string): void => {
    setSelectedBarber({ barber, salonName });
    setShowAppointmentManager(true);
  }, []);

  // 📍 هندلر باز و بسته کردن کارت آرایشگاه
  const handleSalonToggle = useCallback((salonId: string) => {
    setExpandedSalonId((prev) => (prev === salonId ? null : salonId));
  }, []);

  // 📍 هندلر ایجاد نوبت جدید
  const handleCreateAppointment = useCallback((appointmentData: Omit<Appointment, 'id' | 'status'>) => {
    console.log("ایجاد نوبت جدید:", appointmentData);
    
    // TODO: ارسال درخواست API به بک‌اند
    // await fetch('/api/appointments', { method: 'POST', body: JSON.stringify(appointmentData) })
    
    setShowAppointmentManager(false);
    setSelectedBarber(null);
    
    // نمایش پیام موفقیت
    alert(`✅ نوبت شما با موفقیت رزرو شد!\n\nآرایشگر: ${appointmentData.barberName}\nخدمات: ${appointmentData.serviceType}\nتاریخ: ${appointmentData.date}\nساعت: ${appointmentData.time}\n\nمنتظر تماس آرایشگر باشید.`);
  }, []);

  // 🔍 الگوریتم فیلتر کردن آرایشگاه‌ها
  const filteredSalons = useMemo(() => {
    let filtered = STATIC_SALONS;

    // فیلتر بر اساس عبارت جستجو
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase().trim();
      filtered = filtered.filter(salon => 
        salon.salonName.toLowerCase().includes(query) ||
        salon.location.toLowerCase().includes(query) ||
        salon.address.toLowerCase().includes(query) ||
        salon.barbers.some(barber => 
          barber.name.toLowerCase().includes(query) ||
          barber.specialty.toLowerCase().includes(query) ||
          barber.services.some(service => service.toLowerCase().includes(query))
        )
      );
    }

    // فیلتر بر اساس موقعیت مکانی
    if (searchFilters.location) {
      const location = searchFilters.location.toLowerCase().trim();
      filtered = filtered.filter(salon => 
        salon.location.toLowerCase().includes(location) ||
        salon.address.toLowerCase().includes(location)
      );
    }

    // فیلترهای پیشرفته
    if (searchFilters.selectedFilter && searchFilters.selectedFilter !== 'همه') {
      switch (searchFilters.selectedFilter) {
        case 'محبوب ترین':
          filtered = filtered.filter(salon => salon.rating >= 4.7);
          break;
        case 'آرایشگر مرد':
          filtered = filtered.filter(salon => 
            salon.barbers.some(barber => 
              barber.specialty.includes('مردانه') || 
              barber.specialty.includes('ریش') ||
              barber.specialty.includes('سبیل')
            )
          );
          break;
        case 'آرایشگر زن':
          filtered = filtered.filter(salon => 
            salon.barbers.some(barber => 
              barber.specialty.includes('زنانه') || 
              barber.specialty.includes('عروس') ||
              barber.specialty.includes('میکاپ')
            )
          );
          break;
        case 'قیمت مناسب':
          filtered = filtered.filter(salon => salon.rating >= 4.5);
          break;
        default:
          break;
      }
    }

    return filtered;
  }, [searchFilters]);

  // 📍 ریست کردن جستجو
  const handleResetSearch = useCallback(() => {
    setSearchFilters({ query: '', location: '', selectedFilter: 'همه' });
    setIsSearching(false);
  }, []);

  // 🌀 صفحه لودینگ قبل از mount شدن
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <motion.div
          className="flex flex-col items-center gap-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-20 h-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-white text-2xl"
            >
              ✂️
            </motion.div>
          </motion.div>
          <div className="text-center">
            <p className="text-gray-700 font-semibold text-lg mb-2">در حال بارگذاری...</p>
            <p className="text-gray-500 text-sm">آرایشگاه‌های اطراف شما</p>
          </div>
        </motion.div>
      </div>
    );
  }

  // 🎨 رندر اصلی
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
        <Header />
        
        <main className="pb-20">
          {/* بخش معرفی */}
          <section className="pt-24 pb-16">
            <Hero />
          </section>

          {/* بخش جستجو */}
          <section className="py-8 bg-white/50 backdrop-blur-sm">
            <div className="container mx-auto px-4">
              <motion.div
                className="max-w-4xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <SearchBar onSearch={handleSearch} />
                
                {/* وضعیت جستجو */}
                {(searchFilters.query || searchFilters.location || searchFilters.selectedFilter !== 'همه') && (
                  <motion.div
                    className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl shadow-lg border border-gray-200"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex-1 text-center sm:text-right">
                      <p className="text-gray-700 font-medium">
                        <span className="text-purple-600 font-bold">{filteredSalons.length}</span> نتیجه یافت شد
                        {(searchFilters.query || searchFilters.location || searchFilters.selectedFilter !== 'همه') && (
                          <span className="text-sm text-gray-500 block mt-1">
                            برای: 
                            {searchFilters.query && ` "${searchFilters.query}"`}
                            {searchFilters.location && ` در "${searchFilters.location}"`}
                            {searchFilters.selectedFilter !== 'همه' && ` فیلتر: "${searchFilters.selectedFilter}"`}
                          </span>
                        )}
                      </p>
                    </div>
                    
                    <motion.button
                      onClick={handleResetSearch}
                      className="px-6 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 active:scale-95 transition-all duration-200 border border-gray-300 flex items-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>🗑️</span>
                      حذف فیلترها
                    </motion.button>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </section>

          {/* بخش نمایش آرایشگاه‌ها */}
          <section className="py-12">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {/* هدر بخش */}
                <div className="text-center mb-12">
                  <motion.h2
                    className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {searchFilters.query || searchFilters.location || searchFilters.selectedFilter !== 'همه' 
                      ? "نتایج جستجو" 
                      : "بهترین آرایشگاه‌های بوکان"
                    }
                  </motion.h2>
                  <motion.p
                    className="text-gray-600 text-lg max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    {searchFilters.query || searchFilters.location || searchFilters.selectedFilter !== 'همه' 
                      ? "نتایج بر اساس جستجوی شما" 
                      : "انتخاب شده بر اساس امتیاز و رضایت مشتریان"
                    }
                  </motion.p>
                </div>

                {/* حالت لودینگ جستجو */}
                {isSearching && (
                  <motion.div
                    className="flex justify-center items-center py-12"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="flex flex-col items-center gap-4"
                      animate={{ 
                        y: [0, -10, 0]
                      }}
                      transition={{ 
                        duration: 1.5,
                        repeat: Infinity
                      }}
                    >
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="text-white text-2xl"
                        >
                          ✂️
                        </motion.div>
                      </div>
                      <p className="text-gray-600 font-medium">در حال جستجو...</p>
                    </motion.div>
                  </motion.div>
                )}

                {/* نتایج */}
                {!isSearching && (
                  <>
                    {filteredSalons.length === 0 ? (
                      <motion.div
                        className="text-center py-16 bg-white rounded-3xl shadow-xl border border-gray-200"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                      >
                        <motion.div
                          className="text-8xl mb-6"
                          animate={{ 
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            repeatType: "reverse"
                          }}
                        >
                          🔍
                        </motion.div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                          آرایشگاهی یافت نشد
                        </h3>
                        <p className="text-gray-600 max-w-md mx-auto mb-8 text-lg">
                          متأسفانه هیچ آرایشگاهی با معیارهای جستجوی شما مطابقت ندارد.
                          لطفاً فیلترها را تغییر دهید یا عبارت جستجوی دیگری را امتحان کنید.
                        </p>
                        <motion.button
                          onClick={handleResetSearch}
                          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 active:scale-95 transition-all duration-200 shadow-lg"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          نمایش همه آرایشگاه‌ها
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.div
                        className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
                        layout
                      >
                        {filteredSalons.map((salon, index) => (
                          <motion.div
                            key={salon.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ 
                              duration: 0.5, 
                              delay: index * 0.1,
                              type: "spring",
                              stiffness: 100,
                              damping: 15
                            }}
                            layout
                            className="hover:scale-[1.02] transition-transform duration-300"
                          >
                            <SalonCard
                              salon={salon}
                              isExpanded={expandedSalonId === salon.id}
                              onToggle={() => handleSalonToggle(salon.id)}
                              onReserve={handleReserve}
                            />
                          </motion.div>
                        ))}
                      </motion.div>
                    )}

                    {/* آمار و اطلاعات */}
                    {filteredSalons.length > 0 && (
                      <motion.div
                        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                      >
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-200">
                          <div className="text-2xl font-bold text-purple-600">{filteredSalons.length}</div>
                          <div className="text-gray-600 text-sm mt-2">تعداد سالن‌ها</div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-200">
                          <div className="text-2xl font-bold text-purple-600">
                            {filteredSalons.reduce((acc, salon) => acc + salon.barbers.length, 0)}
                          </div>
                          <div className="text-gray-600 text-sm mt-2">تعداد آرایشگران</div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-200">
                          <div className="text-2xl font-bold text-purple-600">
                            {(
                              filteredSalons.reduce((acc, salon) => acc + salon.rating, 0) / 
                              filteredSalons.length
                            ).toFixed(1)}
                          </div>
                          <div className="text-gray-600 text-sm mt-2">میانگین امتیاز</div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-200">
                          <div className="text-2xl font-bold text-purple-600">
                            {filteredSalons.reduce((acc, salon) => acc + (salon.reviewCount || 0), 0).toLocaleString()}
                          </div>
                          <div className="text-gray-600 text-sm mt-2">تعداد نظرات</div>
                        </div>
                      </motion.div>
                    )}
                  </>
                )}
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />

        {/* مودال مدیریت نوبت‌دهی */}
        <AppointmentManager
          isOpen={showAppointmentManager}
          onClose={() => {
            setShowAppointmentManager(false);
            setSelectedBarber(null);
          }}
          barber={selectedBarber?.barber}
          salonName={selectedBarber?.salonName || ''}
          onCreateAppointment={handleCreateAppointment}
        />

        {/* دکمه شناور برای موبایل */}
        <motion.button
          className="fixed bottom-6 left-6 z-40 md:hidden w-14 h-14 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleResetSearch}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <span className="text-xl">🔍</span>
        </motion.button>
      </div>
    </LazyMotion>
  );
}