import React from 'react';
import type { Language } from '@/lib/i18n';
import { localizeServiceCategories } from '@/data/servicePackages';
import ServicePackagesClient from '@/components/expertise/ServicePackagesClient';

interface ServicePackagesProps {
  language: Language;
  initialCategory?: string;
  hideHeader?: boolean;
  hideCategories?: boolean;
}

export default function ServicePackages({
  language,
  initialCategory = 'web-development',
  hideHeader = false,
  hideCategories = false,
}: ServicePackagesProps) {
  const categories = localizeServiceCategories(
    language,
    hideCategories ? initialCategory : undefined
  );

  return (
    <section
      id="service-packages"
      className={`${
        hideHeader ? 'pt-2 pb-16 md:pb-20' : 'py-16 md:py-20'
      } bg-[#FAFAFA] dark:bg-[#0f0f11] relative overflow-hidden transition-colors duration-300`}
    >
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#9D224D]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#FCE7F3] dark:bg-[#262626] border border-[#334155]/30 dark:border-white/10 text-[#262626] dark:text-white text-xs font-black tracking-widest mb-4 uppercase shadow-sm">
              {language === 'bn' ? 'স্বচ্ছ ও সাশ্রয়ী প্যাকেজ' : 'TRANSPARENT SERVICE PACKAGES'}
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight mb-4">
              {language === 'bn'
                ? 'আপনার জন্য পারফেক্ট সার্ভিস প্যাকেজ বেছে নিন'
                : 'Choose Your Tailored Service Package'}
            </h2>

            <p className="text-slate-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
              {language === 'bn'
                ? 'বেসিক, স্ট্যান্ডার্ড ও প্রিমিয়াম অপশন থেকে নির্বাচন করুন এবং প্রয়োজনে কাস্টম চেকবক্স দিয়ে নিজের মতো করে অ্যাড-অন যুক্ত করুন।'
                : 'Select from our verified tiers or customize deliverables with modular add-ons to fit your exact business scope.'}
            </p>
          </div>
        )}

        <ServicePackagesClient
          language={language}
          categories={categories}
          initialCategory={initialCategory}
          hideCategories={hideCategories}
        />
      </div>
    </section>
  );
}
