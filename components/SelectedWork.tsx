import React from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight, FiBarChart2, FiShoppingBag, FiBookOpen, FiGlobe } from 'react-icons/fi';
import { getTranslator, type Language } from '@/lib/i18n';

interface SelectedWorkProps {
  language: Language;
}

export default function SelectedWork({ language }: SelectedWorkProps) {
  const t = getTranslator(language);

  const projects = [
    {
      id: 1,
      category: language === 'bn' ? 'ই-কমার্স প্ল্যাটফর্ম' : 'E-COMMERCE PLATFORM',
      title: t('project1Title'),
      subtitle: 'retailwave.store',
      desc: t('project1Desc'),
      icon: <FiShoppingBag className="w-4 h-4 text-[#2A0815]" />,
      metric: '+240% Sales',
      domainTags: ['Retail', 'Direct-to-Consumer'],
      deliverableTags: ['Next.js', 'bKash/Stripe'],
      progress: 'w-4/5',
      href: '/projects',
    },
    {
      id: 2,
      category: language === 'bn' ? 'SaaS অ্যানালিটিক্স' : 'SAAS ANALYTICS',
      title: t('project3Title'),
      subtitle: 'pulse.novatech.io',
      desc: t('project3Desc'),
      icon: <FiBarChart2 className="w-4 h-4 text-[#2A0815]" />,
      metric: '99.9% Uptime',
      domainTags: ['B2B SaaS', 'Data Ops'],
      deliverableTags: ['React', 'Real-Time API'],
      progress: 'w-11/12',
      href: '/projects',
    },
    {
      id: 3,
      category: language === 'bn' ? 'এডটেক ও পোর্টাল' : 'EDTECH SYSTEM',
      title: t('project2Title'),
      subtitle: 'campus.eduflow.edu',
      desc: t('project2Desc'),
      icon: <FiBookOpen className="w-4 h-4 text-[#2A0815]" />,
      metric: '12K+ Students',
      domainTags: ['Education', 'Cloud Portal'],
      deliverableTags: ['Full-Stack', 'Role Auth'],
      progress: 'w-5/6',
      href: '/projects',
    },
    {
      id: 4,
      category: language === 'bn' ? 'এসইও ও গ্রোথ হাব' : 'SEO & GROWTH HUB',
      title: language === 'bn' ? 'এন্টারপ্রাইজ গ্রোথ সিস্টেম' : 'Enterprise Growth Portal',
      subtitle: 'growth.apexmedia.co',
      desc:
        language === 'bn'
          ? 'টেকনিক্যাল এসইও, হাই-কনভার্শন ল্যান্ডিং পেজ ও মেটা/গুগল অ্যাডস অটোমেশন সিস্টেম।'
          : 'Technical SEO overhaul, conversion-first landing pages, and automated Google & Meta acquisition funnels.',
      icon: <FiGlobe className="w-4 h-4 text-[#2A0815]" />,
      metric: '3.5x Traffic',
      domainTags: ['SEO', 'Performance Ads'],
      deliverableTags: ['CRO', 'Analytics'],
      progress: 'w-3/4',
      href: '/projects',
    },
  ];

  return (
    <section
      id="work"
      className="relative bg-white/60 dark:bg-white/[0.02] py-16 md:py-24 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9467A]/35 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {language === 'bn' ? 'নির্বাচিত কাজ' : 'FEATURED WORK'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {t('recentProud')}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {language === 'bn'
              ? 'আধুনিক ইঞ্জিনিয়ারিং, ইউআই/ইউএক্স ডিজাইন এবং ডেটা-ড্রিভেন মার্কেটিং দিয়ে তৈরি আমাদের কয়েকটি সফল ডিজিটাল প্রোডাক্ট।'
              : 'Real digital platforms, commerce storefronts, and growth engines built for measurable business impact.'}
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {projects.map((project) => (
            <div key={project.id} className="card-3d-wrapper">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#F3D4E3] dark:border-white/10 bg-white/85 dark:bg-[#1B0C13]/85 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60 hover:shadow-lift">
                <div className="relative flex min-h-44 md:min-h-52 flex-col justify-between overflow-hidden rounded-t-lg bg-gradient-to-br from-[#210610] via-[#4A0E24] to-[#7A173A] p-3.5 md:p-4 text-white">
                  <div className="pointer-events-none absolute inset-0 bg-eng-grid-36 opacity-[0.12]" />

                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-[#F472B6]" />
                      <span className="size-2 rounded-full bg-[#FCE7F3]/60" />
                    </div>
                    <span className="inline-flex size-6 items-center justify-center rounded-md border border-white/15 bg-white/10 text-white/80 transition-colors group-hover:border-[#FCE7F3]/50 group-hover:text-[#FCE7F3]">
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-3 flex items-center gap-2.5 rounded-lg border border-white/14 bg-white/[0.08] p-2.5 backdrop-blur-sm">
                    <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-md bg-[#FCE7F3]">
                      {project.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-heading text-xs font-semibold text-white">
                        {project.title}
                      </div>
                      <div className="truncate text-[10px] text-white/65">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-3 grid grid-cols-3 gap-2">
                    <div className="h-9 rounded-md border border-white/10 bg-white/[0.07] p-1.5">
                      <div className="h-1.5 w-8 rounded-full bg-white/30" />
                      <div className="mt-1.5 h-1.5 w-5 rounded-full bg-white/15" />
                    </div>
                    <div className="h-9 rounded-md border border-white/10 bg-white/[0.07] p-1.5">
                      <div className="h-1.5 w-7 rounded-full bg-white/30" />
                      <div className="mt-1.5 h-1.5 w-6 rounded-full bg-white/15" />
                    </div>
                    <div className="flex h-9 items-center justify-center rounded-md border border-[#F472B6]/45 bg-[#F472B6]/20 px-1 text-center">
                      <span className="text-[9px] font-bold text-[#FCE7F3] leading-tight">
                        {project.metric}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                    <div className={`h-full ${project.progress} rounded-full bg-gradient-to-r from-[#D9467A] to-[#FCE7F3]`} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D9467A] dark:text-[#F472B6]">
                    {project.category}
                  </span>

                  <h3 className="mt-1.5 font-heading text-lg font-semibold leading-6 text-[#1F0D15] dark:text-white transition-colors group-hover:text-[#9D224D] dark:group-hover:text-[#F472B6]">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
                    {project.desc}
                  </p>

                  <div className="mt-4 space-y-1.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.domainTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#F3D4E3] dark:border-white/12 bg-[#FDF7FA] dark:bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-[#7A173A] dark:text-[#FCE7F3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.deliverableTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#FCE7F3]/65 dark:bg-[#9D224D]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#5F4B54] dark:text-white/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9D224D] dark:text-[#F472B6] transition-colors hover:text-[#7A173A] dark:hover:text-[#FCE7F3]"
                    >
                      <span>{language === 'bn' ? 'প্রজেক্ট দেখুন' : 'Explore Case Study'}</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[#9D224D] px-7 py-3.5 text-sm md:text-base font-semibold text-white shadow-[0_14px_34px_rgba(157,34,77,0.3)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#7A173A] hover:shadow-[0_18px_42px_rgba(157,34,77,0.42)] active:scale-[0.98]"
          >
            <span>{t('viewAllProjects')}</span>
            <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
