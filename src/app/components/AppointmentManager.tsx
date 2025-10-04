// src/components/AppointmentManager.tsx

"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, User, Scissors } from "lucide-react"; // Phone حذف شد
import Image from "next/image";
import { Appointment, Barber } from "../types";

// داده‌های ثابت
const SERVICE_TYPES = [
  "کوتاهی مو",
  "اصلاح ریش",
  "رنگ مو",
  "هایلایت",
  "ماسک صورت",
  "اصلاح سبیل",
  "فیبر مو",
  "استایلینگ",
];

const PERSIAN_DAYS = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];
const PERSIAN_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];

const SERVICE_PRICES: Record<string, number> = {
  "کوتاهی مو": 80000,
  "اصلاح ریش": 50000,
  "رنگ مو": 120000,
  "هایلایت": 150000,
  "ماسک صورت": 40000,
  "اصلاح سبیل": 30000,
  "فیبر مو": 60000,
  "استایلینگ": 40000,
};

const SERVICE_DURATIONS: Record<string, number> = {
  "کوتاهی مو": 45,
  "اصلاح ریش": 30,
  "رنگ مو": 90,
  "هایلایت": 120,
  "ماسک صورت": 20,
  "اصلاح سبیل": 15,
  "فیبر مو": 60,
  "استایلینگ": 30,
};

interface AppointmentManagerProps {
  isOpen: boolean;
  onClose: () => void;
  barber: Barber | undefined;
  salonName: string;
  onCreateAppointment: (appointmentData: Omit<Appointment, "id" | "status">) => void;
}

