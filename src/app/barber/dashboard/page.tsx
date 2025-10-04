// src/app/barber/dashboard/page.tsx
"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Scissors,
  TrendingUp,
  Clock,
  Star,
  MapPin,
  Settings,
  LogOut,
  Bell,
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus,
  BarChart3,
  Activity,
  Crown,
  UserCheck,
  CalendarDays,
  ClipboardCheck,
  DollarSign
} from "lucide-react";

// انواع داده‌ها
interface Barber {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  experience: string;
  specialty: string[];
  bio: string;
  profileImage: string | null;
  rating: number;
  totalAppointments: number;
}

interface Appointment {
  id: string;
  barberId: string;
  barberName: string;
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

interface SalonData {
  name: string;
  address: string;
  phone: string;
  email: string;
  managerName: string;
  managerPhone: string;
  managerEmail: string;
  barbers: Barber[];
}

interface Stats {
  totalRevenue: number;
  monthlyRevenue: number;
  totalAppointments: number;
  completedAppointments: number;
  pendingAppointments: number;
  customerSatisfaction: number;
  popularServices: { service: string; count: number }[];
}

// کامپوننت Loading جداگانه
const LoadingSpinner = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <Scissors className="w-10 h-10 text-white" />
      </motion.div>
      <h2 className="text-2xl font-black text-gray-900 mb-2">
        در حال بارگذاری داشبورد...
      </h2>
      <p className="text-gray-600">لطفاً چند لحظه صبر کنید</p>
    </motion.div>
  </div>
);

