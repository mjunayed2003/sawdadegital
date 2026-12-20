import React from 'react';
import type { Language } from '@/lib/i18n';
import OrbitalProcessInteractive, { type WorkflowStepItem } from '@/components/workflow/OrbitalProcessInteractive';

interface AgencyWorkflowProps {
  language: Language;
}

export default function AgencyWorkflow({ language }: AgencyWorkflowProps) {
  const steps: WorkflowStepItem[] = [
    {
      num: '01',
      shortLabel: language === 'bn' ? 'রিসার্চ' : 'Discover',
      iconKey: 'discover',
      title: language === 'bn' ? 'গবেষণা ও লক্ষ্য নির্ধারণ' : 'Strategic Discovery',
      desc:
        language === 'bn'
          ? 'ব্যবসার লক্ষ্য, প্রতিযোগী বিশ্লেষণ ও অডিয়েন্স রিসার্চের মাধ্যমে সঠিক গ্রোথ স্ট্র্যাটেজি তৈরি।'
          : 'Deep market audit, competitor benchmarking, and clear KPI definition before writing a line of code.',
      outcome: language === 'bn' ? 'ব্যবসায়িক স্পষ্টতা' : 'Business clarity',
      orbitPos: 'top-[4%] left-1/2 -translate-x-1/2',
    },
    {
      num: '02',
      shortLabel: language === 'bn' ? 'প্ল্যান' : 'Plan',
      iconKey: 'plan',
      title: language === 'bn' ? 'আর্কিটেকচার ও রোডম্যাপ' : 'System Architecture',
      desc:
        language === 'bn'
          ? 'স্প্রিন্ট মাইলস্টোন, টেক স্ট্যাক নির্বাচন এবং কনভার্শন ফানেলের পূর্ণাঙ্গ ব্লুপ্রিন্ট।'
          : 'Clear sprint milestones, scalable technical blueprint, and conversion-focused user journeys.',
      outcome: language === 'bn' ? 'স্পষ্ট এক্সিকিউশন প্ল্যান' : 'Clear execution path',
      orbitPos: 'top-[24%] right-[2%]',
    },
    {
      num: '03',
      shortLabel: language === 'bn' ? 'ডিজাইন' : 'Design',
      iconKey: 'design',
      title: language === 'bn' ? 'ইউআই/ইউএক্স ও ব্র্যান্ড' : 'UI/UX & Prototyping',
      desc:
        language === 'bn'
          ? 'আধুনিক ফিগমা প্রোটোটাইপ, ডিজাইন সিস্টেম এবং ব্র্যান্ডের সাথে মানানসই প্রিমিয়াম ইন্টারফেস।'
          : 'Interactive Figma prototypes, cohesive design systems, and crisp brand interfaces built to convert.',
      outcome: language === 'bn' ? 'কনভার্শন-ফার্স্ট ইউআই' : 'Conversion-ready UI',
      orbitPos: 'bottom-[24%] right-[2%]',
    },
    {
      num: '04',
      shortLabel: language === 'bn' ? 'ডেভেলপ' : 'Develop',
      iconKey: 'develop',
      title: language === 'bn' ? 'ফুল-স্ট্যাক ইঞ্জিনিয়ারিং' : 'Custom Engineering',
      desc:
        language === 'bn'
          ? 'Next.js, React Native, Node.js ও সুরক্ষিত ক্লাউড API দিয়ে দ্রুতগতির সফটওয়্যার তৈরি।'
          : 'Clean, secure, sub-second builds powered by Next.js, React Native, Shopify, and cloud APIs.',
      outcome: language === 'bn' ? 'স্কেলেবল কোডবেস' : 'Production-grade code',
      orbitPos: 'bottom-[4%] left-1/2 -translate-x-1/2',
    },
    {
      num: '05',
      shortLabel: language === 'bn' ? 'লঞ্চ' : 'Launch',
      iconKey: 'launch',
      title: language === 'bn' ? 'কিউএ ও ক্লাউড লঞ্চ' : 'QA & Cloud Launch',
      desc:
        language === 'bn'
          ? 'ক্রস-ডিভাইস টেস্টিং, ৯৫+ পেজস্পিড টিউনিং এবং টেকনিক্যাল এসইওসহ নিরবচ্ছিন্ন ডেপ্লয়মেন্ট।'
          : 'Rigorous cross-device QA, 95+ Core Web Vitals optimization, and seamless cloud deployment.',
      outcome: language === 'bn' ? 'জিরো-ডাউনটাইম লঞ্চ' : 'Zero-friction launch',
      orbitPos: 'bottom-[24%] left-[2%]',
    },
    {
      num: '06',
      shortLabel: language === 'bn' ? 'স্কেল' : 'Scale',
      iconKey: 'scale',
      title: language === 'bn' ? 'এসইও, অ্যাডস ও সাপোর্ট' : 'Growth & Support',
      desc:
        language === 'bn'
          ? 'গুগল ১ম পেজ এসইও, মেটা/গুগল অ্যাডস স্কেলিং এবং ডেডিকেটেড পোস্ট-লঞ্চ টেকনিক্যাল সাপোর্ট।'
          : 'Ongoing technical SEO, high-ROAS Meta/Google Ads scaling, and proactive SLA support.',
      outcome: language === 'bn' ? 'ধারাবাহিক রেভিনিউ গ্রোথ' : 'Compounding ROI',
      orbitPos: 'top-[24%] left-[2%]',
    },
  ];

  return (
    <section
      id="process"
      className="relative overflow-hidden scroll-mt-28 lg:scroll-mt-20 bg-sawda-dark-band py-16 md:py-24 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-eng-grid-36 opacity-[0.14]" />
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#F472B6]/18 blur-3xl spotlight-drift" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#9D224D]/40 blur-3xl spotlight-drift-slow" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F9A8D4]">
            {language === 'bn' ? 'আমাদের কার্যপ্রণালী' : 'OUR PROCESS'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-white text-balance">
            {language === 'bn'
              ? 'পরিকল্পনা থেকে মার্কেট লিডার: আমাদের ৬-ধাপের সিস্টেম'
              : 'From Discovery to Scale: Our 6-Stage Execution System'}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-white/75">
            {language === 'bn'
              ? 'প্রতিটি প্রজেক্ট একটি সুশৃঙ্খল, স্বচ্ছ এবং ডেটা-চালিত প্রক্রিয়ার মধ্য দিয়ে সম্পন্ন হয় যেন প্রতিটি বিনিয়োগের সর্বোচ্চ রিটার্ন নিশ্চিত হয়।'
              : 'A disciplined, transparent engineering and growth cycle designed to ship faster and maximize business ROI.'}
          </p>
        </div>

        <OrbitalProcessInteractive
          steps={steps}
          coreSubtitle={language === 'bn' ? 'ডিজাইন + কোড + গ্রোথ' : 'Design + Code + Growth'}
        />
      </div>
    </section>
  );
}