export default function AppointmentManager({
  isOpen,
  onClose,
  barber,
  salonName,
  onCreateAppointment,
}: AppointmentManagerProps) {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    serviceType: "",
    date: "",
    time: "",
    notes: "",
  });

  const [selectedDay, setSelectedDay] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // تولید روزهای هفته آینده
  const weekDays = useMemo(() => {
    const days = [];
    const today = new Date();
    
    // شروع از فردا
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // فقط روزهای غیرجمعه (تعطیل)
      if (date.getDay() !== 5) {
        days.push({
          date: date.toISOString().split("T")[0],
          display: `${PERSIAN_DAYS[date.getDay()]} ${date.getDate()} ${PERSIAN_MONTHS[date.getMonth()]}`,
          dayName: PERSIAN_DAYS[date.getDay()],
          dayNumber: date.getDate(),
          monthName: PERSIAN_MONTHS[date.getMonth()],
          isToday: i === 1,
        });
      }
    }

    return days;
  }, []);

  // اسلات‌های زمانی موجود
  const availableTimeSlots = useMemo(() => {
    if (!selectedDay || !barber) return [];

    const workingHours = barber.workingHours || { start: "09:00", end: "18:00" };
    const slots = [];
    const startHour = parseInt(workingHours.start.split(":")[0]);
    const endHour = parseInt(workingHours.end.split(":")[0]);

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;

        // چک کردن زمان استراحت
        const isBreakTime = barber.workingHours?.breakStart &&
          barber.workingHours?.breakEnd &&
          time >= barber.workingHours.breakStart &&
          time < barber.workingHours.breakEnd;

        if (!isBreakTime) {
          slots.push(time);
        }
      }
    }

    return slots;
  }, [selectedDay, barber]);

  // محاسبه قیمت و مدت زمان
  const serviceDetails = useMemo(() => {
    if (!formData.serviceType) return null;
    
    return {
      price: SERVICE_PRICES[formData.serviceType] || 50000,
      duration: SERVICE_DURATIONS[formData.serviceType] || 45,
    };
  }, [formData.serviceType]);

  // هندلر ثبت فرم
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // اعتبارسنجی
    if (!barber || !formData.date || !formData.time || !formData.customerName || !formData.customerPhone || !formData.serviceType) {
      alert("لطفاً تمام فیلدهای ضروری را پر کنید.");
      return;
    }

    // اعتبارسنجی شماره تلفن
    const phoneRegex = /^09[0-9]{9}$/;
    if (!phoneRegex.test(formData.customerPhone.replace(/-/g, ''))) {
      alert("لطفاً شماره تلفن معتبر وارد کنید (09xxxxxxxxx)");
      return;
    }

    setIsSubmitting(true);

    // شبیه‌سازی ارسال درخواست
    setTimeout(() => {
      const appointmentData: Omit<Appointment, "id" | "status"> = {
        barberId: barber.id,
        salonId: "1", // TODO: از props بگیرید
        barberName: barber.name,
        salonName: salonName,
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        serviceType: formData.serviceType,
        date: formData.date,
        time: formData.time,
        duration: SERVICE_DURATIONS[formData.serviceType] || 45,
        price: SERVICE_PRICES[formData.serviceType] || 50000,
        notes: formData.notes,
      };

      onCreateAppointment(appointmentData);
      
      // ریست فرم
      setFormData({ 
        customerName: "", 
        customerPhone: "", 
        serviceType: "", 
        date: "", 
        time: "", 
        notes: "" 
      });
      setSelectedDay("");
      setIsSubmitting(false);
    }, 1500);
  }, [barber, formData, salonName, onCreateAppointment]);

  const handleDaySelect = useCallback((date: string) => {
    setSelectedDay(date);
    setFormData(prev => ({ ...prev, date, time: "" }));
  }, []);

  const handleTimeSelect = useCallback((time: string) => {
    setFormData(prev => ({ ...prev, time }));
  }, []);

  const updateFormData = useCallback((field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      setFormData({ 
        customerName: "", 
        customerPhone: "", 
        serviceType: "", 
        date: "", 
        time: "", 
        notes: "" 
      });
      setSelectedDay("");
      onClose();
    }
  }, [isSubmitting, onClose]);

  // فرمت کردن قیمت
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + " تومان";
  };

  if (!barber) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="bg-white rounded-2xl w-full max-w-lg max-h-[90dvh] overflow-y-auto shadow-2xl border border-gray-200"
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* هدر */}
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-t-2xl p-4 sticky top-0 z-10">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white truncate">
                    رزرو نوبت با {barber.name}
                  </h3>
                  <p className="text-purple-100 text-xs mt-1 truncate">{salonName}</p>
                </div>
                <button
                  onClick={handleClose}
                  className="flex-shrink-0 p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors disabled:opacity-50"
                  disabled={isSubmitting}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 p-2 bg-white/20 rounded-lg backdrop-blur-sm border border-white/30">
                <div className="relative w-10 h-10 flex-shrink-0">
                  <Image
                    src={barber.avatar || "/images/default-avatar.jpg"}
                    alt={barber.name}
                    width={40}
                    height={40}
                    className="rounded-lg object-cover border border-white"
                    priority
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-sm truncate">{barber.name}</h4>
                  <p className="text-purple-100 text-xs truncate">{barber.specialty}</p>
                  <p className="text-purple-200 text-xs">⭐ {barber.rating} ({barber.experience} سابقه)</p>
                </div>
              </div>
            </div>

            {/* فرم */}
            <div className="p-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* اطلاعات مشتری */}
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-800 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    اطلاعات مشتری
                  </h4>
                  
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="نام و نام خانوادگی *"
                      value={formData.customerName}
                      onChange={(e) => updateFormData("customerName", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      required
                      disabled={isSubmitting}
                    />
                    
                    <input
                      type="tel"
                      placeholder="شماره تلفن * (09xxxxxxxxx)"
                      value={formData.customerPhone}
                      onChange={(e) => updateFormData("customerPhone", e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                {/* انتخاب خدمت */}
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-800 flex items-center gap-2">
                    <Scissors className="w-4 h-4" />
                    انتخاب خدمت
                  </h4>
                  
                  <select
                    value={formData.serviceType}
                    onChange={(e) => updateFormData("serviceType", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                    disabled={isSubmitting}
                  >
                    <option value="">نوع خدمت را انتخاب کنید *</option>
                    {SERVICE_TYPES.map((service) => (
                      <option key={service} value={service}>
                        {service} - {formatPrice(SERVICE_PRICES[service])} - {SERVICE_DURATIONS[service]} دقیقه
                      </option>
                    ))}
                  </select>

                  {serviceDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-purple-50 border border-purple-200 rounded-xl p-3"
                    >
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-purple-700">قیمت:</span>
                        <span className="font-bold text-purple-900">{formatPrice(serviceDetails.price)}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm mt-1">
                        <span className="text-purple-700">مدت زمان:</span>
                        <span className="font-bold text-purple-900">{serviceDetails.duration} دقیقه</span>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* انتخاب تاریخ */}
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-800 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    انتخاب تاریخ
                  </h4>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {weekDays.map((day) => (
                      <motion.button
                        key={day.date}
                        type="button"
                        onClick={() => handleDaySelect(day.date)}
                        className={`p-3 rounded-xl border transition-all ${
                          selectedDay === day.date
                            ? "bg-purple-600 text-white border-purple-600"
                            : "bg-white text-gray-700 border-gray-300 hover:border-purple-400"
                        } ${day.isToday ? "ring-2 ring-purple-400" : ""}`}
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="text-xs font-medium">{day.dayName}</div>
                        <div className="text-sm font-bold mt-1">
                          {day.dayNumber} {day.monthName}
                        </div>
                        {day.isToday && (
                          <div className="text-xs opacity-75 mt-1">امروز</div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* انتخاب زمان */}
                {selectedDay && (
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <h4 className="font-bold text-gray-800 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      انتخاب زمان
                    </h4>
                    
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {availableTimeSlots.map((time) => (
                        <motion.button
                          key={time}
                          type="button"
                          onClick={() => handleTimeSelect(time)}
                          className={`p-2 rounded-lg border transition-all ${
                            formData.time === time
                              ? "bg-green-600 text-white border-green-600"
                              : "bg-white text-gray-700 border-gray-300 hover:border-green-400"
                          }`}
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <div className="text-sm font-medium">{time}</div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* یادداشت */}
                <div className="space-y-2">
                  <h4 className="font-bold text-gray-800">یادداشت (اختیاری)</h4>
                  <textarea
                    placeholder="درخواست‌های خاص یا توضیحات اضافی..."
                    value={formData.notes}
                    onChange={(e) => updateFormData("notes", e.target.value)}
                    rows={3}
                    className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                    disabled={isSubmitting}
                  />
                </div>

                {/* دکمه ثبت */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting || !formData.customerName || !formData.customerPhone || !formData.serviceType || !formData.date || !formData.time}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mx-auto"
                    />
                  ) : (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      ✅ ثبت نوبت
                    </motion.span>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}