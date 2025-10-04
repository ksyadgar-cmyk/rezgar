// src/components/BarberCard.tsx

"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Star, Calendar, Award, Zap } from "lucide-react"; // Clock حذف شد
import Image from "next/image";

interface BarberCardProps {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  avatar: string;
  services: string[];
  isAvailable?: boolean;
  onReserve: () => void;
}

function BarberCard({ 
  name, 
  specialty, 
  rating, 
  experience, 
  avatar, 
  services,
  isAvailable = true,
  onReserve 
}: BarberCardProps) {
  // نمایش خدمات به صورت خلاصه
  const displayedServices = services.slice(0, 2);
  const hasMoreServices = services.length > 2;

  return (
    <motion.div
      className="w-full bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 group relative overflow-hidden"
      whileHover={{ 
        scale: 1.02,
        y: -2
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* وضعیت دسترسی */}
      {!isAvailable && (
        <div className="absolute inset-0 bg-gray-500/50 backdrop-blur-[1px] z-10 rounded-xl flex items-center justify-center">
          <div className="bg-gray-800 text-white px-3 py-1 rounded-lg text-xs font-medium">
            🔴 تعطیل
          </div>
        </div>
      )}

      <div className="p-4 flex flex-col items-center text-center">
        {/* آواتار و اطلاعات اصلی */}
        <div className="relative mb-3">
          <div className="relative w-16 h-16">
            <Image
              src={avatar || "/images/default-avatar.jpg"}
              alt={name}
              width={64}
              height={64}
              className="rounded-full object-cover border-2 border-purple-400 group-hover:border-purple-500 transition-colors"
              loading="lazy"
            />
            
            {/* نشانگر وضعیت */}
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
              isAvailable ? 'bg-green-500' : 'bg-gray-400'
            }`} />
          </div>
          
          {/* نشان سابقه کاری */}
          <div className="absolute -top-1 -left-1 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
            <Award className="w-3 h-3" />
            <span>{experience}</span>
          </div>
        </div>

        {/* نام و تخصص */}
        <div className="mb-3">
          <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">
            {name}
          </h3>
          <p className="text-gray-600 text-xs line-clamp-1">
            {specialty}
          </p>
        </div>

        {/* امتیاز و اطلاعات */}
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-gray-700 text-sm font-medium">{rating.toFixed(1)}</span>
          </div>
          
          <div className="flex items-center gap-1 text-gray-500">
            <Zap className="w-4 h-4" />
            <span className="text-gray-600 text-xs">{services.length} خدمت</span>
          </div>
        </div>

        {/* خدمات (به صورت خلاصه) */}
        <div className="w-full mb-3">
          <div className="flex flex-wrap gap-1 justify-center">
            {displayedServices.map((service, index) => (
              <span
                key={index}
                className="bg-purple-100 text-purple-700 px-2 py-1 rounded-lg text-xs font-medium"
              >
                {service}
              </span>
            ))}
            {hasMoreServices && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-xs">
                +{services.length - 2}
              </span>
            )}
          </div>
        </div>

        {/* دکمه رزرو */}
        <motion.button
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            isAvailable 
              ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 active:scale-95' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          onClick={onReserve}
          disabled={!isAvailable}
          whileHover={isAvailable ? { scale: 1.02 } : {}}
          whileTap={isAvailable ? { scale: 0.98 } : {}}
          transition={{ duration: 0.1 }}
        >
          <Calendar className="w-4 h-4" />
          {isAvailable ? 'رزرو نوبت' : 'غیرفعال'}
        </motion.button>
      </div>

      {/* افکت هورور */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}

export default memo(BarberCard);