import React from 'react';
import Link from 'next/link';
import { FiArrowRight, FiCheck, FiMessageSquare, FiCompass, FiLayers } from 'react-icons/fi';
import { LuCompass, LuRocket } from 'react-icons/lu';
import { getTranslator, type Language } from '@/lib/i18n';

interface CTAProps {
  language: Language;
}

export default function CTA({ language }: CTAProps) {
  const t = getTranslator(language);

  const chips = [
    language === 'bn' ? 'বিজনেস-ফার্স্ট প্ল্যানিং' : 'Business-first planning',
    language === 'bn' ? 'কাস্টম সফটওয়্যার আর্কিটেকচার' : 'Custom software architecture',
    language === 'bn' ? 'এসইও ও গ্রোথ রেডি' : 'SEO & conversion ready',
  ];

  const launchSteps = [
    {
      num: '01',
      icon: <FiCompass className="w-4 h-4 text-[#2A0815]" />,
      title: language === 'bn' ? 'প্রজেক্ট রোডম্যাপ' : 'Project roadmap',
      sub: language === 'bn' ? 'লক্ষ্য, টাইমলাইন ও বাজেট প্ল্যান' : 'Scope, milestones & architecture',
    },
    {
      num: '02',
      icon: <FiLayers className="w-4 h-4 text-[#2A0815]" />,
      title: language === 'bn' ? 'ডিজাইন ও ডেভেলপমেন্ট' : 'Design & engineering flow',
      sub: language === 'bn' ? 'ফিগমা ইউআই + আধুনিক কোডবেস' : 'Figma system + clean full-stack build',
    },
    {
      num: '03',
      icon: <LuRocket className="w-4 h-4 text-[#2A0815]" />,
      title: language === 'bn' ? 'লঞ্চ-রেডি গ্রোথ সিস্টেম' : 'Launch-ready growth system',
      sub: language === 'bn' ? 'ক্লাউড ডেপ্লয়মেন্ট + এসইও ও অ্যাডস' : 'Cloud deploy + SEO & performance ops',
    },
  ];

  return (
    <section
      id="start-project"
      className="relative py-12 md:py-20 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-sawda-dark-band px-5 py-10 md:px-10 md:py-12 lg:px-12 lg:py-14 text-white shadow-[0_30px_90px_rgba(42,8,21,0.28)]">
          <div className="pointer-events-none absolute inset-0 bg-eng-grid-36 opacity-[0.14]" />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#F472B6]/22 blur-3xl spotlight-drift" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.75fr)]">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md">
                <LuCompass className="w-3.5 h-3.5 text-[#F472B6]" />
                <span>{language === 'bn' ? 'চলুন শুরু করি' : "Let's Build"}</span>
              </div>

              <h2 className="mt-5 font-heading text-2xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-[-0.02em] text-white">
                {t('ctaTitle')}
              </h2>

              <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-7 text-white/76">
                {t('ctaDesc')}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FCE7F3] px-6 py-3.5 md:px-7 text-sm md:text-base font-semibold text-[#2A0815] shadow-[0_18px_44px_rgba(244,114,182,0.3)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_22px_52px_rgba(244,114,182,0.45)] active:scale-[0.98]"
                >
                  <span>{t('ctaButton')}</span>
                  <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <a
                  href="https://wa.me/8801316464075"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/22 bg-white/8 px-6 py-3.5 md:px-7 text-sm md:text-base font-semibold text-white backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#F472B6]/70 hover:bg-white/14 active:scale-[0.98]"
                >
                  <FiMessageSquare className="w-4 h-4 text-[#F9A8D4]" />
                  <span>{language === 'bn' ? 'সাওদা টিমের সাথে কথা বলুন' : 'Talk to Sawda Digital'}</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {chips.map((chip, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/85"
                  >
                    <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#F472B6]/25 text-[#FCE7F3]">
                      <FiCheck className="w-2.5 h-2.5" />
                    </span>
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/16 bg-white/[0.065] p-5 md:p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
                <div>
                  <div className="font-heading text-base font-semibold text-white">
                    {language === 'bn' ? 'লঞ্চ প্ল্যান' : 'Launch Plan'}
                  </div>
                  <div className="text-xs text-white/65">
                    {language === 'bn' ? 'আইডিয়া থেকে স্কেলেবল সিস্টেম' : 'From idea to scalable system'}
                  </div>
                </div>
                <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-[11px] font-bold text-[#2A0815]">
                  {language === 'bn' ? 'প্রস্তুত' : 'Ready'}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {launchSteps.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#FCE7F3]">
                        {step.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-heading text-sm font-semibold text-white">
                          {step.title}
                        </div>
                        <div className="truncate text-[11px] text-white/65">
                          {step.sub}
                        </div>
                      </div>
                    </div>
                    <span className="font-heading text-xs font-bold text-[#F9A8D4]">
                      {step.num}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/12 bg-[#1B050E]/75 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/75">
                    {language === 'bn' ? 'বিল্ড কনফিডেন্স' : 'Build confidence'}
                  </span>
                  <span className="font-heading font-bold text-[#FCE7F3]">96%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/12">
                  <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#D9467A] via-[#F472B6] to-[#FCE7F3]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
