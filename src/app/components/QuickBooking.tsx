// components/QuickBooking.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Scissors, User } from "lucide-react";
import { useState, useEffect } from "react";

interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  lastVisit: string;
}

interface QuickBookingProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuickBooking: React.FC<QuickBookingProps> = ({ isOpen, onClose }) => {
  const [selectedBarber, setSelectedBarber] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // داده‌های نمونه - آرایشگرهای قبلی کاربر
  const previousBarbers: Barber[] = [
    {
      id: "1",
      name: "رضا محمدی",
      specialty: "اصلاح مردانه",
      rating: 4.9,
      lastVisit: "۱۴۰۲/۱۰/۱۵"
    },
    {
      id: "2",
      name: "امیر حسینی",
      specialty: "کوتاهی مو",
      rating: 4.8,
      lastVisit: "۱۴۰۲/۱۰/۱۰"
    },
    {
      id: "3",
      name: "محمد کریمی",
      specialty: "محاسن و سبیل",
      rating: 4.7,
      lastVisit: "۱۴۰۲/۰۹/۲۸"
    }
  ];

  // زمان‌های موجود
  const availableTimes = [
    "۰۸:۰۰", "۰۹:۰۰", "۱۰:۰۰", "۱۱:۰۰", "۱۴:۰۰", "۱۵:۰۰", "۱۶:۰۰", "۱۷:۰۰"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBarber || !selectedTime) return;
    
    setIsSubmitting(true);
    
    // شبیه‌سازی ارسال درخواست
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    onClose();
  };

  // جلوگیری از اسکرول بدنه هنگام باز بودن مودال
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
            onClick={onClose}
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-2 sm:p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ 
                type: "spring", 
                damping: 25, 
                stiffness: 300 
              }}
              className="w-full max-w-sm sm:max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 sm:p-6 relative">
                <button
                  onClick={onClose}
                  className="absolute left-3 sm:left-4 top-3 sm:top-4 text-white/80 hover:text-white transition-colors z-10 p-1"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
                
                <div className="text-center text-white pt-2">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <Calendar className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">رزرو فوری نوبت</h2>
                  <p className="text-white/80 text-xs sm:text-sm">از بین آرایشگرهای قبلی خود انتخاب کنید</p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                {/* آرایشگرهای قبلی */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2 sm:mb-3 flex items-center gap-1 sm:gap-2">
                    <User className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
                    آرایشگر قبلی من
                  </label>
                  <div className="space-y-2 sm:space-y-3 max-h-40 sm:max-h-48 overflow-y-auto">
                    {previousBarbers.map((barber) => (
                      <motion.div
                        key={barber.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-3 sm:p-4 border-2 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                          selectedBarber === barber.id
                            ? "border-purple-500 bg-purple-50"
                            : "border-gray-200 hover:border-purple-300"
                        }`}
                        onClick={() => setSelectedBarber(barber.id)}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-bold flex-shrink-0">
                              {barber.name.split(' ')[0].charAt(0)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{barber.name}</h3>
                              <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 truncate">
                                <Scissors className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                                <span className="truncate">{barber.specialty}</span>
                              </p>
                            </div>
                          </div>
                          <div className="text-left flex-shrink-0">
                            <div className="flex items-center gap-1 text-xs sm:text-sm text-yellow-600">
                              <span>★</span>
                              <span>{barber.rating}</span>
                            </div>
                            <p className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
                              آخرین مراجعه: {barber.lastVisit}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* انتخاب زمان */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-2 sm:mb-3 flex items-center gap-1 sm:gap-2">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
                    زمان مورد نظر
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 sm:gap-2">
                    {availableTimes.map((time) => (
                      <motion.button
                        key={time}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-2 sm:p-3 rounded-lg sm:rounded-xl border-2 text-xs sm:text-sm font-medium transition-all ${
                          selectedTime === time
                            ? "border-purple-500 bg-purple-500 text-white"
                            : "border-gray-200 text-gray-700 hover:border-purple-300"
                        }`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* دکمه‌ها */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-3 sm:pt-4">
                  <motion.button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2.5 sm:py-3 px-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-sm sm:text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    انصراف
                  </motion.button>
                  
                  <motion.button
                    type="submit"
                    disabled={!selectedBarber || !selectedTime || isSubmitting}
                    className="flex-1 py-2.5 sm:py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm sm:text-base"
                    whileHover={{ scale: isSubmitting || !selectedBarber || !selectedTime ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span className="text-xs sm:text-sm">در حال رزرو...</span>
                      </div>
                    ) : (
                      "تأیید و رزرو"
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuickBooking;