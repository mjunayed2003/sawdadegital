import React from 'react';
import Link from 'next/link';
import { FiArrowUpRight, FiShoppingCart, FiTrendingUp, FiShield, FiCheckCircle } from 'react-icons/fi';
import type { Language } from '@/lib/i18n';

interface FlagshipSolutionsProps {
  language: Language;
}

export default function FlagshipSolutions({ language }: FlagshipSolutionsProps) {
  return (
    <section
      id="flagship-systems"
      className="relative py-16 md:py-24 bg-gradient-to-b from-transparent via-[#FCE7F3]/30 dark:via-[#9D224D]/10 to-transparent transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {language === 'bn' ? 'ফ্ল্যাগশিপ সলিউশন' : 'SAWDA PLATFORMS'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {language === 'bn'
              ? 'ব্যবসা স্কেল করার জন্য প্রস্তুত ডিজিটাল সিস্টেম'
              : 'Production-Ready Systems Built to Scale Revenue'}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {language === 'bn'
              ? 'ই-কমার্স অটোমেশন থেকে শুরু করে ফুল-ফানেল এসইও ও অ্যাডস ড্যাশবোর্ড—আমাদের প্রমাণিত ব্লুপ্রিন্ট আপনার গ্রোথকে ত্বরান্বিত করে।'
              : 'Proven commerce architectures and performance marketing systems tailored to your business operations from day one.'}
          </p>
        </div>

        <div className="mx-auto mt-8 md:mt-12 grid grid-cols-1 max-w-5xl gap-5 md:grid-cols-2 md:gap-8">
          {/* Card 1: Sawda Commerce Suite */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#F3D4E3] dark:border-white/12 bg-white/85 dark:bg-[#1B0C13]/88 p-5 md:p-6 backdrop-blur-md shadow-[0_12px_36px_rgba(42,8,21,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7A173A] to-[#9D224D]" />

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9D224D] dark:text-[#F472B6]">
                {language === 'bn' ? 'ই-কমার্স অপারেটিং লেয়ার' : 'COMMERCE SUITE'}
              </span>
              <span className="rounded-full border border-[#F3D4E3] dark:border-white/15 bg-[#FCE7F3]/60 dark:bg-[#9D224D]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A173A] dark:text-[#FCE7F3]">
                {language === 'bn' ? 'ফ্ল্যাগশিপ সলিউশন' : 'Flagship Solution'}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7A173A] to-[#9D224D] text-white shadow-glass">
                <FiShoppingCart className="w-5 h-5" />
              </span>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-[#1F0D15] dark:text-white">
                {language === 'bn' ? 'সাওদা কমার্স স্যুট' : 'Sawda Commerce Suite'}
              </h3>
            </div>

            <p className="mt-2.5 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
              {language === 'bn'
                ? 'বিকাশ, নগদ, SSLCommerz ও কুরিয়ার অটোমেশনসহ দ্রুতগতির কাস্টম স্টোরফ্রন্ট এবং রিয়েল-টাইম অর্ডার ম্যানেজমেন্ট।'
                : 'Lightning-fast storefronts with automated inventory, local & global payment gateways (bKash, Nagad, Stripe), and courier sync.'}
            </p>

            <div className="mt-5 rounded-xl border border-white/15 bg-gradient-to-br from-[#210610] via-[#3A0B1D] to-[#5E122E] p-3.5 md:p-4 text-white shadow-inner">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#F472B6]" />
                  <span className="size-2 rounded-full bg-[#FCE7F3]/60" />
                  <span className="size-2 rounded-full bg-white/30" />
                </div>
                <span className="font-mono text-[10px] text-white/60">commerce.sawdadigital.com</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-white/10 bg-white/[0.06] p-2.5">
                  <div className="text-[10px] text-white/60">Orders</div>
                  <div className="mt-0.5 font-heading text-sm font-bold text-[#FCE7F3]">1,482</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.06] p-2.5">
                  <div className="text-[10px] text-white/60">Checkout</div>
                  <div className="mt-0.5 font-heading text-sm font-bold text-[#F9A8D4]">0.8s</div>
                </div>
                <div className="rounded-lg border border-[#F472B6]/40 bg-[#F472B6]/15 p-2.5">
                  <div className="text-[10px] text-white/75">CVR Lift</div>
                  <div className="mt-0.5 font-heading text-sm font-bold text-white">+240%</div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/65">
                <span className="inline-flex items-center gap-1 text-[#FCE7F3]">
                  <FiShield className="w-3 h-3 text-[#F472B6]" />
                  Payment gateways verified
                </span>
                <span className="font-mono">v2.4.0</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Next.js / Shopify', 'bKash & Stripe', 'Courier Sync', 'Inventory'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#F3D4E3] dark:border-white/12 bg-[#FDF7FA] dark:bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#7A173A] dark:text-[#FCE7F3]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="border-t border-[#F3D4E3]/70 dark:border-white/10 pt-4">
                <Link
                  href="/services/ecommerce"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9D224D] dark:text-[#F472B6] transition-colors hover:text-[#7A173A] dark:hover:text-[#FCE7F3]"
                >
                  <span>{language === 'bn' ? 'কমার্স সলিউশন দেখুন' : 'Explore Commerce Suite'}</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Sawda Growth & SEO Engine */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-[#F3D4E3] dark:border-white/12 bg-white/85 dark:bg-[#1B0C13]/88 p-5 md:p-6 backdrop-blur-md shadow-[0_12px_36px_rgba(42,8,21,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D9467A] to-[#F472B6]" />

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D9467A] dark:text-[#F472B6]">
                {language === 'bn' ? 'এসইও ও পারফরম্যান্স ইঞ্জিন' : 'GROWTH ENGINE'}
              </span>
              <span className="rounded-full border border-[#F3D4E3] dark:border-white/15 bg-[#FCE7F3]/60 dark:bg-[#9D224D]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A173A] dark:text-[#FCE7F3]">
                {language === 'bn' ? 'ফ্ল্যাগশিপ সলিউশন' : 'Flagship Solution'}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#9D224D] to-[#D9467A] text-white shadow-glass">
                <FiTrendingUp className="w-5 h-5" />
              </span>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-[#1F0D15] dark:text-white">
                {language === 'bn' ? 'সাওদা গ্রোথ ও এসইও ইঞ্জিন' : 'Sawda Growth & SEO Engine'}
              </h3>
            </div>

            <p className="mt-2.5 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
              {language === 'bn'
                ? 'টেকনিক্যাল এসইও, কিওয়ার্ড র‍্যাঙ্ক ট্র্যাকিং এবং মেটা ও গুগল অ্যাডসের সমন্বয়ে ধারাবাহিক অর্গানিক ও পেইড সেলস বৃদ্ধি।'
                : 'Unified technical SEO, Page-1 keyword frameworks, and high-ROAS Meta & Google Ads funnels with transparent reporting.'}
            </p>

            <div className="mt-5 rounded-xl border border-white/15 bg-gradient-to-br from-[#210610] via-[#3A0B1D] to-[#5E122E] p-3.5 md:p-4 text-white shadow-inner">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#F472B6]" />
                  <span className="size-2 rounded-full bg-[#FCE7F3]/60" />
                  <span className="size-2 rounded-full bg-white/30" />
                </div>
                <span className="font-mono text-[10px] text-white/60">growth.sawdadigital.com</span>
              </div>

              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs">
                  <span className="text-white/85">Google Page-1 Keywords</span>
                  <span className="font-heading font-bold text-[#FCE7F3]">#1 — #3</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-xs">
                  <span className="text-white/85">Meta + Google Ads ROAS</span>
                  <span className="font-heading font-bold text-[#F9A8D4]">4.8x Avg</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-white/65">
                <span className="inline-flex items-center gap-1 text-[#FCE7F3]">
                  <FiCheckCircle className="w-3 h-3 text-[#F472B6]" />
                  CAPI &amp; GA4 telemetry active
                </span>
                <span className="font-mono">Live</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Technical SEO', 'Google Ads', 'Meta CAPI', 'GA4 Reporting'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#F3D4E3] dark:border-white/12 bg-[#FDF7FA] dark:bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#7A173A] dark:text-[#FCE7F3]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-5">
              <div className="border-t border-[#F3D4E3]/70 dark:border-white/10 pt-4">
                <Link
                  href="/services/seo"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9D224D] dark:text-[#F472B6] transition-colors hover:text-[#7A173A] dark:hover:text-[#FCE7F3]"
                >
                  <span>{language === 'bn' ? 'গ্রোথ ও এসইও দেখুন' : 'Explore Growth Engine'}</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
