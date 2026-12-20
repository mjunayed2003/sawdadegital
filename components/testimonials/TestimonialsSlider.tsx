"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

export interface TestimonialReview {
  quote: string;
  name: string;
  role: string;
  service: string;
  image: string;
  stars: number;
}

interface TestimonialsSliderProps {
  reviews: TestimonialReview[];
}

export default function TestimonialsSlider({ reviews }: TestimonialsSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const current = reviews[activeIndex];

  return (
    <div className="max-w-4xl mx-auto relative">
      <div className="relative bg-white dark:bg-[#1a1a1a] rounded-[2rem] p-8 md:p-14 shadow-xl border border-[#FCE7F3] dark:border-white/10 overflow-hidden group transition-colors duration-300 min-h-[360px] flex flex-col justify-between">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#334155] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#9D224D] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" />

        <div key={activeIndex} className="relative z-10 animate-fade-up">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <FaQuoteLeft className="text-3xl text-[#9D224D] opacity-70" />
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#9D224D]/10 text-[#9D224D] border border-[#9D224D]/20">
                {current.service}
              </span>
            </div>
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(current.stars)].map((_, i) => (
                <FaStar key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
          </div>

          <p className="text-lg md:text-xl text-[#262626] dark:text-white font-medium leading-relaxed mb-8">
            &ldquo;{current.quote}&rdquo;
          </p>

          <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/10">
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#9D224D] shadow-md flex-shrink-0">
              <Image
                src={current.image}
                alt={current.name}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#262626] dark:text-white transition-colors duration-300">
                {current.name}
              </h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium transition-colors duration-300">
                {current.role}
              </p>
            </div>
          </div>
        </div>

        <div className="absolute right-6 bottom-8 z-20 hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))}
            className="w-9 h-9 rounded-full bg-[#FAFAFA] dark:bg-[#262626] hover:bg-[#9D224D] hover:text-white text-gray-600 dark:text-gray-300 border border-[#FCE7F3] dark:border-white/10 flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Previous Review"
          >
            <FaChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % reviews.length)}
            className="w-9 h-9 rounded-full bg-[#FAFAFA] dark:bg-[#262626] hover:bg-[#9D224D] hover:text-white text-gray-600 dark:text-gray-300 border border-[#FCE7F3] dark:border-white/10 flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Next Review"
          >
            <FaChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center gap-3 mt-10">
        {reviews.map((_, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              activeIndex === idx
                ? 'w-10 h-2.5 bg-[#9D224D] shadow-sm'
                : 'w-2.5 h-2.5 bg-[#FCE7F3] dark:bg-[#262626] hover:bg-[#334155]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
