"use client";

import { memo, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Calendar, MapPin, ChevronDown, Users, Phone as PhoneIcon, Scissors } from "lucide-react";
import Image from "next/image";
import { Salon, Barber } from "../types";

interface SalonCardProps {
  salon: Salon;
  isExpanded: boolean;
  onToggle: () => void;
  onReserve: (barber: Barber, salonName: string) => void;
}

function SalonCard({ salon, isExpanded, onToggle, onReserve }: SalonCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [barberImagesLoaded, setBarberImagesLoaded] = useState<{ [key: string]: boolean }>({});

  const handleBarberReserve = useCallback(
    (barber: Barber, e: React.MouseEvent) => {
      e.stopPropagation();
      onReserve(barber, salon.salonName);
    },
    [onReserve, salon.salonName]
  );

  const handleToggleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onToggle();
    },
    [onToggle]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onToggle();
      }
    },
    [onToggle]
  );

  const handleImageLoad = useCallback(() => setImageLoaded(true), []);

  const handleBarberImageLoad = useCallback(
    (barberId: string) => {
      setBarberImagesLoaded((prev) => ({ ...prev, [barberId]: true }));
    },
    []
  );

  const visibleBarbers = isExpanded ? salon.barbers : [];

  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 touch-manipulation"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      layout
    >
      {/* هدر کارت */}
      <div
        className="relative h-32 bg-gradient-to-r from-purple-500 to-indigo-600 cursor-pointer active:scale-95 transition-transform"
        onClick={handleToggleClick}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-expanded={isExpanded}
        aria-label={`${salon.salonName} - ${salon.location}`}
      >
        <div className="absolute -bottom-6 right-4">
          <div className="relative w-16 h-16">
            <Image
              src={salon.avatar || "/images/default-salon.jpg"}
              alt={salon.salonName}
              width={64}
              height={64}
              className={`rounded-2xl border-4 border-white shadow-lg object-cover transition-all duration-500 ${
                imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              loading="lazy"
              onLoad={handleImageLoad}
            />
            {!imageLoaded && <div className="absolute inset-0 bg-gray-200 rounded-2xl animate-pulse" />}
          </div>
        </div>

        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.4, type: "spring" }}>
            <ChevronDown className="w-5 h-5 text-white" />
          </motion.div>
        </div>

        <div className="absolute bottom-3 left-4 text-white">
          <h3 className="font-bold text-lg mb-1 drop-shadow-md">{salon.salonName}</h3>
          <div className="flex items-center gap-1 text-sm opacity-90">
            <MapPin className="w-4 h-4" />
            <span>{salon.location}</span>
          </div>
        </div>
      </div>

      {/* محتوای کارت */}
      <div className="p-5 pt-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-200">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold text-gray-800">{salon.rating}</span>
            <span className="text-xs text-gray-600">({salon.reviewCount || 0} نظر)</span>
          </div>

          <div className="flex items-center gap-1 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">{salon.barbers.length} آرایشگر</span>
          </div>
        </div>

        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-3 text-gray-700">
            <PhoneIcon className="w-4 h-4 text-purple-600 flex-shrink-0" />
            <span className="text-sm font-medium dir-ltr">{salon.phone}</span>
          </div>

          <div className="flex items-start gap-3 text-gray-600">
            <MapPin className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
            <span className="text-sm leading-relaxed">{salon.address}</span>
          </div>
        </div>

        {/* دکمه تعاملی */}
        <motion.button
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200 shadow-lg"
          onClick={handleToggleClick}
          whileTap={{ scale: 0.95 }}
        >
          <Calendar className="w-5 h-5" />
          {isExpanded ? "بستن لیست آرایشگرها" : "مشاهده آرایشگرها"}
        </motion.button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
              layout
            >
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-purple-600" />
                  آرایشگران این سالن:
                </h4>
                <div className="space-y-3">
                  {visibleBarbers.map((barber, index) => (
                    <motion.div
                      key={barber.id}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all duration-300 group"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1, type: "spring", stiffness: 200 }}
                      layout
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="relative w-12 h-12 flex-shrink-0">
                          <Image
                            src={barber.avatar || "/images/default-avatar.jpg"}
                            alt={barber.name}
                            width={48}
                            height={48}
                            className={`rounded-xl object-cover border-2 border-white shadow-md transition-all duration-500 ${
                              barberImagesLoaded[barber.id] ? "opacity-100 scale-100" : "opacity-0 scale-95"
                            }`}
                            loading="lazy"
                            onLoad={() => handleBarberImageLoad(barber.id)}
                          />
                          {!barberImagesLoaded[barber.id] && <div className="absolute inset-0 bg-gray-200 rounded-xl animate-pulse" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-800 text-base mb-1 line-clamp-1">{barber.name}</h4>
                          <p className="text-purple-600 text-sm font-medium mb-1 line-clamp-1">{barber.specialty}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span>سابقه: {barber.experience}</span>
                            {barber.rating && (
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span>{barber.rating}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <motion.button
                        onClick={(e) => handleBarberReserve(barber, e)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 active:scale-95 transition-all duration-200 flex-shrink-0 ml-3 focus:outline-none focus:ring-4 focus:ring-green-200 shadow-lg"
                        aria-label={`رزرو نوبت با ${barber.name}`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">رزرو</span>
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default memo(SalonCard);
