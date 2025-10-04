// src/components/SearchBar.tsx
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, LazyMotion, domAnimation } from "framer-motion";
import { Search, MapPin, Filter } from "lucide-react";

interface SearchFilters {
  query: string;
  location: string;
  selectedFilter: string;
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  className?: string;
}

const FILTER_OPTIONS = [
  "همه",
  "آرایشگر مرد",
  "آرایشگر زن",
  "محبوب ترین",
];

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, className = "" }) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [selectedFilter, setSelectedFilter] = useState<string>("همه");

  // استفاده از debounce برای جستجوی بلادرنگ
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch({ 
        query: searchQuery, 
        location, 
        selectedFilter 
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, location, selectedFilter, onSearch]);

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
  }, []);

  const handleFilterClick = useCallback((filter: string): void => {
    setSelectedFilter(filter);
  }, []);

  const updateSearchQuery = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const updateLocation = useCallback((value: string) => {
    setLocation(value);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return searchQuery || location || selectedFilter !== "همه";
  }, [searchQuery, location, selectedFilter]);

  return (
    <LazyMotion features={domAnimation}>
      <motion.div
        className={`bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg border border-gray-200 p-4 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* فیلد جستجو */}
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="جستجوی آرایشگر، سالن یا خدمات..."
                value={searchQuery}
                onChange={(e) => updateSearchQuery(e.target.value)}
                className="w-full p-3 pr-10 rounded-xl bg-white border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-gray-900 text-sm placeholder-gray-500 transition-colors"
                dir="rtl"
              />
            </div>

            {/* فیلد موقعیت */}
            <div className="relative">
              <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="موقعیت مکانی..."
                value={location}
                onChange={(e) => updateLocation(e.target.value)}
                className="w-full p-3 pr-10 rounded-xl bg-white border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-gray-900 text-sm placeholder-gray-500 transition-colors"
                dir="rtl"
              />
            </div>
          </div>

          {/* فیلترها */}
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-gray-700 font-medium text-sm">فیلترها:</span>

            {FILTER_OPTIONS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterClick(filter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  selectedFilter === filter
                    ? "bg-purple-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* وضعیت جستجو */}
          {hasActiveFilters && (
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                در حال جستجو...
              </div>
            </motion.div>
          )}
        </form>
      </motion.div>
    </LazyMotion>
  );
};

export default SearchBar;