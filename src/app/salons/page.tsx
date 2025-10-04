// src/app/salons/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, Star, Scissors, Sparkles, Clock } from "lucide-react";
import SearchBar from "../components/SearchBar";
import SalonCard from "../components/SalonCard";
import { Salon, Barber } from "../types";

// داده‌های نمونه با ساختار صحیح
const sampleSalons: Salon[] = [
  {
    id: "1",
    salonName: "آرایشگاه مدرن بوکان",
    location: "مرکز شهر",
    address: "بوکان، خیابان اصلی، پلاک ۱۲۳",
    rating: 4.8,
    phone: "۰۹۱۴۱۲۳۴۵۶۷",
    avatar: "/salon1.jpg",
    barbers: [
      {
        id: "1",
        name: "رضا محمدی",
        specialty: "اصلاح مردانه",
        rating: 4.9,
        experience: "۵ سال",
        services: ["اصلاح صورت", "کوتاهی مو", "رنگ مو"],
        avatar: "/barber1.jpg"
      },
      {
        id: "2",
        name: "امیر حسینی",
        specialty: "کوتاهی مو",
        rating: 4.7,
        experience: "۳ سال",
        services: ["کوتاهی مو", "مدل‌دهی", "بافت"],
        avatar: "/barber2.jpg"
      }
    ]
  },
  {
    id: "2",
    salonName: "سالن زیبایی وی‌آی‌پی",
    location: "منطقه ۲",
    address: "بوکان، بلوار آزادی، پلاک ۴۵",
    rating: 4.9,
    phone: "۰۹۱۴۷۶۵۴۳۲۱",
    avatar: "/salon2.jpg",
    barbers: [
      {
        id: "3",
        name: "مریم احمدی",
        specialty: "میکاپ عروس",
        rating: 4.8,
        experience: "۶ سال",
        services: ["میکاپ عروس", "آرایش روز", "ماسک صورت"],
        avatar: "/barber3.jpg"
      }
    ]
  },
  {
    id: "3",
    salonName: "آرایشگاه سنتی",
    location: "بازار قدیم",
    address: "بوکان، بازار قدیم، جنب مسجد",
    rating: 4.6,
    phone: "۰۹۱۴۱۲۳۴۵۶۸",
    avatar: "/salon3.jpg",
    barbers: [
      {
        id: "4",
        name: "محمد کریمی",
        specialty: "محاسن و سبیل",
        rating: 4.5,
        experience: "۸ سال",
        services: ["تراش ریش", "اصلاح سنتی", "حنا"],
        avatar: "/barber4.jpg"
      }
    ]
  }
];

// تایپ برای دسته‌بندی‌ها
interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  filter: (salon: Salon) => boolean;
}

