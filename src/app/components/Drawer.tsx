// components/Drawer.tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  position?: "right" | "left" | "top" | "bottom";
  size?: "sm" | "md" | "lg" | "xl";
  title?: string;
  showCloseButton?: boolean;
  overlayClassName?: string;
  drawerClassName?: string;
}

export default function Drawer({
  open,
  onClose,
  children,
  position = "right",
  size = "md",
  title,
  showCloseButton = true,
  overlayClassName = "",
  drawerClassName = ""
}: DrawerProps) {
  
  // بستن با کلید Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  // غیرفعال کردن اسکرول بدنه وقتی دراور باز است
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  // تنظیمات سایز
  const sizeClasses = {
    sm: "w-64 max-w-[80vw]",
    md: "w-72 max-w-[85vw]",
    lg: "w-80 max-w-[90vw]",
    xl: "w-96 max-w-[95vw]"
  };

  const heightSizeClasses = {
    sm: "h-48 max-h-[40vh]",
    md: "h-64 max-h-[50vh]",
    lg: "h-80 max-h-[60vh]",
    xl: "h-96 max-h-[70vh]"
  };

  // تنظیمات موقعیت
  const positionClasses = {
    right: "right-0 top-0 h-full",
    left: "left-0 top-0 h-full",
    top: "top-0 left-0 right-0 w-full",
    bottom: "bottom-0 left-0 right-0 w-full"
  };

  const positionAnimations = {
    right: { x: "100%" },
    left: { x: "-100%" },
    top: { y: "-100%" },
    bottom: { y: "100%" }
  };

  const isVertical = position === "right" || position === "left";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`fixed inset-0 z-50 ${overlayClassName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* overlay */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          
          {/* drawer */}
          <motion.aside
            className={`
              absolute 
              ${isVertical ? sizeClasses[size] : heightSizeClasses[size]}
              ${positionClasses[position]}
              bg-white 
              shadow-2xl 
              border 
              border-gray-200
              overflow-hidden
              ${drawerClassName}
            `}
            initial={positionAnimations[position]}
            animate={isVertical ? { x: 0 } : { y: 0 }}
            exit={positionAnimations[position]}
            transition={{ 
              type: "spring", 
              stiffness: 300, 
              damping: 30,
              mass: 0.5
            }}
          >
            {/* هدر دراور */}
            {(title || showCloseButton) && (
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
                {title && (
                  <h2 className="text-lg font-bold truncate">{title}</h2>
                )}
                
                {showCloseButton && (
                  <motion.button
                    onClick={onClose}
                    className="flex-shrink-0 p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.1 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                )}
              </div>
            )}

            {/* محتوای دراور */}
            <div className="h-full overflow-y-auto">
              {children}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}