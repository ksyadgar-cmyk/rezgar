// src/app/customer/dashboard/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Star,
  MapPin,
  Bell,
  Search,
  Filter,
  Eye,
  Trash2,
  Plus,
  BarChart3,
  Heart,
  Crown,
  Award,
  User,
  CalendarDays,
  Scissors,
  Wallet,
  Shield,
  Gift,
  LogOut,
  MessageCircle,
  Camera
} from "lucide-react";

// انواع داده‌ها
interface Appointment {
  id: string;
  barberId: string;
  barberName: string;
  barberAvatar: string;
  salonName: string;
  salonAddress: string;
  customerName: string;
  customerPhone: string;
  serviceType: string;
  date: string;
  time: string;
  duration: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  price: number;
  notes?: string;
}

interface Barber {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  experience: string;
  rating: number;
  totalReviews: number;
  distance: number;
  isFavorite: boolean;
}

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  joinDate: string;
  totalAppointments: number;
  loyaltyPoints: number;
  membership: "regular" | "premium" | "vip";
}

type TabType = "overview" | "appointments" | "favorites" | "profile";

export default function CustomerDashboard() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [favoriteBarbers, setFavoriteBarbers] = useState<Barber[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // شبیه‌سازی بارگذاری داده‌ها
  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true);
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // داده‌های نمونه مشتری
      const sampleCustomer: Customer = {
        id: "1",
        name: "محمد رضایی",
        phone: "09123456789",
        email: "mohammad@example.com",
        joinDate: "2023-06-15",
        totalAppointments: 12,
        loyaltyPoints: 450,
        membership: "premium"
      };

      // نمونه نوبت‌ها
      const sampleAppointments: Appointment[] = [
        {
          id: "1",
          barberId: "1",
          barberName: "علی کریمی",
          barberAvatar: "",
          salonName: "آرایشگاه مدرن بوکان",
          salonAddress: "بوکان، خیابان امام",
          customerName: "محمد رضایی",
          customerPhone: "09123456789",
          serviceType: "کوتاهی مو",
          date: "2024-01-20",
          time: "10:00",
          duration: 45,
          status: "confirmed",
          price: 80000
        },
        {
          id: "2",
          barberId: "2",
          barberName: "مریم احمدی",
          barberAvatar: "",
          salonName: "آرایشگاه مدرن بوکان",
          salonAddress: "بوکان، خیابان امام",
          customerName: "محمد رضایی",
          customerPhone: "09123456789",
          serviceType: "رنگ مو",
          date: "2024-01-18",
          time: "14:30",
          duration: 90,
          status: "completed",
          price: 120000
        },
        {
          id: "3",
          barberId: "3",
          barberName: "رضا محمدی",
          barberAvatar: "",
          salonName: "آرایشگاه وی‌آی‌پی",
          salonAddress: "بوکان، میدان آزادی",
          customerName: "محمد رضایی",
          customerPhone: "09123456789",
          serviceType: "اصلاح ریش",
          date: "2024-01-15",
          time: "11:00",
          duration: 30,
          status: "completed",
          price: 50000
        }
      ];

      // نمونه آرایشگران مورد علاقه
      const sampleFavoriteBarbers: Barber[] = [
        {
          id: "1",
          name: "علی کریمی",
          avatar: "",
          specialty: "آرایش مردانه",
          experience: "5 سال",
          rating: 4.8,
          totalReviews: 156,
          distance: 1.2,
          isFavorite: true
        },
        {
          id: "2",
          name: "مریم احمدی",
          avatar: "",
          specialty: "رنگ مو",
          experience: "3 سال",
          rating: 4.9,
          totalReviews: 89,
          distance: 1.5,
          isFavorite: true
        },
        {
          id: "3",
          name: "رضا محمدی",
          avatar: "",
          specialty: "اصلاح ریش",
          experience: "7 سال",
          rating: 4.7,
          totalReviews: 203,
          distance: 2.1,
          isFavorite: true
        }
      ];

      setCustomer(sampleCustomer);
      setAppointments(sampleAppointments);
      setFavoriteBarbers(sampleFavoriteBarbers);
      setIsLoading(false);
    };

    loadDashboardData();
  }, []);

  // فیلتر نوبت‌ها بر اساس جستجو
  const filteredAppointments = useMemo(() => {
    return appointments.filter(apt => 
      apt.barberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.serviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.salonName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [appointments, searchTerm]);

  // نوبت‌های آینده
  const upcomingAppointments = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => apt.date >= today && apt.status !== 'cancelled');
  }, [appointments]);

  // نوبت‌های گذشته
  const pastAppointments = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(apt => apt.date < today || apt.status === 'completed');
  }, [appointments]);

  // آمار سریع
  const quickStats = useMemo(() => {
    if (!customer) return [];
    
    return [
      {
        title: "نوبت‌های آینده",
        value: upcomingAppointments.length.toString(),
        change: "+2",
        icon: <CalendarDays className="w-6 h-6" />,
        color: "from-blue-500 to-cyan-500"
      },
      {
        title: "امتیاز وفاداری",
        value: customer.loyaltyPoints.toString(),
        change: "+50",
        icon: <Award className="w-6 h-6" />,
        color: "from-purple-500 to-pink-500"
      },
      {
        title: "آرایشگران مورد علاقه",
        value: favoriteBarbers.length.toString(),
        change: "+1",
        icon: <Heart className="w-6 h-6" />,
        color: "from-red-500 to-pink-500"
      },
      {
        title: "نوبت‌های کل",
        value: customer.totalAppointments.toString(),
        change: "+3",
        icon: <Scissors className="w-6 h-6" />,
        color: "from-green-500 to-emerald-500"
      }
    ];
  }, [customer, upcomingAppointments, favoriteBarbers]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <User className="w-10 h-10 text-white" />
          </motion.div>
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            در حال آماده‌سازی پنل شما...
          </h2>
          <p className="text-gray-600">لطفاً چند لحظه صبر کنید</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* هدر اصلی */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <User className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <span className="text-xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  پنل مشتری
                </span>
                <p className="text-sm text-gray-600">خوش آمدید {customer?.name} عزیز! 👋</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* جستجو */}
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="جستجو در نوبت‌ها..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10 pl-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all w-64"
                />
              </div>

              {/* اعلان‌ها */}
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-all relative">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
              </button>

              {/* پروفایل کاربر */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{customer?.name}</p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Crown className="w-4 h-4 text-yellow-500" />
                    {customer?.membership === "premium" && "عضویت پریمیوم"}
                    {customer?.membership === "vip" && "عضویت وی‌آی‌پی"}
                    {customer?.membership === "regular" && "عضویت عادی"}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
                  {customer?.name.charAt(0)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* تب‌های ناوبری */}
      <nav className="bg-white/50 backdrop-blur-sm border-b border-gray-200 sticky top-16 z-30">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 space-x-reverse">
            {[
              { id: "overview", label: "نمای کلی", icon: <BarChart3 className="w-5 h-5" /> },
              { id: "appointments", label: "نوبت‌های من", icon: <Calendar className="w-5 h-5" /> },
              { id: "favorites", label: "آرایشگران مورد علاقه", icon: <Heart className="w-5 h-5" /> },
              { id: "profile", label: "پروفایل من", icon: <User className="w-5 h-5" /> }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as TabType)}
                className={`flex items-center gap-2 px-4 py-4 border-b-2 transition-all ${
                  activeTab === item.id
                    ? "border-blue-500 text-blue-600 font-semibold"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* محتوای اصلی */}
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* نمای کلی */}
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* آمار سریع */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickStats.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white`}>
                        {stat.icon}
                      </div>
                      <span className="text-sm font-medium text-green-600">
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-1">{stat.value}</h3>
                    <p className="text-gray-600 text-sm">{stat.title}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* نوبت‌های آینده */}
                <motion.div
                  className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-black text-gray-900">نوبت‌های آینده</h2>
                    <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                      <Plus className="w-4 h-4" />
                      رزرو نوبت جدید
                    </button>
                  </div>

                  <div className="space-y-4">
                    {upcomingAppointments.length > 0 ? (
                      upcomingAppointments.map((appointment, index) => (
                        <motion.div
                          key={appointment.id}
                          className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold">
                              {appointment.barberName.charAt(0)}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{appointment.barberName}</h4>
                              <p className="text-sm text-gray-600">{appointment.serviceType}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                                <MapPin className="w-3 h-3" />
                                {appointment.salonName}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">
                              {new Date(appointment.date).toLocaleDateString('fa-IR')}
                            </p>
                            <p className="text-sm text-gray-600">{appointment.time}</p>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                              appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {appointment.status === 'confirmed' && 'تأیید شده'}
                              {appointment.status === 'pending' && 'در انتظار تأیید'}
                            </span>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>هیچ نوبت آینده‌ای ندارید</p>
                        <button className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                          رزرو اولین نوبت
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>

                {/* آرایشگران مورد علاقه */}
                <motion.div
                  className="bg-white rounded-2xl border border-gray-200 p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h2 className="text-xl font-black text-gray-900 mb-6">آرایشگران مورد علاقه</h2>
                  
                  <div className="space-y-4">
                    {favoriteBarbers.slice(0, 3).map((barber, index) => (
                      <motion.div
                        key={barber.id}
                        className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all cursor-pointer"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold">
                          {barber.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{barber.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm text-gray-600">{barber.rating}</span>
                            <span className="text-sm text-gray-500">•</span>
                            <span className="text-sm text-gray-600">{barber.specialty}</span>
                          </div>
                        </div>
                        <Heart className="w-5 h-5 text-red-500 fill-current" />
                      </motion.div>
                    ))}
                    
                    {favoriteBarbers.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <Heart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>هنوز آرایشگری را به علاقه‌مندی اضافه نکرده‌اید</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* پیشنهادات ویژه */}
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-black mb-2">💎 عضویت پریمیوم</h3>
                    <p className="text-blue-100">
                      با ارتقاء به عضویت پریمیوم، از تخفیف‌های ویژه و خدمات اختصاصی بهره‌مند شوید
                    </p>
                  </div>
                  <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-lg transition-all">
                    ارتقاء حساب
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* نوبت‌های من */}
          {activeTab === "appointments" && (
            <motion.div
              key="appointments"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-gray-900">تاریخچه نوبت‌ها</h2>
                  <div className="flex items-center gap-3">
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center gap-2">
                      <Filter className="w-4 h-4" />
                      فیلتر
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      رزرو نوبت جدید
                    </button>
                  </div>
                </div>

                {/* تب‌های داخلی */}
                <div className="flex space-x-4 space-x-reverse mb-6 border-b border-gray-200">
                  {[
                    { id: "upcoming", label: "نوبت‌های آینده", count: upcomingAppointments.length },
                    { id: "past", label: "نوبت‌های گذشته", count: pastAppointments.length },
                    { id: "cancelled", label: "لغو شده", count: appointments.filter(a => a.status === 'cancelled').length }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      className="pb-4 px-2 border-b-2 border-transparent hover:text-blue-600 transition-all relative"
                    >
                      {tab.label}
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white rounded-full text-xs flex items-center justify-center">
                        {tab.count}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  {filteredAppointments.map((appointment) => (
                    <motion.div
                      key={appointment.id}
                      className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
                          {appointment.barberName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-lg">{appointment.barberName}</h4>
                          <p className="text-gray-600">{appointment.serviceType}</p>
                          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="w-4 h-4" />
                            {appointment.salonName}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          {new Date(appointment.date).toLocaleDateString('fa-IR')}
                        </p>
                        <p className="text-gray-600">{appointment.time}</p>
                        <p className="font-bold text-lg text-gray-900 mt-1">
                          {appointment.price.toLocaleString()} تومان
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          appointment.status === 'completed' ? 'bg-green-100 text-green-800' :
                          appointment.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {appointment.status === 'completed' && 'تکمیل شده'}
                          {appointment.status === 'confirmed' && 'تأیید شده'}
                          {appointment.status === 'pending' && 'در انتظار'}
                          {appointment.status === 'cancelled' && 'لغو شده'}
                        </span>
                        
                        <div className="flex items-center gap-1">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                            <Eye className="w-4 h-4" />
                          </button>
                          {appointment.status === 'pending' && (
                            <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {filteredAppointments.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">نوبتی یافت نشد</h3>
                      <p>می‌توانید اولین نوبت خود را رزرو کنید</p>
                      <button className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                        رزرو نوبت جدید
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* آرایشگران مورد علاقه */}
          {activeTab === "favorites" && (
            <motion.div
              key="favorites"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-gray-900">آرایشگران مورد علاقه</h2>
                  <p className="text-gray-600">
                    {favoriteBarbers.length} آرایشگر مورد علاقه
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favoriteBarbers.map((barber, index) => (
                    <motion.div
                      key={barber.id}
                      className="bg-gray-50 rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold text-xl">
                          {barber.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-black text-gray-900 text-lg">{barber.name}</h3>
                          <p className="text-gray-600 text-sm">{barber.specialty}</p>
                        </div>
                        <button className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all">
                          <Heart className="w-5 h-5 fill-current" />
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">امتیاز:</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="font-semibold text-gray-900">{barber.rating}</span>
                            <span className="text-gray-500 text-sm">({barber.totalReviews} نظر)</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">سابقه کار:</span>
                          <span className="font-semibold text-gray-900">{barber.experience}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">فاصله:</span>
                          <span className="font-semibold text-gray-900">{barber.distance} کیلومتر</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-6">
                        <button className="flex-1 py-2 px-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all text-sm">
                          رزرو نوبت
                        </button>
                        <button className="p-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition-all">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  {favoriteBarbers.length === 0 && (
                    <div className="col-span-3 text-center py-12 text-gray-500">
                      <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <h3 className="text-lg font-semibold mb-2">هنوز آرایشگری به علاقه‌مندی اضافه نکرده‌اید</h3>
                      <p>با افزودن آرایشگران مورد علاقه، سریع‌تر نوبت رزرو کنید</p>
                      <button className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                        جستجوی آرایشگران
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* پروفایل من */}
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* اطلاعات پروفایل */}
                <motion.div
                  className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-xl font-black text-gray-900 mb-6">اطلاعات شخصی</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-semibold text-2xl">
                          {customer?.name.charAt(0)}
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-all">
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-2xl font-black text-gray-900 mb-2">{customer?.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            عضویت از {new Date(customer?.joinDate || '').toLocaleDateString('fa-IR')}
                          </span>
                          <span className="flex items-center gap-1">
                            <Scissors className="w-4 h-4" />
                            {customer?.totalAppointments} نوبت
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">نام کامل</label>
                        <input
                          type="text"
                          defaultValue={customer?.name}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">شماره تماس</label>
                        <input
                          type="tel"
                          defaultValue={customer?.phone}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">آدرس ایمیل</label>
                        <input
                          type="email"
                          defaultValue={customer?.email}
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">نوع عضویت</label>
                        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl">
                          <Crown className="w-5 h-5 text-yellow-500" />
                          <span className="font-semibold text-gray-900">
                            {customer?.membership === "premium" && "پریمیوم"}
                            {customer?.membership === "vip" && "وی‌آی‌پی"}
                            {customer?.membership === "regular" && "عادی"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
                        ذخیره تغییرات
                      </button>
                      <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all">
                        انصراف
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* کارت امتیازات و آمار */}
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {/* کارت امتیازات وفاداری */}
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-black text-lg">امتیازات وفاداری</h3>
                      <Gift className="w-6 h-6" />
                    </div>
                    <div className="text-center py-4">
                      <div className="text-3xl font-black mb-2">{customer?.loyaltyPoints}</div>
                      <p className="text-blue-100">امتیاز جمع‌آوری شده</p>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-white h-2 rounded-full transition-all"
                        style={{ width: `${Math.min((customer?.loyaltyPoints || 0) / 10, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-blue-100 text-sm mt-2">
                      {1000 - (customer?.loyaltyPoints || 0)} امتیاز تا سطح طلایی
                    </p>
                  </div>

                  {/* آمار سریع */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="font-black text-gray-900 mb-4">آمار شما</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">نوبت‌های کل</span>
                        <span className="font-semibold text-gray-900">{customer?.totalAppointments}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">میانگین هزینه</span>
                        <span className="font-semibold text-gray-900">85,000 تومان</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">آرایشگران مورد علاقه</span>
                        <span className="font-semibold text-gray-900">{favoriteBarbers.length}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">امتیاز شما</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-semibold text-gray-900">4.8</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* تنظیمات سریع */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="font-black text-gray-900 mb-4">تنظیمات سریع</h3>
                    <div className="space-y-3">
                      <button className="w-full flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-all">
                        <Bell className="w-5 h-5" />
                        <span>تنظیمات اعلان‌ها</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-all">
                        <Shield className="w-5 h-5" />
                        <span>امنیت و حریم خصوصی</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-all">
                        <Wallet className="w-5 h-5" />
                        <span>روش‌های پرداخت</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 text-red-600 hover:bg-red-50 rounded-xl transition-all">
                        <LogOut className="w-5 h-5" />
                        <span>خروج از حساب</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* فوتر */}
      <footer className="bg-white/80 backdrop-blur-xl border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900">پنل مشتری بوکان‌کات</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <span>پشتیبانی: ۰۴۴-۳۷۲۳۴۵۶۷</span>
              <span>© ۲۰۲۴ کلیه حقوق محفوظ است</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}