// کامپوننت Sidebar جداگانه
const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  salonData 
}: { 
  activeTab: string;
  setActiveTab: (tab: "overview" | "appointments" | "barbers" | "analytics") => void;
  salonData: SalonData | null;
}) => (
  <div className="fixed right-0 top-0 h-full w-64 bg-white/80 backdrop-blur-xl border-l border-gray-200 shadow-xl z-40">
    <div className="p-6">
      {/* لوگو */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
          <Scissors className="w-6 h-6 text-white" />
        </div>
        <div>
          <span className="text-lg font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            بوکان‌کات
          </span>
          <p className="text-xs text-gray-500">پنل مدیریت</p>
        </div>
      </div>

      {/* منو */}
      <nav className="space-y-2">
        {[
          { id: "overview", label: "نمای کلی", icon: <BarChart3 className="w-5 h-5" /> },
          { id: "appointments", label: "نوبت‌ها", icon: <Calendar className="w-5 h-5" /> },
          { id: "barbers", label: "آرایشگران", icon: <Users className="w-5 h-5" /> },
          { id: "analytics", label: "تحلیل و آمار", icon: <Activity className="w-5 h-5" /> }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as "overview" | "appointments" | "barbers" | "analytics")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id
                ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* اطلاعات آرایشگاه */}
      <div className="mt-8 p-4 bg-gray-50 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-2">{salonData?.name}</h4>
        <p className="text-sm text-gray-600 flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {salonData?.address}
        </p>
      </div>

      {/* منوی پایین */}
      <div className="absolute bottom-6 left-6 right-6 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-100 transition-all">
          <Settings className="w-5 h-5" />
          <span className="font-medium">تنظیمات</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 rounded-xl hover:bg-red-50 transition-all">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">خروج</span>
        </button>
      </div>
    </div>
  </div>
);

// کامپوننت Header جداگانه
const Header = ({ 
  activeTab, 
  salonData 
}: { 
  activeTab: string;
  salonData: SalonData | null;
}) => {
  const getHeaderTitle = () => {
    switch (activeTab) {
      case "overview": return "نمای کلی داشبورد";
      case "appointments": return "مدیریت نوبت‌ها";
      case "barbers": return "آرایشگران";
      case "analytics": return "تحلیل و آمار";
      default: return "نمای کلی داشبورد";
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-30">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              {getHeaderTitle()}
            </h1>
            <p className="text-gray-600 mt-1">
              {salonData?.name} - مدیریت: {salonData?.managerName}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-all relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-semibold">
                {salonData?.managerName?.charAt(0) || "م"}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-900">{salonData?.managerName}</p>
                <p className="text-sm text-gray-600">مدیر آرایشگاه</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// کامپوننت‌های کوچک‌تر
const QuickStats = ({ quickStats }: { quickStats: Array<{
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
}> | null }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {quickStats?.map((stat, index) => (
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
          <span className={`text-sm font-medium ${
            stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`}>
            {stat.change}
          </span>
        </div>
        <h3 className="text-2xl font-black text-gray-900 mb-1">{stat.value}</h3>
        <p className="text-gray-600 text-sm">{stat.title}</p>
      </motion.div>
    ))}
  </div>
);

const AppointmentItem = ({ appointment, index }: { appointment: Appointment; index: number }) => (
  <motion.div
    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="flex items-center gap-4">
      <div className={`w-3 h-3 rounded-full ${
        appointment.status === 'completed' ? 'bg-green-500' :
        appointment.status === 'confirmed' ? 'bg-blue-500' : 'bg-yellow-500'
      }`}></div>
      <div>
        <h4 className="font-semibold text-gray-900">{appointment.customerName}</h4>
        <p className="text-sm text-gray-600">{appointment.serviceType}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-semibold text-gray-900">{appointment.time}</p>
      <p className="text-sm text-gray-600">{appointment.barberName}</p>
    </div>
  </motion.div>
);

const TodayAppointments = ({ todayAppointments, selectedDate }: { 
  todayAppointments: Appointment[];
  selectedDate: string;
}) => (
  <motion.div
    className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6"
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.2 }}
  >
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-black text-gray-900">نوبت‌های امروز</h2>
      <div className="flex items-center gap-2">
        <Calendar className="w-5 h-5 text-gray-400" />
        <span className="text-gray-600">
          {new Date(selectedDate).toLocaleDateString('fa-IR')}
        </span>
      </div>
    </div>

    <div className="space-y-4">
      {todayAppointments.length > 0 ? (
        todayAppointments.map((appointment, index) => (
          <AppointmentItem key={appointment.id} appointment={appointment} index={index} />
        ))
      ) : (
        <div className="text-center py-8 text-gray-500">
          <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>هیچ نوبتی برای امروز ثبت نشده است</p>
        </div>
      )}
    </div>
  </motion.div>
);

const BarberItem = ({ barber, index }: { barber: Barber; index: number }) => (
  <motion.div
    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-semibold">
      {barber.firstName.charAt(0)}
    </div>
    <div className="flex-1">
      <h4 className="font-semibold text-gray-900">
        {barber.firstName} {barber.lastName}
      </h4>
      <div className="flex items-center gap-2 mt-1">
        <Star className="w-4 h-4 text-yellow-500 fill-current" />
        <span className="text-sm text-gray-600">{barber.rating}</span>
        <span className="text-sm text-gray-500">•</span>
        <span className="text-sm text-gray-600">{barber.totalAppointments} نوبت</span>
      </div>
    </div>
    {index === 0 && (
      <Crown className="w-5 h-5 text-yellow-500" />
    )}
  </motion.div>
);

const TopBarbers = ({ salonData }: { salonData: SalonData }) => (
  <motion.div
    className="bg-white rounded-2xl border border-gray-200 p-6"
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 }}
  >
    <h2 className="text-xl font-black text-gray-900 mb-6">آرایشگران برتر</h2>
    
    <div className="space-y-4">
      {salonData.barbers.map((barber, index) => (
        <BarberItem key={barber.id} barber={barber} index={index} />
      ))}
    </div>
  </motion.div>
);

const ServiceItem = ({ service, index }: { service: { service: string; count: number }; index: number }) => (
  <motion.div
    className="text-center p-4 bg-gray-50 rounded-xl border border-gray-200"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3">
      <Scissors className="w-6 h-6 text-white" />
    </div>
    <h4 className="font-semibold text-gray-900 text-sm">{service.service}</h4>
    <p className="text-gray-600 text-xs mt-1">{service.count} نوبت</p>
  </motion.div>
);

