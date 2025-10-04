// src/components/Header.tsx

"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import { 
  Menu, 
  X, 
  Scissors, 
  Sparkles, 
  User, 
  Calendar, 
  Clock,
  ChevronDown,
  CheckCircle,
  AlertCircle,
  Home,
  Info,
  Phone,
  LogOut,
  Settings,
  Users
} from "lucide-react"; // LogIn و MapPin حذف شدند
import Link from "next/link";
import { usePathname } from "next/navigation";

// انواع داده‌ها
interface Appointment {
  id: string;
  barberName: string;
  serviceType: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  salonName: string;
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isAppointmentsOpen, setIsAppointmentsOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [customerLoggedIn] = useState<boolean>(false); // تغییر به false برای تست
  const [customerName] = useState<string>("رضا محمدی");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [mounted, setMounted] = useState<boolean>(false);
  
  const pathname = usePathname();

  // رفع مشکل hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const sampleAppointments: Appointment[] = [
      {
        id: "1",
        barberName: "علی کریمی",
        serviceType: "کوتاهی مو",
        date: "2024-01-20",
        time: "10:00",
        status: "confirmed",
        salonName: "آرایشگاه مدرن بوکان"
      },
      {
        id: "2",
        barberName: "مریم احمدی",
        serviceType: "رنگ مو",
        date: "2024-01-22",
        time: "14:30",
        status: "pending",
        salonName: "آرایشگاه وی‌آی‌پی"
      }
    ];
    setAppointments(sampleAppointments);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const handleScrollClose = () => {
      if (isAppointmentsOpen) {
        setIsAppointmentsOpen(false);
      }
      if (isProfileOpen) {
        setIsProfileOpen(false);
      }
    };

    window.addEventListener("scroll", handleScrollClose, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollClose);
  }, [isAppointmentsOpen, isProfileOpen, mounted]);

  // نوبت‌های آینده
  const upcomingAppointments = appointments.filter(apt => 
    apt.status === "confirmed" || apt.status === "pending"
  );

  // هندلرهای بهینه‌شده
  const handleMenuToggle = useCallback(() => {
    setIsMenuOpen(prev => !prev);
    setIsAppointmentsOpen(false);
    setIsProfileOpen(false);
  }, []);

  const handleAppointmentsToggle = useCallback(() => {
    setIsAppointmentsOpen(prev => !prev);
    setIsProfileOpen(false);
  }, []);

  const handleProfileToggle = useCallback(() => {
    setIsProfileOpen(prev => !prev);
    setIsAppointmentsOpen(false);
  }, []);

  const handleCloseAll = useCallback(() => {
    setIsMenuOpen(false);
    setIsAppointmentsOpen(false);
    setIsProfileOpen(false);
  }, []);

  // فرمت تاریخ شمسی ساده
  const formatPersianDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fa-IR');
  };

  // جلوگیری از hydration mismatch
  if (!mounted) {
    return (
      <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-xl shadow-lg border-b border-purple-100 h-16" />
    );
  }

  return (
    <LazyMotion features={domAnimation}>
      <motion.header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-purple-100"
            : "bg-white/95 backdrop-blur-md border-b border-purple-50"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        {/* افکت دکوراتیو */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-600" />
        
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* لوگو */}
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-200">
                  <Scissors className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <motion.div
                    className="absolute -top-1 -right-1"
                    animate={{ 
                      rotate: [0, 180],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3,
                      repeatType: "reverse"
                    }}
                  >
                    <Sparkles className="w-2 h-2 sm:w-3 sm:h-3 text-yellow-400" fill="currentColor" />
                  </motion.div>
                </div>
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                  بوکان‌کات
                </span>
                <span className="text-[9px] sm:text-[10px] text-gray-500 -mt-0.5">آرایشگاه‌های بوکان</span>
              </div>
            </Link>

            {/* بخش دکمه‌های کاربری */}
            <div className="flex items-center gap-1 sm:gap-2">
              {/* کشویی نوبت‌های من */}
              {customerLoggedIn && (
                <div className="relative hidden sm:block">
                  <motion.button
                    onClick={handleAppointmentsToggle}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium shadow-lg shadow-amber-200 hover:shadow-amber-300 transition-all relative text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden md:inline">نوبت‌های من</span>
                    {upcomingAppointments.length > 0 && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-red-500 text-white rounded-full text-[8px] sm:text-[10px] flex items-center justify-center font-bold">
                        {upcomingAppointments.length}
                      </span>
                    )}
                    <motion.div
                      animate={{ rotate: isAppointmentsOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-2 h-2 sm:w-3 sm:h-3" />
                    </motion.div>
                  </motion.button>

                  {/* کشویی نوبت‌ها */}
                  <AnimatePresence>
                    {isAppointmentsOpen && (
                      <motion.div
                        className="absolute top-full left-0 mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50"
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* هدر کشویی */}
                        <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-3 text-white">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <h3 className="font-semibold text-sm">نوبت‌های آینده</h3>
                            </div>
                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                              {upcomingAppointments.length} نوبت
                            </span>
                          </div>
                        </div>

                        {/* لیست نوبت‌ها */}
                        <div className="max-h-64 overflow-y-auto">
                          {upcomingAppointments.length > 0 ? (
                            <div className="p-2">
                              {upcomingAppointments.map((appointment, index) => (
                                <motion.div
                                  key={appointment.id}
                                  className="flex items-start gap-2 p-2 rounded-lg hover:bg-gray-50 transition-all cursor-pointer border border-transparent hover:border-amber-200"
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.1 }}
                                  onClick={handleCloseAll}
                                >
                                  <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mt-1.5 sm:mt-2 flex-shrink-0 ${
                                    appointment.status === 'confirmed' ? 'bg-green-500' :
                                    appointment.status === 'pending' ? 'bg-yellow-500' : 'bg-gray-500'
                                  }`} />
                                  
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between mb-1">
                                      <h4 className="font-semibold text-gray-900 text-xs truncate">
                                        {appointment.barberName}
                                      </h4>
                                      <span className={`text-[10px] px-1 py-0.5 sm:px-1.5 sm:py-0.5 rounded-full flex items-center gap-0.5 whitespace-nowrap ${
                                        appointment.status === 'confirmed' 
                                          ? 'bg-green-100 text-green-800' 
                                          : 'bg-yellow-100 text-yellow-800'
                                      }`}>
                                        {appointment.status === 'confirmed' ? (
                                          <CheckCircle className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                                        ) : (
                                          <AlertCircle className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                                        )}
                                        {appointment.status === 'confirmed' ? 'تأیید شده' : 'در انتظار'}
                                      </span>
                                    </div>
                                    
                                    <p className="text-gray-600 text-xs mb-1">
                                      {appointment.serviceType}
                                    </p>
                                    
                                    <div className="flex items-center gap-2 text-[10px] text-gray-500">
                                      <div className="flex items-center gap-1">
                                        <Clock className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                                        <span>
                                          {formatPersianDate(appointment.date)} - {appointment.time}
                                        </span>
                                      </div>
                                    </div>
                                    
                                    <p className="text-[10px] text-gray-400 mt-1 truncate">
                                      {appointment.salonName}
                                    </p>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-6 text-gray-500">
                              <Calendar className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 opacity-50" />
                              <p className="text-xs">هیچ نوبت آینده‌ای ندارید</p>
                              <Link
                                href="/book-appointment"
                                className="text-amber-600 text-xs hover:text-amber-700 font-medium mt-2 inline-block"
                                onClick={handleCloseAll}
                              >
                                رزرو نوبت جدید
                              </Link>
                            </div>
                          )}
                        </div>

                        {/* فوتر کشویی */}
                        <div className="border-t border-gray-200 p-2 bg-gray-50">
                          <div className="flex gap-1">
                            <Link
                              href="/my-appointments"
                              className="flex-1 text-center py-1.5 px-2 bg-white border border-gray-300 text-gray-700 rounded text-xs font-medium hover:bg-gray-50 transition-all"
                              onClick={handleCloseAll}
                            >
                              مشاهده همه
                            </Link>
                            <Link
                              href="/book-appointment"
                              className="flex-1 text-center py-1.5 px-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded text-xs font-medium hover:shadow-lg transition-all"
                              onClick={handleCloseAll}
                            >
                              رزرو جدید
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* دکمه‌های ورود - همیشه نمایش داده می‌شوند */}
              <div className="hidden sm:flex items-center gap-1">
                {/* ورود مشتری */}
                <Link
                  href="/customer/login"
                  className="flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all text-sm"
                >
                  <User className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden md:inline">ورود مشتری</span>
                </Link>

                {/* ورود آرایشگر */}
                <Link
                  href="/barber/login"
                  className="flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium shadow-lg shadow-green-200 hover:shadow-green-300 transition-all text-sm"
                >
                  <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden md:inline">ورود آرایشگر</span>
                </Link>
              </div>

              {/* پروفایل کاربر (فقط وقتی لاگین کرده) */}
              {customerLoggedIn && (
                <div className="relative hidden sm:block">
                  <motion.button
                    onClick={handleProfileToggle}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white rounded-lg font-medium shadow-lg shadow-purple-200 hover:shadow-purple-300 transition-all text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden md:inline truncate max-w-20">
                      {customerName}
                    </span>
                    <motion.div
                      animate={{ rotate: isProfileOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-2 h-2 sm:w-3 sm:h-3" />
                    </motion.div>
                  </motion.button>

                  {/* کشویی پروفایل */}
                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50"
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* اطلاعات کاربر */}
                        <div className="bg-gradient-to-r from-purple-500 to-fuchsia-500 p-3 text-white">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm truncate">{customerName}</h3>
                              <p className="text-xs opacity-90">مشتری</p>
                            </div>
                          </div>
                        </div>

                        {/* منوی پروفایل */}
                        <div className="p-1">
                          <Link
                            href="/profile"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 text-sm transition-all"
                            onClick={handleCloseAll}
                          >
                            <User className="w-4 h-4" />
                            پروفایل من
                          </Link>
                          
                          <Link
                            href="/my-appointments"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 text-sm transition-all"
                            onClick={handleCloseAll}
                          >
                            <Calendar className="w-4 h-4" />
                            نوبت‌های من
                          </Link>
                          
                          <Link
                            href="/settings"
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 text-gray-700 text-sm transition-all"
                            onClick={handleCloseAll}
                          >
                            <Settings className="w-4 h-4" />
                            تنظیمات
                          </Link>
                          
                          <hr className="my-1" />
                          
                          <button
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-red-50 text-red-600 w-full text-sm transition-all"
                            onClick={handleCloseAll}
                          >
                            <LogOut className="w-4 h-4" />
                            خروج
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* دکمه منوی موبایل */}
              <button
                className="sm:hidden p-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-purple-200"
                onClick={handleMenuToggle}
                aria-label="باز کردن منو"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* منوی موبایل - کشویی از پایین */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="fixed inset-0 z-50 sm:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleMenuToggle}
            >
              {/* پس‌زمینه محو */}
              <motion.div 
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
              
              {/* پنل منو از پایین */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl sm:rounded-t-3xl shadow-2xl border-t border-gray-200 max-h-[85vh] overflow-hidden"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* هندل کشویی */}
                <div className="flex justify-center p-2">
                  <div className="w-10 h-1 bg-gray-300 rounded-full" />
                </div>

                <div className="p-4 pb-6 h-full flex flex-col">
                  {/* هدر منو */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
                        <Scissors className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <span className="text-base font-black bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                          بوکان‌کات
                        </span>
                        <p className="text-[10px] text-gray-500 mt-0.5">سیستم رزرواسیون</p>
                      </div>
                    </div>
                    <button
                      onClick={handleMenuToggle}
                      className="p-1.5 rounded-lg bg-gray-100 text-gray-700"
                      aria-label="بستن منو"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* کشویی نوبت‌های من در موبایل */}
                  {customerLoggedIn && upcomingAppointments.length > 0 && (
                    <div className="mb-3">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-2">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-amber-800 flex items-center gap-1 text-xs">
                            <Calendar className="w-3 h-3" />
                            نوبت‌های آینده
                          </h3>
                          <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                            {upcomingAppointments.length}
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          {upcomingAppointments.slice(0, 2).map((appointment) => (
                            <div key={appointment.id} className="text-[10px]">
                              <div className="flex justify-between items-start">
                                <span className="font-medium text-gray-900 truncate flex-1 mr-1">
                                  {appointment.barberName}
                                </span>
                                <span className={`text-[8px] px-1 py-0.5 rounded-full flex-shrink-0 ${
                                  appointment.status === 'confirmed' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {appointment.status === 'confirmed' ? 'تأیید شده' : 'در انتظار'}
                                </span>
                              </div>
                              <div className="text-gray-600 mt-0.5 text-[9px]">
                                {appointment.serviceType} • {formatPersianDate(appointment.date)} - {appointment.time}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* منوی اصلی */}
                  <nav className="flex-1 space-y-1">
                    <Link
                      href="/"
                      className={`flex items-center gap-2 p-2 rounded-xl transition-all text-sm ${
                        pathname === "/" 
                          ? "bg-purple-100 text-purple-700 font-medium border border-purple-200" 
                          : "bg-gray-50 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                      }`}
                      onClick={handleCloseAll}
                    >
                      <Home className="w-4 h-4" />
                      <span>صفحه اصلی</span>
                    </Link>

                    {/* همیشه نمایش دکمه‌های ورود در منوی موبایل */}
                    <Link
                      href="/customer/login"
                      className="flex items-center gap-2 p-2 rounded-xl bg-blue-50 text-blue-700 font-medium transition-all text-sm hover:bg-blue-100"
                      onClick={handleCloseAll}
                    >
                      <User className="w-4 h-4" />
                      <span>ورود مشتری</span>
                    </Link>
                    
                    <Link
                      href="/barber/login"
                      className="flex items-center gap-2 p-2 rounded-xl bg-green-50 text-green-700 font-medium transition-all text-sm hover:bg-green-100"
                      onClick={handleCloseAll}
                    >
                      <Users className="w-4 h-4" />
                      <span>ورود آرایشگر</span>
                    </Link>

                    {customerLoggedIn && (
                      <>
                        <Link
                          href="/my-appointments"
                          className={`flex items-center gap-2 p-2 rounded-xl transition-all text-sm ${
                            pathname === "/my-appointments" 
                              ? "bg-amber-100 text-amber-700 font-medium border border-amber-200" 
                              : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                          }`}
                          onClick={handleCloseAll}
                        >
                          <Calendar className="w-4 h-4" />
                          <span>نوبت‌های من</span>
                          {upcomingAppointments.length > 0 && (
                            <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                              {upcomingAppointments.length}
                            </span>
                          )}
                        </Link>
                        
                        <Link
                          href="/profile"
                          className={`flex items-center gap-2 p-2 rounded-xl transition-all text-sm ${
                            pathname === "/profile" 
                              ? "bg-purple-100 text-purple-700 font-medium border border-purple-200" 
                              : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                          }`}
                          onClick={handleCloseAll}
                        >
                          <User className="w-4 h-4" />
                          <span>پروفایل من</span>
                        </Link>
                      </>
                    )}

                    <Link
                      href="/about"
                      className={`flex items-center gap-2 p-2 rounded-xl transition-all text-sm ${
                        pathname === "/about" 
                          ? "bg-gray-100 text-gray-700 font-medium border border-gray-200" 
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                      }`}
                      onClick={handleCloseAll}
                    >
                      <Info className="w-4 h-4" />
                      <span>درباره ما</span>
                    </Link>

                    <Link
                      href="/contact"
                      className={`flex items-center gap-2 p-2 rounded-xl transition-all text-sm ${
                        pathname === "/contact" 
                          ? "bg-fuchsia-100 text-fuchsia-700 font-medium border border-fuchsia-200" 
                          : "bg-fuchsia-50 text-fuchsia-700 hover:bg-fuchsia-100"
                      }`}
                      onClick={handleCloseAll}
                    >
                      <Phone className="w-4 h-4" />
                      <span>تماس با ما</span>
                    </Link>
                  </nav>

                  {/* اطلاعات تماس */}
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-gray-600">
                        <span>پشتیبانی:</span>
                        <span className="font-medium">۰۹۱۴ ۶۳۳ ۲۲۳۶</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-gray-600">
                        <span>آدرس:</span>
                        <span className="font-medium text-left">بوکان، استان آذربایجان غربی</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </LazyMotion>
  );
};

export default Header;