export default function SalonsPage() {
  const [salons] = useState<Salon[]>(sampleSalons);
  const [filteredSalons, setFilteredSalons] = useState<Salon[]>(sampleSalons);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedSalon, setExpandedSalon] = useState<string | null>(null);
  const [searchFilters, setSearchFilters] = useState({
    query: "",
    location: "",
    selectedFilter: "همه"
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // دسته‌بندی‌ها با useMemo برای جلوگیری از تغییر در هر رندر
  const categories = useMemo((): Category[] => [
    { 
      id: "all", 
      name: "همه سالن‌ها", 
      icon: Users, 
      filter: () => true 
    },
    { 
      id: "women", 
      name: "آرایشگاه زنانه", 
      icon: Sparkles, 
      filter: (salon) => salon.barbers.some(barber => 
        barber.specialty.includes("عروس") || 
        barber.specialty.includes("میکاپ") ||
        barber.services.some(service => 
          service.includes("عروس") || service.includes("میکاپ")
        )
      )
    },
    { 
      id: "men", 
      name: "آرایشگاه مردانه", 
      icon: Scissors, 
      filter: (salon) => salon.barbers.some(barber => 
        barber.specialty.includes("مدل") || 
        barber.specialty.includes("اصلاح") ||
        barber.services.some(service => 
          service.includes("ریش") || service.includes("اصلاح")
        )
      )
    },
    { 
      id: "popular", 
      name: "محبوب‌ترین‌ها", 
      icon: Star, 
      filter: (salon) => salon.rating >= 4.7 
    }
  ], []);

  // فیلتر کردن سالن‌ها
  useEffect(() => {
    let filtered = salons;

    // فیلتر بر اساس دسته‌بندی
    const selectedCategoryObj = categories.find(cat => cat.id === selectedCategory);
    if (selectedCategoryObj) {
      filtered = filtered.filter(selectedCategoryObj.filter);
    }

    // فیلتر بر اساس جستجو
    if (searchFilters.query) {
      filtered = filtered.filter(salon =>
        salon.salonName.toLowerCase().includes(searchFilters.query.toLowerCase()) ||
        salon.barbers.some(barber => 
          barber.name.toLowerCase().includes(searchFilters.query.toLowerCase()) ||
          barber.specialty.toLowerCase().includes(searchFilters.query.toLowerCase()) ||
          barber.services.some(service => 
            service.toLowerCase().includes(searchFilters.query.toLowerCase())
          )
        )
      );
    }

    // فیلتر بر اساس موقعیت
    if (searchFilters.location) {
      filtered = filtered.filter(salon =>
        salon.location.toLowerCase().includes(searchFilters.location.toLowerCase()) ||
        (salon.address && salon.address.toLowerCase().includes(searchFilters.location.toLowerCase()))
      );
    }

    setFilteredSalons(filtered);
  }, [salons, selectedCategory, searchFilters, categories]);

  const handleSearch = (filters: { query: string; location: string; selectedFilter: string }) => {
    setSearchFilters(filters);
  };

  const handleToggleSalon = (salonId: string): void => {
    setExpandedSalon(expandedSalon === salonId ? null : salonId);
  };

  const handleReserve = (barber: Barber, salonName: string): void => {
    console.log(`رزرو نوبت برای ${barber.name} در سالن ${salonName}`);
    // اینجا می‌توانید کاربر را به صفحه رزرو هدایت کنید
    alert(`در حال انتقال به صفحه رزرو برای ${barber.name}...`);
  };

  // محاسبه آمار
  const totalSalons = salons.length;
  const totalBarbers = salons.reduce((acc, salon) => acc + salon.barbers.length, 0);
  const averageRating = salons.reduce((acc, salon) => acc + salon.rating, 0) / salons.length;
  const womenSalons = salons.filter(categories[1].filter).length;
  const menSalons = salons.filter(categories[2].filter).length;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 pt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white rounded-2xl shadow-lg p-6 h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 pt-16">
      {/* هدر */}
      <div className="relative bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-12 sm:py-16 md:py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 text-center relative">
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            بهترین سالن‌های آرایش
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg md:text-xl opacity-95 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            با مجرب‌ترین آرایشگران و مدرن‌ترین خدمات در خدمت شما هستیم
          </motion.p>
        </div>
      </div>

      {/* نوار جستجو */}
      <div className="container mx-auto px-3 sm:px-4 -mt-8 sm:-mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <SearchBar onSearch={handleSearch} />
        </motion.div>
      </div>

      {/* دسته‌بندی‌ها */}
      <div className="container mx-auto px-3 sm:px-4 py-8 sm:py-12">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {categories.map((category) => {
            const IconComponent = category.icon;
            const salonsCount = salons.filter(category.filter).length;
            
            return (
              <motion.div
                key={category.id}
                className={`p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-white shadow-xl border-2 border-purple-500 transform scale-105"
                    : "bg-white/90 shadow-lg border border-gray-200 hover:shadow-xl"
                }`}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                    <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${
                      selectedCategory === category.id
                        ? "bg-purple-100 text-purple-600"
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-gray-800 text-sm sm:text-base md:text-lg truncate">
                        {category.name}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm mt-0.5 sm:mt-1">
                        {salonsCount} سالن
                      </p>
                    </div>
                  </div>
                  {selectedCategory === category.id && (
                    <motion.div
                      className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-600 rounded-full flex-shrink-0 ml-2"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* آمار و اطلاعات */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center border border-purple-200 shadow-lg">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">{totalSalons}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">سالن فعال</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center border border-purple-200 shadow-lg">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">{totalBarbers}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">آرایشگر</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center border border-purple-200 shadow-lg">
            <div className="flex items-center justify-center gap-1">
              <Star className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-yellow-500 fill-yellow-500" />
              <span className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">
                {averageRating.toFixed(1)}
              </span>
            </div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">میانگین امتیاز</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center border border-purple-200 shadow-lg">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">{womenSalons}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">سالن زنانه</div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center border border-purple-200 shadow-lg">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-purple-600">{menSalons}</div>
            <div className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2">سالن مردانه</div>
          </div>
        </motion.div>

        {/* لیست سالن‌ها */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-3 sm:gap-4">
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 truncate">
                {categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
                {filteredSalons.length} سالن پیدا شد
              </p>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 bg-white/80 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full whitespace-nowrap">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              <span>همه سالن‌ها تا ۲۰:۰۰ فعال هستند</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {filteredSalons.length > 0 ? (
              <motion.div
                key="salons-list"
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {filteredSalons.map((salon, index) => (
                  <motion.div
                    key={salon.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <SalonCard
                      salon={salon}
                      isExpanded={expandedSalon === salon.id}
                      onToggle={() => handleToggleSalon(salon.id)}
                      onReserve={handleReserve}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="no-results"
                className="text-center py-12 sm:py-16 md:py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 bg-purple-100 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-purple-500" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-700 mb-3 sm:mb-4">
                  سالنی یافت نشد
                </h3>
                <p className="text-gray-500 max-w-md mx-auto leading-relaxed text-sm sm:text-base">
                  متأسفانه هیچ سالنی با معیارهای جستجوی شما مطابقت ندارد.
                  لطفاً فیلترها را تغییر دهید یا عبارت جستجوی خود را اصلاح کنید.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchFilters({ query: "", location: "", selectedFilter: "همه" });
                  }}
                  className="mt-4 sm:mt-6 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-lg sm:rounded-xl font-medium hover:bg-purple-700 transition-colors text-sm sm:text-base"
                >
                  حذف فیلترها
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}