const PopularServices = ({ stats }: { stats: Stats }) => (
  <motion.div
    className="bg-white rounded-2xl border border-gray-200 p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
  >
    <h2 className="text-xl font-black text-gray-900 mb-6">خدمات پرطرفدار</h2>
    
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {stats.popularServices.map((service, index) => (
        <ServiceItem key={service.service} service={service} index={index} />
      ))}
    </div>
  </motion.div>
);

const StatusBadge = ({ status }: { status: string }) => {
  const statusConfig = {
    completed: { label: 'تکمیل شده', className: 'bg-green-100 text-green-800' },
    confirmed: { label: 'تأیید شده', className: 'bg-blue-100 text-blue-800' },
    pending: { label: 'در انتظار', className: 'bg-yellow-100 text-yellow-800' },
    cancelled: { label: 'لغو شده', className: 'bg-red-100 text-red-800' }
  };

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
};

const ActionButtons = () => (
  <div className="flex items-center gap-2">
    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
      <Eye className="w-4 h-4" />
    </button>
    <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all">
      <Edit className="w-4 h-4" />
    </button>
    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
      <Trash2 className="w-4 h-4" />
    </button>
  </div>
);

const AppointmentTableRow = ({ appointment }: { appointment: Appointment }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50">
    <td className="py-3 px-4">
      <div>
        <p className="font-semibold text-gray-900">{appointment.customerName}</p>
        <p className="text-sm text-gray-600">{appointment.customerPhone}</p>
      </div>
    </td>
    <td className="py-3 px-4">
      <p className="text-gray-900">{appointment.barberName}</p>
    </td>
    <td className="py-3 px-4">
      <p className="text-gray-900">{appointment.serviceType}</p>
      <p className="text-sm text-gray-600">{appointment.duration} دقیقه</p>
    </td>
    <td className="py-3 px-4">
      <p className="text-gray-900">
        {new Date(appointment.date).toLocaleDateString('fa-IR')}
      </p>
      <p className="text-sm text-gray-600">{appointment.time}</p>
    </td>
    <td className="py-3 px-4">
      <p className="font-semibold text-gray-900">
        {appointment.price.toLocaleString()} تومان
      </p>
    </td>
    <td className="py-3 px-4">
      <StatusBadge status={appointment.status} />
    </td>
    <td className="py-3 px-4">
      <ActionButtons />
    </td>
  </tr>
);

const AppointmentsTable = ({ appointments }: { appointments: Appointment[] }) => (
  <div className="overflow-x-auto">
    <table className="w-full">
      <thead>
        <tr className="border-b border-gray-200">
          <th className="text-right py-3 px-4 font-semibold text-gray-900">مشتری</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">آرایشگر</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">خدمات</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">تاریخ و زمان</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">مبلغ</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">وضعیت</th>
          <th className="text-right py-3 px-4 font-semibold text-gray-900">عملیات</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map((appointment) => (
          <AppointmentTableRow key={appointment.id} appointment={appointment} />
        ))}
      </tbody>
    </table>
  </div>
);

const AppointmentsTab = ({ appointments }: { appointments: Appointment[] }) => (
  <motion.div
    key="appointments"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-gray-900">همه نوبت‌ها</h2>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center gap-2">
            <Filter className="w-4 h-4" />
            فیلتر
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            نوبت جدید
          </button>
        </div>
      </div>

      <AppointmentsTable appointments={appointments} />
    </div>
  </motion.div>
);

