import React from 'react';
import Link from 'next/link';
import Hero3D from './Hero3D';
import type { Language } from '@/lib/i18n';
import { FaPaintBrush } from 'react-icons/fa';
import { LuPalette } from 'react-icons/lu';

export default function Hero({ language }: { language: Language }) {
  return (
    <section className="relative bg-[#FAFAFA] dark:bg-[#111111] py-12 sm:py-16 md:py-24 overflow-hidden lg:min-h-[85vh] flex items-center transition-colors duration-300">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-8 items-center">
          
          <div 
            className="max-w-3xl animate-fade-up"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white dark:bg-[#262626] border border-gray-200 dark:border-white/10 text-[#9D224D] text-xs font-black mb-8 shadow-sm tracking-wide uppercase">
              <LuPalette className="w-4 h-4" />
              {language === 'bn' ? 'ব্র্যান্ডিং ও গ্রাফিক্স ডিজাইন' : 'BRANDING & DESIGN SUITE'}
            </div>
            
            <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-black text-[#111827] dark:text-white tracking-tight leading-[1.08]">
              {language === 'bn' 
                ? 'আইকনিক ব্র্যান্ড আইডেন্টিটি ও প্রিমিয়াম ডিজাইন।' 
                : 'Iconic visual identities crafted to lead.'}
            </h1>
            
            <p className="mt-5 sm:mt-8 text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
              {language === 'bn'
                ? 'লোগো ডিজাইন, ব্র্যান্ড বুক গাইডলাইন, প্যাকেজিং এবং ডিজিটাল বিজ্ঞাপন ক্রিয়েটিভ—যা আপনার ব্র্যান্ডকে বাজারে অনন্য ও স্মরণীয় করে তুলবে।'
                : 'Bespoke logo systems, brand guidelines, packaging design, and high-impact digital creatives that set you apart in any market.'}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3.5 sm:gap-5">
              <Link href="#pricing" className="bg-[#9D224D] hover:bg-[#7A173A] text-white font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-full transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(255,127,17,0.5)] hover:-translate-y-1 flex items-center justify-center gap-2">
                <FaPaintBrush className="w-3.5 h-3.5" />
                {language === 'bn' ? 'ডিজাইন প্যাকেজ দেখুন' : 'View Packages'}
              </Link>
              <Link href="/contact" className="bg-white dark:bg-[#1a1a1a] hover:bg-gray-100 dark:hover:bg-white/10 text-[#262626] dark:text-white border border-gray-200 dark:border-white/10 font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-full transition-all duration-300 flex items-center justify-center">
                {language === 'bn' ? 'ব্র্যান্ড কনসালটেশন' : 'Brand Consultation'}
              </Link>
            </div>
          </div>

          <div
            className="relative w-full flex justify-center items-center"
          >
            <Hero3D />
          </div>
          
        </div>
      </div>
    </section>
  );
}
