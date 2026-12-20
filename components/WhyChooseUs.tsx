import React from 'react';
import { FaBolt, FaShieldHalved, FaCodeCommit, FaHeadset, FaUsersGear } from 'react-icons/fa6';
import type { Language } from '@/lib/i18n';

interface WhyChooseUsProps {
  language: Language;
}

export default function WhyChooseUs({ language }: WhyChooseUsProps) {
  const reasons = [
    {
      icon: <FaBolt className="w-5 h-5" />,
      title: language === 'bn' ? 'সাব-সেকেন্ড লোডিং স্পিড' : 'Sub-Second Performance',
      desc:
        language === 'bn'
          ? 'আধুনিক Next.js ও অপ্টিমাইজড অ্যাসেট ব্যবহারের ফলে ওয়েবসাইট পলকের মধ্যে লোড হয়, যা ইউজার এনগেজমেন্ট ও গুগল র‍্যাঙ্কিং বাড়ায়।'
          : 'Modern SSR, edge caching, and lean codebases deliver sub-second loads that boost user retention and search rankings.',
      pill: language === 'bn' ? '৯৫+ পেজস্পিড স্ট্যান্ডার্ড' : '95+ PageSpeed standard',
    },
    {
      icon: <FaShieldHalved className="w-5 h-5" />,
      title: language === 'bn' ? 'স্বচ্ছ মাইলস্টোন পেমেন্ট' : 'Milestone-Based Transparency',
      desc:
        language === 'bn'
          ? 'প্রতিটি ধাপ রিভিউ ও অ্যাপ্রুভ করার পর ধাপে ধাপে পেমেন্ট করার ব্যবস্থা—কোনো লুকানো চার্জ বা অপ্রত্যাশিত খরচ নেই।'
          : 'Pay progressively in structured milestones as deliverables are reviewed and approved—zero hidden fees or surprises.',
      pill: language === 'bn' ? 'কৌশল আগে, তারপর কোড' : 'Strategy before software',
    },
    {
      icon: <FaCodeCommit className="w-5 h-5" />,
      title: language === 'bn' ? '১০০% সোর্স কোড ও স্বত্ব' : '100% IP & Code Ownership',
      desc:
        language === 'bn'
          ? 'প্রজেক্ট শেষে সমস্ত সোর্স কোড, ফিগমা ফাইল ও কমার্শিয়াল লাইসেন্স সম্পূর্ণ আপনার নামে হস্তান্তর করা হয়।'
          : 'Full commercial intellectual property, clean Git repositories, and raw Figma files are transferred completely to you.',
      pill: language === 'bn' ? 'সম্পূর্ণ মালিকানা আপনার' : 'Clean, maintainable IP',
    },
    {
      icon: <FaUsersGear className="w-5 h-5" />,
      title: language === 'bn' ? 'সরাসরি সিনিয়র টিম অ্যাক্সেস' : 'Direct Senior Engineering Team',
      desc:
        language === 'bn'
          ? 'কোনো মিডলম্যান ছাড়াই সরাসরি অভিজ্ঞ ইঞ্জিনিয়ার, ডিজাইনার ও গ্রোথ স্ট্র্যাটেজিস্টদের সাথে কাজ করার সুবিধা।'
          : 'Skip bloated agency layers—collaborate directly with the senior engineers, designers, and SEO leads building your system.',
      pill: language === 'bn' ? 'দ্রুত ও নির্ভুল যোগাযোগ' : 'Zero agency bottlenecks',
    },
    {
      icon: <FaHeadset className="w-5 h-5" />,
      title: language === 'bn' ? 'পোস্ট-লঞ্চ টেকনিক্যাল সাপোর্ট' : 'Dedicated Post-Launch SLA',
      desc:
        language === 'bn'
          ? 'প্রজেক্ট ডেলিভারির পর বিনামূল্যে ওয়ারেন্টি, বাগ ফিক্সিং ও চলমান সাপোর্ট দিয়ে আপনার ব্যবসাকে সর্বদা সচল রাখি।'
          : 'Every launch includes warranty protection, proactive monitoring, and ongoing growth optimization as your traffic scales.',
      pill: language === 'bn' ? 'দীর্ঘমেয়াদী গ্রোথ পার্টনার' : 'Built for long-term scale',
    },
  ];

  return (
    <section
      id="why-sawda"
      className="relative overflow-hidden py-16 md:py-24 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[640px] rounded-full bg-[#F472B6]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {language === 'bn' ? 'কেন সাওদা ডিজিটাল' : 'WHY CHOOSE SAWDA DIGITAL'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {language === 'bn'
              ? 'যে কারণে শীর্ষ ব্র্যান্ডগুলো আমাদের ওপর আস্থা রাখে'
              : 'Engineered for Speed, Clarity & Measurable Growth'}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {language === 'bn'
              ? 'আমরা শুধু ওয়েবসাইট বা ক্যাম্পেইন তৈরি করি না—আমরা টেকসই, লাভজনক এবং স্কেলেবল ডিজিটাল অবকাঠামো গড়ে তুলি।'
              : 'We pair clean software architecture with conversion-focused design and data-backed marketing.'}
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-6">
          {reasons.map((item, idx) => {
            const colSpan = idx === 3 ? 'lg:col-span-2 lg:col-start-2' : 'lg:col-span-2';

            return (
              <div key={idx} className={`card-3d-wrapper ${colSpan}`}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#F3D4E3] dark:border-white/10 bg-white/80 dark:bg-[#1B0C13]/85 p-5 md:p-6 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60 hover:shadow-lift">
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7A173A] via-[#9D224D] to-[#F472B6] opacity-85 group-hover:opacity-100" />
                  <div className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-[#D9467A]/10 blur-2xl group-hover:bg-[#F472B6]/22" />

                  <div className="inline-flex size-11 md:size-13 items-center justify-center rounded-lg bg-gradient-to-br from-[#7A173A] to-[#9D224D] text-white shadow-glass">
                    {item.icon}
                  </div>

                  <h3 className="mt-4 font-heading text-lg md:text-xl font-semibold leading-7 text-[#1F0D15] dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
                    {item.desc}
                  </p>

                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center rounded-full border border-[#F3D4E3] dark:border-[#F472B6]/30 bg-[#FCE7F3]/75 dark:bg-[#9D224D]/30 px-3 py-1 text-xs font-semibold text-[#7A173A] dark:text-[#FCE7F3]">
                      {item.pill}
                    </span>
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
