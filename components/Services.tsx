import React from 'react';
import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import {
  FaCode,
  FaMobileScreenButton,
  FaCartShopping,
  FaMagnifyingGlassChart,
  FaPenNib,
  FaBullhorn,
  FaPalette,
  FaFilm,
} from 'react-icons/fa6';
import { getTranslator, type Language } from '@/lib/i18n';

interface ServiceItem {
  key: string;
  icon: React.ReactNode;
  titleKey: string;
  descKey: string;
  path: string;
  bulletsEn: string[];
  bulletsBn: string[];
  tags: string[];
}

const serviceItems: ServiceItem[] = [
  {
    key: 'web',
    icon: <FaCode className="w-5 h-5" />,
    titleKey: 'webDevTitle',
    descKey: 'webDevDesc',
    path: '/services/web-development',
    bulletsEn: [
      'Custom Next.js & React web applications',
      'Sub-second speed & Core Web Vitals tuning',
      'WordPress, Shopify & headless CMS builds',
      'Enterprise security & responsive UX',
    ],
    bulletsBn: [
      'কাস্টম Next.js ও React ওয়েব অ্যাপ',
      'সাব-সেকেন্ড স্পিড ও কোর ওয়েব ভাইটালস',
      'WordPress, Shopify ও হেডলেস CMS',
      'এন্টারপ্রাইজ সিকিউরিটি ও রেসপনসিভ ইউএক্স',
    ],
    tags: ['Next.js', 'React', 'CMS'],
  },
  {
    key: 'app',
    icon: <FaMobileScreenButton className="w-5 h-5" />,
    titleKey: 'appDevTitle',
    descKey: 'appDevDesc',
    path: '/services/app-development',
    bulletsEn: [
      'iOS & Android cross-platform engineering',
      'Smooth native gestures & offline sync',
      'Secure REST & real-time cloud APIs',
      'App Store & Play Store launch support',
    ],
    bulletsBn: [
      'iOS ও Android ক্রস-প্ল্যাটফর্ম অ্যাপ',
      'স্মুথ নেটিভ পারফরম্যান্স ও অফলাইন সিঙ্ক',
      'সুরক্ষিত ক্লাউড API ইন্টিগ্রেশন',
      'অ্যাপ স্টোর ও প্লে স্টোর পাবলিশ সাপোর্ট',
    ],
    tags: ['React Native', 'Flutter', 'iOS/Android'],
  },
  {
    key: 'ecommerce',
    icon: <FaCartShopping className="w-5 h-5" />,
    titleKey: 'ecommerceTitle',
    descKey: 'ecommerceDesc',
    path: '/services/ecommerce',
    bulletsEn: [
      'Conversion-optimized storefront design',
      'bKash, Nagad, SSLCommerz & Stripe setup',
      'Automated inventory & order workflows',
      'Fast checkout & retention funnels',
    ],
    bulletsBn: [
      'হাই-কনভার্শন অনলাইন স্টোর ডিজাইন',
      'বিকাশ, নগদ, SSLCommerz ও Stripe গেটওয়ে',
      'অটোমেটেড ইনভেন্টরি ও অর্ডার ম্যানেজমেন্ট',
      'দ্রুত চেকআউট ও রিটার্নিং কাস্টমার ফানেল',
    ],
    tags: ['Shopify', 'Custom Store', 'Payments'],
  },
  {
    key: 'seo',
    icon: <FaMagnifyingGlassChart className="w-5 h-5" />,
    titleKey: 'seoTitle',
    descKey: 'seoDesc',
    path: '/services/seo',
    bulletsEn: [
      'Deep technical SEO & schema architecture',
      'High-intent local & global keyword ranking',
      'Google Ads PPC & search dominance',
      'Monthly rank & ROI transparency reports',
    ],
    bulletsBn: [
      'টেকনিক্যাল এসইও ও স্কিমা আর্কিটেকচার',
      'লোকাল ও গ্লোবাল কিওয়ার্ড ১ম পেজ র‍্যাঙ্ক',
      'গুগল অ্যাডস PPC ও সার্চ ক্যাম্পেইন',
      'মাসিক র‍্যাঙ্কিং ও ROI রিপোর্ট',
    ],
    tags: ['Technical SEO', 'Google Ads', 'Local SEO'],
  },
  {
    key: 'uiux',
    icon: <FaPenNib className="w-5 h-5" />,
    titleKey: 'uiuxTitle',
    descKey: 'uiuxDesc',
    path: '/services/ui-ux',
    bulletsEn: [
      'User research, flows & wireframing',
      'Interactive clickable Figma prototypes',
      'Reusable token-based design systems',
      'Conversion rate optimization (CRO)',
    ],
    bulletsBn: [
      'ইউজার রিসার্চ, ফ্লো ও ওয়্যারফ্রেমিং',
      'ইন্টারেক্টিভ ক্লিকেবল ফিগমা প্রোটোটাইপ',
      'রিইউজেবল ডিজাইন সিস্টেম ও কম্পোনেন্ট',
      'কনভার্শন রেট অপ্টিমাইজেশন (CRO)',
    ],
    tags: ['Figma', 'Prototyping', 'Design System'],
  },
  {
    key: 'social',
    icon: <FaBullhorn className="w-5 h-5" />,
    titleKey: 'socialTitle',
    descKey: 'socialDesc',
    path: '/services/marketing-sales',
    bulletsEn: [
      'High-ROAS Meta (FB & IG) paid campaigns',
      'Full-funnel lead generation & retargeting',
      'Content calendars & community growth',
      'Pixel, CAPI & conversion tracking setup',
    ],
    bulletsBn: [
      'হাই-ROAS ফেসবুক ও ইনস্টাগ্রাম অ্যাডস',
      'ফুল-ফানেল লিড জেনারেশন ও রিটার্গেটিং',
      'কনটেন্ট ক্যালেন্ডার ও কমিউনিটি গ্রোথ',
      'পিক্সেল, CAPI ও কনভার্শন ট্র্যাকিং',
    ],
    tags: ['Meta Ads', 'Lead Gen', 'Growth'],
  },
  {
    key: 'brand',
    icon: <FaPalette className="w-5 h-5" />,
    titleKey: 'brandingTitle',
    descKey: 'brandingDesc',
    path: '/services/graphics-design',
    bulletsEn: [
      'Distinctive logo & visual identity kits',
      'Typography, color & brand guidelines',
      'Ad creatives, pitch decks & packaging',
      'Print-ready & social media templates',
    ],
    bulletsBn: [
      'আকর্ষণীয় লোগো ও পূর্ণাঙ্গ ব্র্যান্ড কিট',
      'টাইপোগ্রাফি, কালার ও ব্র্যান্ড গাইডলাইন',
      'অ্যাড ক্রিয়েটিভ, পিচ ডেক ও প্যাকেজিং',
      'সোশ্যাল মিডিয়া ও প্রিন্ট টেমপ্লেট',
    ],
    tags: ['Identity', 'Logo', 'Creatives'],
  },
  {
    key: 'media',
    icon: <FaFilm className="w-5 h-5" />,
    titleKey: 'mediaTitle',
    descKey: 'mediaDesc',
    path: '/services/video-production',
    bulletsEn: [
      'Commercial promos & brand films',
      '2D/3D motion graphics & product reels',
      'High-retention short-form ad edits',
      'Scriptwriting, color grading & sound',
    ],
    bulletsBn: [
      'কমার্শিয়াল প্রোমো ও ব্র্যান্ড ফিল্ম',
      '২ডি/৩ডি মোশন গ্রাফিক্স ও প্রোডাক্ট রিলস',
      'হাই-রিটেনশন শর্ট-ফর্ম ভিডিও অ্যাড',
      'স্ক্রিপ্টিং, কালার গ্রেডিং ও সাউন্ড',
    ],
    tags: ['Commercials', 'Motion', 'Reels'],
  },
];

