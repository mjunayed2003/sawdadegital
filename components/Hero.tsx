import React from 'react';
import Link from 'next/link';
import { FiArrowRight, FiCheck, FiTrendingUp, FiLayers, FiZap, FiActivity, FiShoppingBag, FiCpu, FiGlobe } from 'react-icons/fi';
import { LuLayers, LuLayoutDashboard } from 'react-icons/lu';
import { getTranslator, type Language } from '@/lib/i18n';

interface HeroProps {
  language: Language;
}

export default function Hero({ language }: HeroProps) {
  const t = getTranslator(language);

  const capabilityPills = [
    language === 'bn' ? 'কাস্টম ওয়েব ও অ্যাপস' : 'Custom Web & Mobile Apps',
    language === 'bn' ? 'ডেটা-ড্রিভেন এসইও ও অ্যাডস' : 'Data-Driven SEO & Ads',
    language === 'bn' ? 'স্কেলেবল ব্র্যান্ড গ্রোথ' : 'Scalable Brand Systems',
  ];

  const miniStats = [
    {
      value: '8+',
      label: language === 'bn' ? 'কোর ডিজিটাল সার্ভিস' : 'Core Service Areas',
    },
    {
      value: '100%',
      label: language === 'bn' ? 'কাস্টম ইঞ্জিনিয়ার্ড' : 'Custom-Built Solutions',
    },
    {
      value: 'ROI+',
      label: language === 'bn' ? 'বিজনেস-ফার্স্ট ডেলিভারি' : 'Growth-First Delivery',
    },
  ];

  const kpiCards = [
    {
      icon: <FiTrendingUp className="w-4 h-4 text-[#FCE7F3]" />,
      value: '+240%',
      label: language === 'bn' ? 'সেলস গ্রোথ' : 'Avg. Conversion Lift',
      barWidth: 'w-14',
    },
    {
      icon: <FiZap className="w-4 h-4 text-[#F472B6]" />,
      value: '98/100',
      label: language === 'bn' ? 'পেজস্পিড স্কোর' : 'Core Web Vitals',
      barWidth: 'w-12',
    },
    {
      icon: <FiLayers className="w-4 h-4 text-[#FCE7F3]" />,
      value: '120+',
      label: language === 'bn' ? 'ডেলিভার্ড প্রজেক্ট' : 'Projects Shipped',
      barWidth: 'w-11',
    },
    {
      icon: <FiActivity className="w-4 h-4 text-[#F472B6]" />,
      value: 'Live',
      label: language === 'bn' ? 'গ্রোথ অ্যানালিটিক্স' : 'Growth Ops Active',
      barWidth: 'w-10',
    },
  ];

  const liveModules = [
    {
      icon: <FiCpu className="w-4 h-4 text-[#FCE7F3]" />,
      title: language === 'bn' ? 'ওয়েব ও মোবাইল ইঞ্জিন' : 'Web & Mobile Engineering',
      desc: language === 'bn' ? 'Next.js, React Native ও কাস্টম ই-কমার্স আর্কিটেকচার' : 'Next.js, React Native & high-converting commerce stacks',
      status: '99.9%',
    },
    {
      icon: <FiGlobe className="w-4 h-4 text-[#F472B6]" />,
      title: language === 'bn' ? 'এসইও ও পারফরম্যান্স অ্যাডস' : 'SEO & Performance Marketing',
      desc: language === 'bn' ? 'গুগল ১ম পেজ র‍্যাঙ্কিং, মেটা ও গুগল অ্যাডস ফানেল' : 'Page-1 Google rankings, Meta & Google Ads scaling',
      status: 'Active',
    },
    {
      icon: <FiShoppingBag className="w-4 h-4 text-[#FCE7F3]" />,
      title: language === 'bn' ? 'ব্র্যান্ডিং ও ইউআই/ইউএক্স স্টুডিও' : 'UI/UX & Brand Production',
      desc: language === 'bn' ? 'কনভার্শন-ফার্স্ট ফিগমা সিস্টেম ও সিনেমাটিক মিডিয়া' : 'Conversion-first Figma systems & commercial media',
      status: 'Synced',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-sawda-dark-band text-white">
      <div className="pointer-events-none absolute inset-0 bg-eng-grid-42 opacity-[0.14]" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F472B6]/20 blur-3xl spotlight-drift" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-96 w-96 rounded-full bg-[#9D224D]/45 blur-3xl spotlight-drift-slow" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:min-h-[calc(100vh-2rem)] pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pt-28 lg:pb-24">
          {/* Left Column */}
          <div className="w-full max-w-2xl min-w-0 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] min-[380px]:text-[11px] sm:text-xs font-semibold text-white/90 backdrop-blur-md max-w-full">
              <LuLayers className="w-3.5 h-3.5 shrink-0 text-[#F472B6]" />
              <span className="truncate">
                {language === 'bn'
                  ? 'ওয়েব ও অ্যাপ • ডিজিটাল মার্কেটিং • এসইও ও ব্র্যান্ডিং'
                  : 'Web & Apps • Digital Marketing • SEO & Brand Systems'}
              </span>
            </div>

            <h1 className="mt-5 sm:mt-6 font-heading text-[1.95rem] min-[380px]:text-[2.2rem] sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-[-0.02em] text-white">
              {t('unlockYour')} {t('brands')}{' '}
              <span className="bg-gradient-to-r from-[#FCE7F3] via-[#F9A8D4] to-[#F472B6] bg-clip-text text-transparent">
                {t('potential')}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-lg leading-7 sm:leading-8 text-white/78">
              {t('heroDesc')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FCE7F3] px-6 py-3.5 md:px-7 md:py-3.5 text-sm md:text-base font-semibold text-[#2A0815] shadow-[0_18px_44px_rgba(244,114,182,0.32)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_22px_52px_rgba(244,114,182,0.48)] active:scale-[0.98]"
              >
                <span>{language === 'bn' ? 'ফ্রি কনসালটেশন নিন' : 'Get a Free Consultation'}</span>
                <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-6 py-3.5 md:px-7 md:py-3.5 text-sm md:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#F472B6]/70 hover:bg-white/14 active:scale-[0.98]"
              >
                <span>{language === 'bn' ? 'আমাদের সার্ভিস দেখুন' : 'Explore Services'}</span>
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {capabilityPills.map((pill, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/88 backdrop-blur-sm"
                >
                  <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#F472B6]/25 text-[#FCE7F3]">
                    <FiCheck className="w-2.5 h-2.5" />
                  </span>
                  <span>{pill}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {miniStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="min-w-0 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 py-2.5 sm:px-3.5 sm:py-3 backdrop-blur-md"
                >
                  <div className="font-heading text-base sm:text-xl font-bold text-[#FCE7F3]">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[10px] sm:text-xs leading-tight text-white/70 break-words">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Glass Command Console Mockup */}
          <div className="relative w-full min-w-0 animate-fade-up-delay-1">
            <div className="hidden sm:flex float-gentle absolute -left-5 -top-5 z-20 items-center gap-2.5 rounded-xl border border-white/20 bg-[#2A0815]/90 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_14px_35px_rgba(0,0,0,0.35)]">
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#9D224D] text-[#FCE7F3]">
                <FiShoppingBag className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-white">
                  {language === 'bn' ? 'ই-কমার্স' : 'E-Commerce'}
                </div>
                <div className="text-[11px] text-[#F9A8D4]">
                  {language === 'bn' ? 'অর্ডার সিঙ্কড' : 'Orders synced'}
                </div>
              </div>
            </div>

            <div className="hidden sm:flex float-gentle-reverse absolute -bottom-5 -right-4 z-20 items-center gap-3 rounded-xl border border-white/20 bg-[#2A0815]/92 px-4 py-2.5 backdrop-blur-xl shadow-[0_14px_35px_rgba(0,0,0,0.35)]">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-white/60">
                  {language === 'bn' ? 'গ্রোথ হেলথ' : 'Growth Health'}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-heading text-base font-bold text-[#FCE7F3]">98%</span>
                  <span className="text-[11px] text-[#F9A8D4]">
                    {language === 'bn' ? 'ক্যাম্পেইন সচল' : 'Campaigns active'}
                  </span>
                </div>
              </div>
              <span className="size-2.5 rounded-full bg-[#F472B6] shadow-[0_0_12px_#F472B6] animate-pulse" />
            </div>

            <div className="group relative rounded-2xl sm:rounded-3xl border border-white/14 bg-white/[0.04] p-3 sm:p-5 backdrop-blur-3xl shadow-[0_24px_70px_rgba(0,0,0,0.38),inset_0_1px_2px_rgba(255,255,255,0.16)]">
              <div className="rounded-2xl border border-white/10 bg-[#1B050E]/85 p-3.5 sm:p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2.5 border-b border-white/10 pb-3.5 min-w-0">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="inline-flex size-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#9D224D] to-[#D9467A] text-white shadow-glass">
                      <LuLayoutDashboard className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-heading text-sm font-semibold text-white">
                        Sawda Command
                      </div>
                      <div className="truncate text-[11px] text-white/60">
                        {language === 'bn' ? 'ডিজিটাল গ্রোথ ও ইঞ্জিনিয়ারিং লেয়ার' : 'Digital growth & engineering layer'}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F472B6]/45 bg-[#F472B6]/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#FCE7F3]">
                    <span className="size-1.5 rounded-full bg-[#F472B6] animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                  {kpiCards.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/10 bg-white/[0.045] p-3 transition-colors hover:border-[#F472B6]/40 hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#9D224D]/45 border border-white/10">
                          {kpi.icon}
                        </span>
                        <span className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                          <span className={`block h-full ${kpi.barWidth} rounded-full bg-gradient-to-r from-[#D9467A] to-[#FCE7F3]`} />
                        </span>
                      </div>
                      <div className="mt-3 font-heading text-lg sm:text-xl font-bold text-white">
                        {kpi.value}
                      </div>
                      <div className="text-[11px] text-white/65">{kpi.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  {liveModules.map((mod, idx) => (
                    <div
                      key={idx}
                      className="flex min-w-0 items-center justify-between gap-2.5 sm:gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2.5 sm:px-3.5 transition-colors hover:border-[#F472B6]/35 hover:bg-white/[0.06]"
                    >
                      <div className="flex flex-1 items-center gap-2.5 sm:gap-3 min-w-0">
                        <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#9D224D]/40 border border-white/10">
                          {mod.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-heading text-xs sm:text-sm font-semibold text-white">
                            {mod.title}
                          </div>
                          <div className="truncate text-[11px] text-white/60">
                            {mod.desc}
                          </div>
                        </div>
                      </div>
                      <span className="flex-shrink-0 rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-[#FCE7F3]">
                        {mod.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FDF7FA] dark:from-[#12090D] to-transparent" />
    </section>
  );
}
