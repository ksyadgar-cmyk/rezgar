"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Eye, 
  EyeOff, 
  LogIn, 
  User, 
  Phone, 
  Lock, 
  Sparkles, 
  Shield,
  Smartphone,
  Star,
  Calendar,
  Scissors,
  Heart,
  Zap,
  Crown
} from "lucide-react";
import Link from "next/link";

interface LoginFormData {
  phone: string;
  password: string;
  rememberMe: boolean;
}

interface SecurityCode {
  digit1: string;
  digit2: string;
  digit3: string;
  digit4: string;
}

const CustomerLoginPage: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    phone: "",
    password: "",
    rememberMe: false
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [securityCode, setSecurityCode] = useState<SecurityCode>({
    digit1: "", digit2: "", digit3: "", digit4: ""
  });
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [floatingIcons, setFloatingIcons] = useState<Array<{id: number, x: number, y: number, delay: number}>>([]);

  // ایجاد آیکون‌های شناور
  useEffect(() => {
    const icons = [];
    for (let i = 0; i < 8; i++) {
      icons.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2
      });
    }
    setFloatingIcons(icons);
  }, []);

  const handleInputChange = useCallback((field: keyof LoginFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSecurityCodeChange = useCallback((digit: keyof SecurityCode, value: string) => {
    if (/^\d?$/.test(value)) {
      setSecurityCode(prev => ({ ...prev, [digit]: value }));
      
      // حرکت خودکار به خانه بعدی
      if (value && digit !== 'digit4') {
        const nextDigit = `digit${parseInt(digit.replace('digit', '')) + 1}` as keyof SecurityCode;
        const nextInput = document.getElementById(nextDigit);
        if (nextInput) {
          (nextInput as HTMLInputElement).focus();
        }
      }
    }
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, digit: keyof SecurityCode) => {
    if (e.key === 'Backspace' && !securityCode[digit] && digit !== 'digit1') {
      const prevDigit = `digit${parseInt(digit.replace('digit', '')) - 1}` as keyof SecurityCode;
      setSecurityCode(prev => ({ ...prev, [prevDigit]: "" }));
      const prevInput = document.getElementById(prevDigit);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  }, [securityCode]);

  const handleLogin = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // شبیه‌سازی فرآیند لاگین
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setCurrentStep(2);
    setIsLoading(false);
  }, []);

  const handleTwoFactorVerify = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // شبیه‌سازی تأیید دو مرحله‌ای
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setCurrentStep(3);
    setIsLoading(false);
  }, []);

  const benefits = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "رزرو آنلاین نوبت",
      description: "در هر زمان و مکان نوبت خود را رزرو کنید"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "امتیازدهی به آرایشگران",
      description: "تجربه خود را با دیگران به اشتراک بگذارید"
    },
    {
      icon: <Crown className="w-6 h-6" />,
      title: "تخفیف‌های ویژه",
      description: "از تخفیف‌های انحصاری اعضا بهره‌مند شوید"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "آرایشگران منتخب",
      description: "به بهترین آرایشگران شهر دسترسی داشته باشید"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* آیکون‌های شناور در پس‌زمینه */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map((icon) => (
          <motion.div
            key={icon.id}
            className="absolute text-white/10"
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8 + icon.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Scissors className="w-8 h-8" />
          </motion.div>
        ))}
      </div>

      {/* هدر */}
      <motion.header
        className="relative z-10 bg-white/10 backdrop-blur-xl border-b border-white/20"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <Scissors className="w-6 h-6 text-white" />
                </motion.div>
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white">
                  بوکان‌کات
                </span>
                <span className="text-xs text-purple-200 -mt-1">پلتفرم رزرو آرایشگاه</span>
              </div>
            </Link>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/customer/register"
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                <User className="w-4 h-4" />
                ثبت نام مشتری
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* بخش ویژگی‌ها */}
          <motion.div
            className="hidden lg:block space-y-8"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div>
              <motion.h1 
                className="text-5xl font-black text-white mb-6 leading-tight"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                به جامعه
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  مشتریان ویژه
                </span>
                <br />
                بپیوندید
              </motion.h1>
              <motion.p 
                className="text-xl text-purple-200 mb-8 leading-relaxed"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                تجربه‌ای متفاوت از رزرو نوبت آرایشگاه با امکانات ویژه برای شما
              </motion.p>
            </div>

            <div className="grid gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  className="flex items-center gap-6 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.02, 
                    backgroundColor: "rgba(255, 255, 255, 0.15)",
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.div
                    className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl text-white shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-lg mb-2">{benefit.title}</h3>
                    <p className="text-purple-200 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* آمار */}
            <motion.div
              className="grid grid-cols-3 gap-4 mt-8"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white">۵۰۰+</div>
                <div className="text-purple-300 text-sm">آرایشگر فعال</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">۱۰۰۰+</div>
                <div className="text-purple-300 text-sm">نوبت روزانه</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">۹۸%</div>
                <div className="text-purple-300 text-sm">رضایت مشتریان</div>
              </div>
            </motion.div>
          </motion.div>

          {/* فرم لاگین */}
          <motion.div
            className="flex justify-center items-center"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="w-full max-w-md">
              <motion.div
                className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-8 relative overflow-hidden"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* افکت شیشه‌ای */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-3xl" />
                
                {/* هدر فرم */}
                <div className="text-center mb-8 relative z-10">
                  <motion.div
                    className="mx-auto w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-purple-500/30"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <User className="w-8 h-8 text-white" />
                  </motion.div>
                  <motion.h2 
                    className="text-2xl font-black text-white mb-2"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    ورود مشتریان
                  </motion.h2>
                  <motion.p 
                    className="text-purple-200"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    به حساب کاربری خود وارد شوید
                  </motion.p>
                </div>

                {/* Progress Steps */}
                <div className="flex justify-center mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <motion.div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                            currentStep >= step
                              ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                              : "bg-white/20 text-white/60"
                          }`}
                          whileHover={{ scale: 1.1 }}
                        >
                          {step}
                        </motion.div>
                        {step < 3 && (
                          <motion.div
                            className={`w-8 h-1 mx-2 transition-all ${
                              currentStep > step
                                ? "bg-gradient-to-r from-purple-500 to-pink-500"
                                : "bg-white/20"
                            }`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: step * 0.1 }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {/* Step 1: Login Form */}
                  {currentStep === 1 && (
                    <motion.form
                      key="step1"
                      onSubmit={handleLogin}
                      className="space-y-6 relative z-10"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* فیلد شماره تماس */}
                      <div>
                        <label className="block text-sm font-semibold text-white mb-3">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4" />
                            شماره تماس
                          </div>
                        </label>
                        <motion.div
                          className="relative"
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <Phone className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full pr-12 pl-4 py-4 bg-white/10 border-2 border-white/20 rounded-2xl focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 text-white placeholder-purple-300 transition-all backdrop-blur-sm"
                            placeholder="09xxxxxxxxx"
                            required
                          />
                        </motion.div>
                      </div>

                      {/* فیلد رمز عبور */}
                      <div>
                        <label className="block text-sm font-semibold text-white mb-3">
                          <div className="flex items-center gap-2">
                            <Lock className="w-4 h-4" />
                            رمز عبور
                          </div>
                        </label>
                        <motion.div
                          className="relative"
                          whileHover={{ scale: 1.02 }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                          <input
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={(e) => handleInputChange('password', e.target.value)}
                            className="w-full pr-12 pl-12 py-4 bg-white/10 border-2 border-white/20 rounded-2xl focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 text-white placeholder-purple-300 transition-all backdrop-blur-sm"
                            placeholder="رمز عبور خود را وارد کنید"
                            required
                          />
                          <motion.button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300 hover:text-white transition-colors"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </motion.button>
                        </motion.div>
                      </div>

                      {/* Remember Me & Forgot Password */}
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <input
                              type="checkbox"
                              checked={formData.rememberMe}
                              onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                              className="w-5 h-5 text-purple-500 rounded focus:ring-purple-400 bg-white/10 border-white/20"
                            />
                          </motion.div>
                          <span className="text-white text-sm">مرا به خاطر بسپار</span>
                        </label>
                        <motion.a
                          href="/forgot-password"
                          className="text-sm text-purple-300 hover:text-white font-semibold transition-colors"
                          whileHover={{ scale: 1.05 }}
                        >
                          رمز عبور را فراموش کرده‌اید؟
                        </motion.a>
                      </div>

                      {/* دکمه ورود */}
                      <motion.button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-purple-500/30 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-3 relative overflow-hidden"
                        whileHover={{ scale: isLoading ? 1 : 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] animate-shine" />
                        {isLoading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                            />
                            <span>در حال ورود...</span>
                          </>
                        ) : (
                          <>
                            <LogIn className="w-5 h-5" />
                            <span>ورود به حساب کاربری</span>
                            <Zap className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}

                  {/* Step 2: Two-Factor Authentication */}
                  {currentStep === 2 && (
                    <motion.form
                      key="step2"
                      onSubmit={handleTwoFactorVerify}
                      className="space-y-6 relative z-10"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-center">
                        <motion.div
                          className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <Shield className="w-8 h-8 text-white" />
                        </motion.div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          تأیید دو مرحله‌ای
                        </h3>
                        <p className="text-purple-200 text-sm mb-6">
                          کد ۴ رقمی ارسال شده به شماره 
                          <span className="font-bold text-white"> {formData.phone} </span>
                          را وارد کنید
                        </p>
                      </div>

                      <div className="flex justify-center gap-3">
                        {(['digit1', 'digit2', 'digit3', 'digit4'] as (keyof SecurityCode)[]).map((digit) => (
                          <motion.input
                            key={digit}
                            id={digit}
                            type="text"
                            maxLength={1}
                            value={securityCode[digit]}
                            onChange={(e) => handleSecurityCodeChange(digit, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, digit)}
                            className="w-16 h-16 text-center text-2xl font-bold bg-white/10 border-2 border-white/20 rounded-2xl focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 text-white transition-all backdrop-blur-sm"
                            required
                            whileHover={{ scale: 1.05 }}
                            whileFocus={{ scale: 1.05 }}
                          />
                        ))}
                      </div>

                      <div className="text-center">
                        <motion.button
                          type="button"
                          className="text-sm text-purple-300 hover:text-white font-semibold transition-colors"
                          whileHover={{ scale: 1.05 }}
                        >
                          ارسال مجدد کد (۱:۵۹)
                        </motion.button>
                      </div>

                      <motion.button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 px-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-green-500/30 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-3"
                        whileHover={{ scale: isLoading ? 1 : 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isLoading ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                            />
                            در حال تأیید...
                          </>
                        ) : (
                          <>
                            <Shield className="w-5 h-5" />
                            تأیید هویت
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}

                  {/* Step 3: Success */}
                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      className="text-center space-y-6 relative z-10"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <motion.div
                        className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                      >
                        <Sparkles className="w-10 h-10 text-white" />
                      </motion.div>
                      
                      <motion.h3
                        className="text-2xl font-black text-white"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        خوش آمدید!
                      </motion.h3>
                      
                      <motion.p
                        className="text-purple-200 text-lg"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        ورود شما با موفقیت انجام شد
                      </motion.p>

                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="space-y-4"
                      >
                        <motion.button
                          onClick={() => window.location.href = '/customer/dashboard'}
                          className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-purple-500/30 transform hover:scale-[1.02] transition-all duration-200"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          رفتن به پنل کاربری
                        </motion.button>
                        
                        <motion.button
                          onClick={() => window.location.href = '/salons'}
                          className="w-full py-3 px-6 border-2 border-white/20 text-white rounded-2xl font-semibold hover:bg-white/10 transition-all"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          مشاهده آرایشگاه‌ها
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* فوتر فرم */}
                <div className="mt-8 pt-6 border-t border-white/20 text-center relative z-10">
                  <p className="text-purple-200 text-sm">
                    حساب کاربری ندارید؟{" "}
                    <motion.a
                      href="/customer/register"
                      className="text-white font-semibold hover:text-purple-300 transition-colors"
                      whileHover={{ scale: 1.05 }}
                    >
                      ثبت نام کنید
                    </motion.a>
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* افکت‌های اضافی */}
      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(200%) rotate(45deg); }
        }
        .animate-shine {
          animation: shine 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default CustomerLoginPage;