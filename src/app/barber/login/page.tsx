// src/app/barber/register/page.tsx
"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from 'next/image';
import { 
  User, 
  Phone, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Camera, 
  MapPin, 
  Scissors,
  CheckCircle,
  Users,
  Plus,
  Trash2
} from "lucide-react";

interface BarberFormData {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  experience: string;
  specialty: string[];
  bio: string;
  profileImage: string | null;
}

interface RegisterFormData {
  // اطلاعات آرایشگاه
  salonName: string;
  salonAddress: string;
  salonPhone: string;
  salonEmail: string;
  
  // اطلاعات مدیریت
  managerName: string;
  managerPhone: string;
  managerEmail: string;
  password: string;
  confirmPassword: string;
  
  // آرایشگران
  barbers: BarberFormData[];
  
  // شرایط
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

interface SpecialtyOption {
  id: string;
  name: string;
  icon: string;
}

const BarberRegisterPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<RegisterFormData>({
    salonName: "",
    salonAddress: "",
    salonPhone: "",
    salonEmail: "",
    managerName: "",
    managerPhone: "",
    managerEmail: "",
    password: "",
    confirmPassword: "",
    barbers: [
      {
        id: generateId(),
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        password: "",
        experience: "",
        specialty: [],
        bio: "",
        profileImage: null
      }
    ],
    acceptTerms: false,
    acceptPrivacy: false
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // استفاده از Map برای مدیریت refها
  const fileInputRefs = useRef<Map<string, HTMLInputElement>>(new Map());

  const specialtyOptions: SpecialtyOption[] = [
    { id: "mens-haircut", name: "آرایش مردانه", icon: "💇‍♂️" },
    { id: "womens-haircut", name: "آرایش زنانه", icon: "💇‍♀️" },
    { id: "coloring", name: "رنگ مو", icon: "🎨" },
    { id: "styling", name: "استایلینگ", icon: "✨" },
    { id: "beard-trim", name: "اصلاح ریش", icon: "🧔" },
    { id: "kids-haircut", name: "آرایش کودک", icon: "👶" },
    { id: "bridal", name: "آرایش عروس", icon: "👰" },
    { id: "treatment", name: "درمان مو", icon: "💆" }
  ];

  const experienceOptions = [
    "کمتر از 1 سال",
    "1-3 سال",
    "3-5 سال", 
    "5-10 سال",
    "بیش از 10 سال"
  ];

  function generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  const handleInputChange = useCallback((
    field: keyof RegisterFormData, 
    value: string | boolean | BarberFormData[]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleBarberChange = useCallback((
    barberId: string,
    field: keyof BarberFormData,
    value: string | string[] | null
  ) => {
    setFormData(prev => ({
      ...prev,
      barbers: prev.barbers.map(barber =>
        barber.id === barberId ? { ...barber, [field]: value } : barber
      )
    }));
  }, []);

  const addBarber = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      barbers: [
        ...prev.barbers,
        {
          id: generateId(),
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          password: "",
          experience: "",
          specialty: [],
          bio: "",
          profileImage: null
        }
      ]
    }));
  }, []);

  const removeBarber = useCallback((barberId: string) => {
    if (formData.barbers.length > 1) {
      setFormData(prev => ({
        ...prev,
        barbers: prev.barbers.filter(barber => barber.id !== barberId)
      }));
    }
  }, [formData.barbers.length]);

  const handleProfileImageUpload = useCallback((barberId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleBarberChange(barberId, 'profileImage', e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [handleBarberChange]);

  const handleSpecialtyToggle = useCallback((barberId: string, specialtyId: string) => {
    const barber = formData.barbers.find(b => b.id === barberId);
    if (!barber) return;

    const isSelected = barber.specialty.includes(specialtyId);
    if (isSelected) {
      handleBarberChange(barberId, 'specialty', barber.specialty.filter(id => id !== specialtyId));
    } else {
      handleBarberChange(barberId, 'specialty', [...barber.specialty, specialtyId]);
    }
  }, [formData.barbers, handleBarberChange]);

  const nextStep = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // شبیه‌سازی ثبت نام
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setCurrentStep(5);
    setIsLoading(false);
  }, []);

  const steps = [
    { number: 1, title: "اطلاعات آرایشگاه", icon: <MapPin className="w-4 h-4" /> },
    { number: 2, title: "آرایشگران", icon: <Users className="w-4 h-4" /> },
    { number: 3, title: "مدیریت", icon: <User className="w-4 h-4" /> },
    { number: 4, title: "تأیید نهایی", icon: <CheckCircle className="w-4 h-4" /> }
  ];

  const progress = (currentStep / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* هدر */}
      <motion.header
        className="bg-white/80 backdrop-blur-xl border-b border-purple-100"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/'}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                بوکان‌کات
              </span>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="/barber/login"
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-purple-600 font-medium transition-colors"
              >
                قبلاً ثبت‌نام کرده‌اید؟ ورود
              </a>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* هدر ثبت نام */}
          <motion.div
            className="text-center mb-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <Users className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-black text-gray-900 mb-4">
              ثبت نام <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">آرایشگاه</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              آرایشگاه خود را ثبت کنید و به شبکه حرفه‌ای آرایشگران بوکان بپیوندید
            </p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              {steps.map((step) => (
                <div key={step.number} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      currentStep >= step.number
                        ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step.icon}
                  </div>
                  <span
                    className={`text-sm font-medium mt-2 ${
                      currentStep >= step.number ? "text-purple-600" : "text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {/* Step 1: اطلاعات آرایشگاه */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 shadow-2xl p-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-black text-gray-900 mb-6">اطلاعات آرایشگاه</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        نام آرایشگاه *
                      </label>
                      <input
                        type="text"
                        value={formData.salonName}
                        onChange={(e) => handleInputChange('salonName', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                        placeholder="نام رسمی آرایشگاه خود را وارد کنید"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        آدرس کامل *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute right-3 top-3 w-5 h-5 text-gray-400" />
                        <textarea
                          value={formData.salonAddress}
                          onChange={(e) => handleInputChange('salonAddress', e.target.value)}
                          rows={3}
                          className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none text-gray-900 placeholder-gray-500"
                          placeholder="آدرس کامل آرایشگاه را وارد کنید"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تلفن آرایشگاه *
                        </label>
                        <div className="relative">
                          <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            value={formData.salonPhone}
                            onChange={(e) => handleInputChange('salonPhone', e.target.value)}
                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                            placeholder="شماره تلفن آرایشگاه"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ایمیل آرایشگاه
                        </label>
                        <div className="relative">
                          <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="email"
                            value={formData.salonEmail}
                            onChange={(e) => handleInputChange('salonEmail', e.target.value)}
                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-8">
                    <motion.button
                      type="button"
                      onClick={nextStep}
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      ادامه
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: اطلاعات آرایشگران */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 shadow-2xl p-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-gray-900">آرایشگران</h2>
                    <motion.button
                      type="button"
                      onClick={addBarber}
                      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Plus className="w-4 h-4" />
                      افزودن آرایشگر
                    </motion.button>
                  </div>

                  <div className="space-y-8">
                    {formData.barbers.map((barber, index) => (
                      <motion.div
                        key={barber.id}
                        className="bg-white rounded-2xl border border-gray-200 p-6 relative"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        {formData.barbers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBarber(barber.id)}
                            className="absolute top-4 left-4 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}

                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          آرایشگر {index + 1}
                        </h3>

                        <div className="space-y-6">
                          {/* آپلود عکس پروفایل */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-4">
                              عکس پروفایل
                            </label>
                            <div className="flex items-center gap-6">
                              <div className="relative">
                                <div className="w-20 h-20 bg-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                                  {barber.profileImage ? (
                                    <Image
                                      src={barber.profileImage}
                                      alt="Profile"
                                      width={80}
                                      height={80}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <User className="w-8 h-8 text-gray-400" />
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => fileInputRefs.current.get(barber.id)?.click()}
                                  className="absolute -bottom-2 -right-2 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-purple-600 transition-colors"
                                >
                                  <Camera className="w-4 h-4" />
                                </button>
                                <input
                                  ref={(ref) => {
                                    if (ref) {
                                      fileInputRefs.current.set(barber.id, ref);
                                    } else {
                                      fileInputRefs.current.delete(barber.id);
                                    }
                                  }}
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleProfileImageUpload(barber.id, e)}
                                  className="hidden"
                                />
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  عکس حرفه‌ای آرایشگر را آپلود کنید
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* اطلاعات شخصی */}
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                نام *
                              </label>
                              <input
                                type="text"
                                value={barber.firstName}
                                onChange={(e) => handleBarberChange(barber.id, 'firstName', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                                placeholder="نام آرایشگر"
                                required
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                نام خانوادگی *
                              </label>
                              <input
                                type="text"
                                value={barber.lastName}
                                onChange={(e) => handleBarberChange(barber.id, 'lastName', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                                placeholder="نام خانوادگی آرایشگر"
                                required
                              />
                            </div>
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                شماره تماس *
                              </label>
                              <input
                                type="tel"
                                value={barber.phone}
                                onChange={(e) => handleBarberChange(barber.id, 'phone', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                                placeholder="09xxxxxxxxx"
                                required
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                ایمیل
                              </label>
                              <input
                                type="email"
                                value={barber.email}
                                onChange={(e) => handleBarberChange(barber.id, 'email', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                                placeholder="email@example.com"
                              />
                            </div>
                          </div>

                          {/* اطلاعات حرفه‌ای */}
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                سابقه کار *
                              </label>
                              <select
                                value={barber.experience}
                                onChange={(e) => handleBarberChange(barber.id, 'experience', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900"
                                required
                              >
                                <option value="" className="text-gray-500">انتخاب کنید</option>
                                {experienceOptions.map(option => (
                                  <option key={option} value={option} className="text-gray-900">{option}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                رمز عبور *
                              </label>
                              <input
                                type="password"
                                value={barber.password}
                                onChange={(e) => handleBarberChange(barber.id, 'password', e.target.value)}
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                                placeholder="رمز عبور برای این آرایشگر"
                                required
                              />
                            </div>
                          </div>

                          {/* تخصص‌ها */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-4">
                              تخصص‌ها
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                              {specialtyOptions.map((specialty) => (
                                <motion.button
                                  key={specialty.id}
                                  type="button"
                                  onClick={() => handleSpecialtyToggle(barber.id, specialty.id)}
                                  className={`p-3 rounded-xl border-2 transition-all ${
                                    barber.specialty.includes(specialty.id)
                                      ? "border-purple-500 bg-purple-50 text-purple-700"
                                      : "border-gray-200 bg-white text-gray-700 hover:border-purple-300"
                                  }`}
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  <div className="flex flex-col items-center gap-2">
                                    <span className="text-2xl">{specialty.icon}</span>
                                    <span className="text-xs font-medium">{specialty.name}</span>
                                  </div>
                                </motion.button>
                              ))}
                            </div>
                          </div>

                          {/* بیوگرافی */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              بیوگرافی حرفه‌ای
                            </label>
                            <textarea
                              value={barber.bio}
                              onChange={(e) => handleBarberChange(barber.id, 'bio', e.target.value)}
                              rows={3}
                              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none text-gray-900 placeholder-gray-500"
                              placeholder="در مورد مهارت‌ها و تجربیات این آرایشگر بنویسید..."
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex justify-between mt-8">
                    <motion.button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      بازگشت
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={nextStep}
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      ادامه
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: اطلاعات مدیریت */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 shadow-2xl p-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-black text-gray-900 mb-6">اطلاعات مدیریت</h2>
                  
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          نام مسئول *
                        </label>
                        <input
                          type="text"
                          value={formData.managerName}
                          onChange={(e) => handleInputChange('managerName', e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                          placeholder="نام مسئول آرایشگاه"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          شماره تماس *
                        </label>
                        <input
                          type="tel"
                          value={formData.managerPhone}
                          onChange={(e) => handleInputChange('managerPhone', e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                          placeholder="09xxxxxxxxx"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ایمیل مدیریت *
                      </label>
                      <input
                        type="email"
                        value={formData.managerEmail}
                        onChange={(e) => handleInputChange('managerEmail', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                        placeholder="email@example.com"
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          رمز عبور *
                        </label>
                        <div className="relative">
                          <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                            placeholder="رمز عبور قوی انتخاب کنید"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          تکرار رمز عبور *
                        </label>
                        <div className="relative">
                          <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={formData.confirmPassword}
                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500"
                            placeholder="رمز عبور را تکرار کنید"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between mt-8">
                    <motion.button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      بازگشت
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={nextStep}
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      ادامه
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: تأیید نهایی */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 shadow-2xl p-8"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-black text-gray-900 mb-6">تأیید نهایی</h2>
                  
                  <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-4">خلاصه اطلاعات آرایشگاه</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">نام آرایشگاه:</span>
                        <span className="font-medium mr-2 text-gray-900">{formData.salonName}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">تلفن:</span>
                        <span className="font-medium mr-2 text-gray-900">{formData.salonPhone}</span>
                      </div>
                      <div className="md:col-span-2">
                        <span className="text-gray-600">آدرس:</span>
                        <span className="font-medium mr-2 text-gray-900">{formData.salonAddress}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">مسئول:</span>
                        <span className="font-medium mr-2 text-gray-900">{formData.managerName}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">تلفن مسئول:</span>
                        <span className="font-medium mr-2 text-gray-900">{formData.managerPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                    <h3 className="font-semibold text-gray-900 mb-4">آرایشگران ({formData.barbers.length} نفر)</h3>
                    <div className="space-y-4">
                      {formData.barbers.map((barber) => (
                        <div key={barber.id} className="flex items-center gap-4 p-3 bg-white rounded-xl">
                          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                            {barber.profileImage ? (
                              <Image
                                src={barber.profileImage}
                                alt="Profile"
                                width={48}
                                height={48}
                                className="w-12 h-12 rounded-xl object-cover"
                              />
                            ) : (
                              <User className="w-6 h-6 text-purple-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">
                              {barber.firstName} {barber.lastName}
                            </div>
                            <div className="text-sm text-gray-600">
                              {barber.experience} • {barber.specialty.length} تخصص
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptTerms}
                        onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        required
                      />
                      <span className="text-sm text-gray-700">
                        <a href="/terms" className="text-purple-600 hover:text-purple-700 font-medium">
                          شرایط و ضوابط
                        </a>
                        {" "}را مطالعه کرده‌ام و می‌پذیرم
                      </span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptPrivacy}
                        onChange={(e) => handleInputChange('acceptPrivacy', e.target.checked)}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                        required
                      />
                      <span className="text-sm text-gray-700">
                        <a href="/privacy" className="text-purple-600 hover:text-purple-700 font-medium">
                          حریم خصوصی
                        </a>
                        {" "}را مطالعه کرده‌ام و می‌پذیرم
                      </span>
                    </label>
                  </div>

                  <div className="flex justify-between mt-8">
                    <motion.button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      بازگشت
                    </motion.button>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={{ scale: isLoading ? 1 : 1.02 }}
                      whileTap={{ scale: isLoading ? 1 : 0.98 }}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          در حال ثبت نام...
                        </div>
                      ) : (
                        "ثبت نام نهایی"
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Step 5: موفقیت آمیز */}
              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/90 shadow-2xl p-12 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <CheckCircle className="w-12 h-12 text-white" />
                  </motion.div>
                  
                  <h2 className="text-3xl font-black text-gray-900 mb-4">
                    ثبت نام با موفقیت انجام شد!
                  </h2>
                  
                  <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                    آرایشگاه شما با موفقیت ثبت شد. اطلاعات ورود برای شما و آرایشگران به ایمیل ارسال شد.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                      href="/barber/dashboard"
                      className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      رفتن به پنل مدیریت
                    </motion.a>
                    
                    <motion.a
                      href="/"
                      className="px-8 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      بازگشت به صفحه اصلی
                    </motion.a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BarberRegisterPage;