const BarberCard = ({ barber, index }: { barber: Barber; index: number }) => (
  <motion.div
    className="bg-gray-50 rounded-2xl border border-gray-200 p-6"
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-semibold text-lg">
        {barber.firstName.charAt(0)}
      </div>
      <div className="flex-1">
        <h3 className="font-black text-gray-900 text-lg">
          {barber.firstName} {barber.lastName}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm text-gray-600">{barber.rating}</span>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-600">{barber.experience}</span>
        </div>
      </div>
    </div>

    <p className="text-gray-600 text-sm mb-4">{barber.bio}</p>

    <div className="mb-4">
      <h4 className="font-semibold text-gray-900 text-sm mb-2">تخصص‌ها:</h4>
      <div className="flex flex-wrap gap-2">
        {barber.specialty.map((spec) => (
          <span
            key={spec}
            className="px-3 py-1 bg-white border border-gray-300 rounded-lg text-xs text-gray-700"
          >
            {spec}
          </span>
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
      <div className="text-center">
        <p className="font-bold text-gray-900">{barber.totalAppointments}</p>
        <p className="text-xs text-gray-600">نوبت کل</p>
      </div>
      <ActionButtons />
    </div>
  </motion.div>
);

const BarbersTab = ({ salonData }: { salonData: SalonData }) => (
  <motion.div
    key="barbers"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-gray-900">آرایشگران</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" />
          افزودن آرایشگر
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {salonData.barbers.map((barber, index) => (
          <BarberCard key={barber.id} barber={barber} index={index} />
        ))}
      </div>
    </div>
  </motion.div>
);

const StatCard = ({ title, value, change, icon, color }: {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
}) => (
  <motion.div
    className="bg-white rounded-2xl border border-gray-200 p-6"
    whileHover={{ scale: 1.02 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-xl bg-gradient-to-r ${color} text-white`}>
        {icon}
      </div>
      <span className={`text-sm font-medium ${
        change.startsWith('+') ? 'text-green-600' : 'text-red-600'
      }`}>
        {change}
      </span>
    </div>
    <h3 className="text-2xl font-black text-gray-900 mb-1">{value}</h3>
    <p className="text-gray-600 text-sm">{title}</p>
  </motion.div>
);

const ChartBar = ({ value, label, color, index }: {
  value: number;
  label: string;
  color: string;
  index: number;
}) => (
  <motion.div
    className="flex flex-col items-center gap-2 flex-1"
    initial={{ opacity: 0, scaleY: 0 }}
    animate={{ opacity: 1, scaleY: 1 }}
    transition={{ delay: index * 0.05 }}
  >
    <div className="text-xs text-gray-600">{value}</div>
    <div
      className={`w-full bg-gradient-to-t ${color} rounded-t-lg transition-all hover:opacity-80`}
      style={{ height: `${(value / 120) * 100}%` }}
    />
    <div className="text-xs text-gray-500">{label}</div>
  </motion.div>
);

const ChartCard = ({ title, data, labels, color }: {
  title: string;
  data: number[];
  labels: string[];
  color: string;
}) => (
  <motion.div
    className="bg-white rounded-2xl border border-gray-200 p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
  >
    <h3 className="text-lg font-black text-gray-900 mb-6">{title}</h3>
    <div className="h-48 flex items-end justify-between gap-2">
      {data.map((value: number, index: number) => (
        <ChartBar
          key={index}
          value={value}
          label={labels[index]}
          color={color}
          index={index}
        />
      ))}
    </div>
  </motion.div>
);

const AnalyticsTab = ({ stats }: { stats: Stats }) => {
  const chartData = {
    revenue: [65, 78, 90, 81, 56, 55, 40, 75, 82, 95, 110, 98],
    appointments: [45, 52, 38, 24, 33, 26, 45, 50, 48, 52, 58, 62],
    months: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند']
  };

  return (
    <motion.div
      key="analytics"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* کارت‌های آماری */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="درآمد کل"
          value={stats.totalRevenue.toLocaleString()}
          change="+15.2%"
          icon={<DollarSign className="w-6 h-6" />}
          color="from-green-500 to-emerald-500"
        />
        <StatCard
          title="نوبت‌های تکمیل شده"
          value={stats.completedAppointments.toString()}
          change="+8.7%"
          icon={<ClipboardCheck className="w-6 h-6" />}
          color="from-blue-500 to-cyan-500"
        />
        <StatCard
          title="رضایت مشتریان"
          value={stats.customerSatisfaction.toFixed(1)}
          change="+0.3"
          icon={<Star className="w-6 h-6" />}
          color="from-yellow-500 to-orange-500"
        />
        <StatCard
          title="نوبت‌های در انتظار"
          value={stats.pendingAppointments.toString()}
          change="-2.1%"
          icon={<Clock className="w-6 h-6" />}
          color="from-purple-500 to-pink-500"
        />
      </div>

      {/* نمودارها */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="درآمد ماهانه"
          data={chartData.revenue}
          labels={chartData.months}
          color="from-green-500 to-emerald-500"
        />
        <ChartCard
          title="تعداد نوبت‌ها"
          data={chartData.appointments}
          labels={chartData.months}
          color="from-blue-500 to-cyan-500"
        />
      </div>
    </motion.div>
  );
};

const OverviewTab = ({ quickStats, todayAppointments, salonData, stats, selectedDate }: {
  quickStats: Array<{
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
    color: string;
  }> | null;
  todayAppointments: Appointment[];
  salonData: SalonData;
  stats: Stats;
  selectedDate: string;
}) => (
  <motion.div
    key="overview"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="space-y-6"
  >
    <QuickStats quickStats={quickStats} />

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <TodayAppointments 
        todayAppointments={todayAppointments}
        selectedDate={selectedDate}
      />
      <TopBarbers salonData={salonData} />
    </div>

    <PopularServices stats={stats} />
  </motion.div>
);

const DashboardContent = ({
  activeTab,
  quickStats,
  todayAppointments,
  salonData,
  stats,
  appointments,
  selectedDate
}: {
  activeTab: string;
  quickStats: Array<{
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
    color: string;
  }> | null;
  todayAppointments: Appointment[];
  salonData: SalonData;
  stats: Stats;
  appointments: Appointment[];
  selectedDate: string;
}) => (
  <AnimatePresence mode="wait">
    {activeTab === "overview" && (
      <OverviewTab 
        quickStats={quickStats}
        todayAppointments={todayAppointments}
        salonData={salonData}
        stats={stats}
        selectedDate={selectedDate}
      />
    )}
    
    {activeTab === "appointments" && (
      <AppointmentsTab appointments={appointments} />
    )}
    
    {activeTab === "barbers" && (
      <BarbersTab salonData={salonData} />
    )}
    
    {activeTab === "analytics" && (
      <AnalyticsTab stats={stats} />
    )}
  </AnimatePresence>
);

export default function BarberDashboard() {
  const [salonData, setSalonData] = useState<SalonData | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "appointments" | "barbers" | "analytics">("overview");
  const [selectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(true);

  // داده‌های نمونه
  const sampleData = useMemo(() => ({
    salonData: {
      name: "آرایشگاه مدرن بوکان",
      address: "بوکان، خیابان امام، کوچه ۱۵",
      phone: "044-37234567",
      email: "info@modern-barber.com",
      managerName: "رضا محمدی",
      managerPhone: "09123456789",
      managerEmail: "reza@modern-barber.com",
      barbers: [
        {
          id: "1",
          firstName: "علی",
          lastName: "کریمی",
          phone: "09121112233",
          email: "ali@modern-barber.com",
          experience: "5-10 سال",
          specialty: ["آرایش مردانه", "اصلاح ریش", "استایلینگ"],
          bio: "متخصص در آرایش مردانه و مدل‌های مدرن",
          profileImage: null,
          rating: 4.8,
          totalAppointments: 156
        },
        {
          id: "2",
          firstName: "مریم",
          lastName: "احمدی",
          phone: "09123334455",
          email: "maryam@modern-barber.com",
          experience: "3-5 سال",
          specialty: ["رنگ مو", "هایلایت", "آرایش زنانه"],
          bio: "تخصص در رنگ‌های فانتزی و هایلایت",
          profileImage: null,
          rating: 4.9,
          totalAppointments: 89
        }
      ]
    },
    appointments: [
      {
        id: "1",
        barberId: "1",
        barberName: "علی کریمی",
        customerName: "محمد رضایی",
        customerPhone: "09127778899",
        serviceType: "کوتاهی مو",
        date: "2024-01-15",
        time: "10:00",
        duration: 45,
        status: "completed" as const,
        price: 80000,
        notes: "مدل مدرن و کوتاه"
      },
      {
        id: "2",
        barberId: "2",
        barberName: "مریم احمدی",
        customerName: "فاطمه زارعی",
        customerPhone: "09126667788",
        serviceType: "رنگ مو",
        date: "2024-01-15",
        time: "11:30",
        duration: 90,
        status: "confirmed" as const,
        price: 120000
      },
      {
        id: "3",
        barberId: "1",
        barberName: "علی کریمی",
        customerName: "حسین محمدی",
        customerPhone: "09125556677",
        serviceType: "اصلاح ریش",
        date: "2024-01-15",
        time: "14:00",
        duration: 30,
        status: "pending" as const,
        price: 50000
      }
    ],
    stats: {
      totalRevenue: 12500000,
      monthlyRevenue: 2850000,
      totalAppointments: 245,
      completedAppointments: 218,
      pendingAppointments: 12,
      customerSatisfaction: 4.7,
      popularServices: [
        { service: "کوتاهی مو", count: 120 },
        { service: "اصلاح ریش", count: 65 },
        { service: "رنگ مو", count: 35 },
        { service: "هایلایت", count: 15 },
        { service: "استایلینگ", count: 10 }
      ]
    }
  }), []);

  // شبیه‌سازی بارگذاری داده‌ها
  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true);
      
      // شبیه‌سازی تاخیر بارگذاری
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSalonData(sampleData.salonData);
      setAppointments(sampleData.appointments);
      setStats(sampleData.stats);
      setIsLoading(false);
    };

    loadDashboardData();
  }, [sampleData]);

  // فیلتر نوبت‌های امروز
  const todayAppointments = useMemo(() => {
    return appointments.filter(apt => apt.date === selectedDate);
  }, [appointments, selectedDate]);

  // آمار سریع
  const quickStats = useMemo(() => {
    if (!stats) return null;
    
    return [
      {
        title: "درآمد ماهانه",
        value: stats.monthlyRevenue.toLocaleString(),
        change: "+12.5%",
        icon: <TrendingUp className="w-6 h-6" />,
        color: "from-green-500 to-emerald-500"
      },
      {
        title: "نوبت‌های امروز",
        value: todayAppointments.length.toString(),
        change: "+3",
        icon: <CalendarDays className="w-6 h-6" />,
        color: "from-blue-500 to-cyan-500"
      },
      {
        title: "رضایت مشتریان",
        value: stats.customerSatisfaction.toFixed(1),
        change: "+0.2",
        icon: <Star className="w-6 h-6" />,
        color: "from-yellow-500 to-orange-500"
      },
      {
        title: "آرایشگران فعال",
        value: salonData?.barbers.length.toString() || "0",
        change: "100%",
        icon: <UserCheck className="w-6 h-6" />,
        color: "from-purple-500 to-pink-500"
      }
    ];
  }, [stats, todayAppointments, salonData]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!salonData || !stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-2">
            خطا در بارگذاری داده‌ها
          </h2>
          <p className="text-gray-600">لطفاً صفحه را رفرش کنید</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        salonData={salonData} 
      />

      {/* محتوای اصلی */}
      <div className="pr-64">
        <Header activeTab={activeTab} salonData={salonData} />

        {/* محتوای داشبورد */}
        <main className="p-8">
          <DashboardContent 
            activeTab={activeTab}
            quickStats={quickStats}
            todayAppointments={todayAppointments}
            salonData={salonData}
            stats={stats}
            appointments={appointments}
            selectedDate={selectedDate}
          />
        </main>
      </div>
    </div>
  );
}