interface ServicesProps {
  language: Language;
}

export default function Services({ language }: ServicesProps) {
  const t = getTranslator(language);

  return (
    <section
      id="services"
      className="relative overflow-hidden py-16 md:py-24 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute -top-16 -left-16 size-72 rounded-full bg-[#F472B6]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 size-80 rounded-full bg-[#9D224D]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {language === 'bn' ? 'কোর সার্ভিসেস' : 'CORE SERVICES'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {t('servicesTitle')}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {t('servicesDesc')}
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-6">
          {serviceItems.map((service, index) => {
            const bullets = language === 'bn' ? service.bulletsBn : service.bulletsEn;
            const colClasses =
              index === 6 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2';

            return (
              <div key={service.key} className={`card-3d-wrapper ${colClasses}`}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#F3D4E3] dark:border-white/10 bg-white/80 dark:bg-[#1B0C13]/85 p-5 md:p-6 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60 hover:shadow-lift">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7A173A] via-[#9D224D] to-[#F472B6] opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-[#D9467A]/10 blur-2xl transition-colors duration-300 group-hover:bg-[#F472B6]/22" />

                  <div className="inline-flex size-10 md:size-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#7A173A] to-[#9D224D] text-white shadow-glass">
                    {service.icon}
                  </div>

                  <Link href={service.path} className="mt-4 block">
                    <h3 className="font-heading text-lg md:text-xl font-semibold leading-7 text-[#1F0D15] dark:text-white transition-colors group-hover:text-[#9D224D] dark:group-hover:text-[#F472B6]">
                      {t(service.titleKey)}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
                    {t(service.descKey)}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#4A3841] dark:text-white/80">
                    {bullets.map((item, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex size-4 flex-shrink-0 items-center justify-center rounded-full border border-[#D9467A]/45 text-[#9D224D] dark:text-[#F472B6]">
                          <FiCheck className="w-2.5 h-2.5" />
                        </span>
                        <span className="leading-5">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#F3D4E3] dark:border-white/12 bg-[#FDF7FA] dark:bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#7A173A] dark:text-[#FCE7F3]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <Link
                      href={service.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9D224D] dark:text-[#F472B6] transition-colors hover:text-[#7A173A] dark:hover:text-[#FCE7F3] group/link"
                    >
                      <span>{t('learnMore')}</span>
                      <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
