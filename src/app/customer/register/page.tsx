// src/app/customer/register/page.tsx
"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Phone, 
  Eye, 
  EyeOff, 
  CheckCircle,
  ArrowLeft,
  Sparkles,
  Scissors,
  Shield,
  Heart,
  Zap,
  Crown
} from "lucide-react";
import Link from "next/link";

interface RegisterFormData {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
  acceptTerms?: string;
}

const CustomerRegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleInputChange = useCallback((field: keyof RegisterFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // پاک کردن خطا هنگام تایپ
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  }, [errors]);

  const validateStep1 = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "نام خود را وارد کنید";
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = "نام باید حداقل ۲ حرف باشد";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "نام خانوادگی خود را وارد کنید";
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = "نام خانوادگی باید حداقل ۲ حرف باشد";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "شماره تماس را وارد کنید";
    } else if (!/^09[0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = "شماره تماس معتبر نیست";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const validateStep2 = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.password) {
      newErrors.password = "رمز عبور را وارد کنید";
    } else if (formData.password.length < 6) {
      newErrors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "تکرار رمز عبور را وارد کنید";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "رمز عبور و تکرار آن یکسان نیستند";
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = "لطفاً قوانین را بپذیرید";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const nextStep = useCallback(() => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  }, [currentStep, validateStep1, validateStep2]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentStep === 2 && validateStep2()) {
      setIsLoading(true);
      
      // شبیه‌سازی ثبت نام
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setCurrentStep(3);
      setIsLoading(false);
    }
  }, [currentStep, validateStep2]);

  const benefits = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "رزرو آنی",
      description: "در کمتر از ۳۰ ثانیه نوبت بگیرید",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Crown className="w-5 h-5" />,
      title: "آرایشگران VIP",
      description: "به بهترین آرایشگران دسترسی دارید",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "تضمین کیفیت",
      description: "با گارانتی رضایت ۱۰۰٪",
      color: "from-green-500 to-blue-500"
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "تجربه لاکچری",
      description: "محیطی لوکس و خدمات درجه یک",
      color: "from-red-500 to-pink-500"
    }
  ];

  const floatingShapes = [
    { top: "10%", left: "5%", delay: 0 },
    { top: "20%", right: "10%", delay: 0.5 },
    { bottom: "30%", left: "15%", delay: 1 },
    { bottom: "15%", right: "5%", delay: 1.5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      {/* اشکال شناور در پس‌زمینه */}
      {floatingShapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute w-8 h-8 opacity-10"
          initial={{ y: 0, rotate: 0 }}
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 8,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
          }}
        >
          <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
        </motion.div>
      ))}

      {/* هدر با افکت شیشه‌ای */}
      <motion.header 
        className="bg-white/80 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div 
                className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Scissors className="w-5 h-5 text-white" />
              </motion.div>
              <div>
                <motion.span 
                  className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  بوکان‌کات
                </motion.span>
                <span className="text-xs text-gray-500 block">تجربه‌ای لاکچری از آرایشگاه</span>
              </div>
            </Link>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/customer/login"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-xl font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300"
              >
                ورود به حساب
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* هدر صفحه با افکت‌های پویا */}
          <motion.div
            className="text-center mb-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg relative"
              whileHover={{ scale: 1.1, rotate: 5 }}
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ 
                rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <User className="w-8 h-8 text-white" />
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-30"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            <motion.h1 
              className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              ثبت نام مشتری
            </motion.h1>
            <motion.p 
              className="text-gray-600 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              به خانواده <span className="font-semibold text-purple-600">بوکان‌کات</span> بپیوندید
            </motion.p>
          </motion.div>

          {/* Progress Steps با انیمیشن */}
          <motion.div 
            className="flex justify-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-gray-200/60">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <motion.div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-all ${
                      currentStep >= step
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg border-transparent"
                        : "bg-white text-gray-500 border-gray-300"
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {currentStep > step ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      step
                    )}
                  </motion.div>
                  {step < 3 && (
                    <motion.div
                      className={`w-8 h-1 mx-3 transition-all ${
                        currentStep > step 
                          ? "bg-gradient-to-r from-blue-500 to-purple-500" 
                          : "bg-gray-200"
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: currentStep > step ? 1 : 0.5 }}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* فرم ثبت نام */}
            <div className="lg:col-span-2">
              <motion.div
                className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/60 p-6 relative overflow-hidden"
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                {/* افکت گرادیان پشت */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                
                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {/* Step 1: اطلاعات شخصی */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        className="space-y-6"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                          اطلاعات شخصی
                        </h2>
                        <p className="text-gray-600 mb-6">لطفا اطلاعات خود را با دقت وارد کنید</p>

                        <div className="grid md:grid-cols-2 gap-6">
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                          >
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                              نام *
                            </label>
                            <input
                              type="text"
                              value={formData.firstName}
                              onChange={(e) => handleInputChange('firstName', e.target.value)}
                              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                                errors.firstName 
                                  ? 'border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-blue-500 hover:border-gray-300'
                              }`}
                              placeholder="مثل: علی"
                            />
                            {errors.firstName && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm mt-2 flex items-center gap-1"
                              >
                                • {errors.firstName}
                              </motion.p>
                            )}
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                              نام خانوادگی *
                            </label>
                            <input
                              type="text"
                              value={formData.lastName}
                              onChange={(e) => handleInputChange('lastName', e.target.value)}
                              className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                                errors.lastName 
                                  ? 'border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-blue-500 hover:border-gray-300'
                              }`}
                              placeholder="مثل: محمدی"
                            />
                            {errors.lastName && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm mt-2 flex items-center gap-1"
                              >
                                • {errors.lastName}
                              </motion.p>
                            )}
                          </motion.div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <label className="block text-sm font-semibold text-gray-700 mb-3">
                            شماره تماس *
                          </label>
                          <div className="relative">
                            <Phone className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              className={`w-full pr-12 pl-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                                errors.phone 
                                  ? 'border-red-500 bg-red-50' 
                                  : 'border-gray-200 focus:border-blue-500 hover:border-gray-300'
                              }`}
                              placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                            />
                          </div>
                          {errors.phone && (
                            <motion.p
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="text-red-500 text-sm mt-2 flex items-center gap-1"
                            >
                              • {errors.phone}
                            </motion.p>
                          )}
                          <p className="text-gray-500 text-sm mt-3 flex items-center gap-1">
                            <Shield className="w-4 h-4" />
                            شماره شما نزد ما محفوظ است
                          </p>
                        </motion.div>

                        <motion.button
                          type="button"
                          onClick={nextStep}
                          className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl group"
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <span>ادامه</span>
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <ArrowLeft className="w-5 h-5" />
                          </motion.div>
                        </motion.button>
                      </motion.div>
                    )}

                    {/* Step 2: رمز عبور و قوانین */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        className="space-y-6"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <motion.button
                            type="button"
                            onClick={prevStep}
                            className="p-2 text-gray-500 hover:text-gray-700 transition-colors hover:bg-gray-100 rounded-lg"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <ArrowLeft className="w-5 h-5" />
                          </motion.button>
                          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            امنیت حساب
                          </h2>
                        </div>
                        <p className="text-gray-600 mb-6">رمز عبور امنی برای خود انتخاب کنید</p>

                        <div className="space-y-6">
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                          >
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                              رمز عبور *
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                className={`w-full pr-12 pl-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                                  errors.password 
                                    ? 'border-red-500 bg-red-50' 
                                    : 'border-gray-200 focus:border-blue-500 hover:border-gray-300'
                                }`}
                                placeholder="حداقل ۶ کاراکتر"
                              />
                              <motion.button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </motion.button>
                            </div>
                            {errors.password && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm mt-2 flex items-center gap-1"
                              >
                                • {errors.password}
                              </motion.p>
                            )}
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                              تکرار رمز عبور *
                            </label>
                            <div className="relative">
                              <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={formData.confirmPassword}
                                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                className={`w-full pr-12 pl-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 ${
                                  errors.confirmPassword 
                                    ? 'border-red-500 bg-red-50' 
                                    : 'border-gray-200 focus:border-blue-500 hover:border-gray-300'
                                }`}
                                placeholder="رمز عبور را تکرار کنید"
                              />
                              <motion.button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                              >
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </motion.button>
                            </div>
                            {errors.confirmPassword && (
                              <motion.p
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-red-500 text-sm mt-2 flex items-center gap-1"
                              >
                                • {errors.confirmPassword}
                              </motion.p>
                            )}
                          </motion.div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 border border-blue-200/50"
                        >
                          <label className="flex items-start gap-3 cursor-pointer group">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <input
                                type="checkbox"
                                checked={formData.acceptTerms}
                                onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 mt-1"
                              />
                            </motion.div>
                            <div className="text-sm text-gray-700">
                              <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                قوانین و شرایط استفاده
                              </span> را مطالعه کرده‌ام و می‌پذیرم
                              {errors.acceptTerms && (
                                <motion.p
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  className="text-red-500 text-sm mt-2 flex items-center gap-1"
                                >
                                  • {errors.acceptTerms}
                                </motion.p>
                              )}
                            </div>
                          </label>
                        </motion.div>

                        <motion.button
                          type="submit"
                          disabled={isLoading}
                          className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                          whileHover={{ scale: isLoading ? 1 : 1.02, y: isLoading ? 0 : -2 }}
                          whileTap={{ scale: 0.98 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          {isLoading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                              />
                              در حال ثبت نام...
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-6 h-6" />
                              تکمیل ثبت نام
                            </>
                          )}
                        </motion.button>
                      </motion.div>
                    )}

                    {/* Step 3: موفقیت آمیز */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        className="text-center space-y-8 py-8"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100 }}
                      >
                        <motion.div
                          className="relative"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        >
                          <motion.div
                            className="w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl relative"
                            animate={{ 
                              rotate: [0, 5, -5, 0],
                              scale: [1, 1.05, 1]
                            }}
                            transition={{ 
                              rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                              scale: { duration: 2, repeat: Infinity }
                            }}
                          >
                            <Sparkles className="w-12 h-12 text-white" />
                            <motion.div
                              className="absolute -inset-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl blur-lg opacity-50"
                              animate={{ opacity: [0.3, 0.6, 0.3] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            />
                          </motion.div>
                          
                          {/* کانفتی */}
                          <motion.div
                            className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full"
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{ scale: [0, 1, 0], rotate: 180 }}
                            transition={{ duration: 1, delay: 0.5 }}
                          />
                          <motion.div
                            className="absolute -bottom-2 -left-4 w-6 h-6 bg-pink-400 rounded-full"
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{ scale: [0, 1, 0], rotate: -180 }}
                            transition={{ duration: 1, delay: 0.7 }}
                          />
                        </motion.div>
                        
                        <motion.h3 
                          className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          ثبت نام با موفقیت انجام شد!
                        </motion.h3>
                        
                        <motion.p 
                          className="text-gray-600 text-lg"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.5 }}
                        >
                          خوش آمدید <span className="font-semibold text-purple-600">{formData.firstName} عزیز</span> 👋
                        </motion.p>

                        <motion.p 
                          className="text-gray-500"
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.6 }}
                        >
                          حالا می‌توانید از بهترین خدمات آرایشگاهی بهره‌مند شوید
                        </motion.p>

                        <div className="space-y-4 pt-4">
                          <motion.button
                            onClick={() => window.location.href = '/customer/dashboard'}
                            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 }}
                          >
                            🎯 شروع رزرو نوبت
                          </motion.button>
                          
                          <motion.button
                            onClick={() => window.location.href = '/salons'}
                            className="w-full py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all duration-300"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8 }}
                          >
                            ✨ مشاهده آرایشگاه‌ها
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </motion.div>
            </div>

            {/* بخش مزایا */}
            <div className="lg:col-span-1">
              <motion.div
                className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/60 p-6 sticky top-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 text-center">
                  چرا بوکان‌کات؟ ✨
                </h3>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit.title}
                      className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-200/60 hover:border-gray-300 transition-all duration-300 group hover:shadow-lg"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {benefit.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-sm group-hover:text-gray-800 transition-colors">
                          {benefit.title}
                        </h4>
                        <p className="text-gray-600 text-xs mt-1">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-blue-900 text-sm">
                      پشتیبانی VIP
                    </h4>
                  </div>
                  <p className="text-blue-700 text-xs mb-3">
                   ۲۴/۷ در کنار شما هستیم برای بهترین تجربه
                  </p>
                  <div className="text-blue-600 text-sm font-bold dir-ltr text-center">
                    ۰۹۱۴ ۱۲۳ ۴۵۶۷
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* فوتر */}
          <motion.div 
            className="text-center mt-8 text-gray-500 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <p>
              با ثبت نام، با {" "}
              <Link href="/terms" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                قوانین و مقررات
              </Link>{" "}
              موافقت می‌کنید
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CustomerRegisterPage;