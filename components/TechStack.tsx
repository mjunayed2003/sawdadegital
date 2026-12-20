import React from 'react';
import {
  FaLaptopCode,
  FaServer,
  FaMobileScreenButton,
  FaCartShopping,
  FaMagnifyingGlassChart,
  FaCloud,
} from 'react-icons/fa6';
import type { Language } from '@/lib/i18n';

interface TechStackProps {
  language: Language;
}

export default function TechStack({ language }: TechStackProps) {
  const stacks = [
    {
      icon: <FaLaptopCode className="w-5 h-5" />,
      title: language === 'bn' ? 'ফ্রন্টএন্ড ও ইউআই' : 'Frontend & UI',
      desc:
        language === 'bn'
          ? 'সাব-সেকেন্ড লোডিং ও আধুনিক ইন্টারেক্টিভ ওয়েব এক্সপেরিয়েন্স।'
          : 'Sub-second SSR web interfaces built for responsiveness, SEO, and smooth motion.',
      items: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'CSS Motion', 'Figma'],
    },
    {
      icon: <FaServer className="w-5 h-5" />,
      title: language === 'bn' ? 'ব্যাকএন্ড ও এপিআই' : 'Backend & APIs',
      desc:
        language === 'bn'
          ? 'সুরক্ষিত, স্কেলেবল সার্ভার আর্কিটেকচার এবং রিয়েল-টাইম ডেটাবেস।'
          : 'Secure, scalable API services, authentication, and high-throughput databases.',
      items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'REST / GraphQL'],
    },
    {
      icon: <FaMobileScreenButton className="w-5 h-5" />,
      title: language === 'bn' ? 'মোবাইল অ্যাপস' : 'Mobile Engineering',
      desc:
        language === 'bn'
          ? 'iOS ও Android-এর জন্য স্মুথ ক্রস-প্ল্যাটফর্ম নেটিভ অভিজ্ঞতা।'
          : 'Cross-platform iOS and Android apps with silky 60fps UI and push workflows.',
      items: ['React Native', 'Expo', 'Flutter', 'Firebase', 'App Store', 'Play Console'],
    },
    {
      icon: <FaCartShopping className="w-5 h-5" />,
      title: language === 'bn' ? 'ই-কমার্স ও সিএমএস' : 'E-Commerce & CMS',
      desc:
        language === 'bn'
          ? 'কনভার্শন-অপ্টিমাইজড স্টোরফ্রন্ট ও লোকাল-গ্লোবাল পেমেন্ট গেটওয়ে।'
          : 'Conversion-focused online stores with automated checkout and local/global payments.',
      items: ['Shopify', 'WordPress', 'WooCommerce', 'bKash / Nagad', 'SSLCommerz', 'Stripe'],
    },
    {
      icon: <FaMagnifyingGlassChart className="w-5 h-5" />,
      title: language === 'bn' ? 'এসইও ও গ্রোথ টেক' : 'SEO & Growth Stack',
      desc:
        language === 'bn'
          ? 'ডেটা-চালিত র‍্যাঙ্কিং, কনভার্শন ট্র্যাকিং এবং হাই-ROAS অ্যাড সিস্টেম।'
          : 'Technical SEO audits, server-side tracking, and precision performance advertising.',
      items: ['GA4', 'Search Console', 'Meta CAPI', 'Google Ads', 'Schema JSON-LD', 'Ahrefs'],
    },
    {
      icon: <FaCloud className="w-5 h-5" />,
      title: language === 'bn' ? 'ক্লাউড ও ডেভঅপস' : 'Cloud & Integrations',
      desc:
        language === 'bn'
          ? 'হাই-অ্যাভেইলেবিলিটি হোস্টিং, সিআই/সিডি পাইপলাইন ও এজ ক্যাশিং।'
          : 'Edge CDN deployments, CI/CD automation, SSL security, and third-party webhooks.',
      items: ['Vercel', 'AWS', 'Cloudflare', 'Docker', 'GitHub Actions', 'Webhooks'],
    },
  ];

  return (
    <section
      id="technology"
      className="relative overflow-hidden py-16 md:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {language === 'bn' ? 'টেকনোলজি স্ট্যাক' : 'TECHNOLOGY STACK'}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {language === 'bn'
              ? 'আধুনিক ও নির্ভরযোগ্য প্রযুক্তির সমন্বয়'
              : 'Modern Tools & Production-Proven Architecture'}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {language === 'bn'
              ? 'প্রতিটি প্রোজেক্টের গতি, নিরাপত্তা এবং ভবিষ্যৎ স্কেলিং নিশ্চিত করতে আমরা ইন্ডাস্ট্রি-লিডিং স্ট্যাক ব্যবহার করি।'
              : 'We engineer with battle-tested frameworks and analytics tools chosen for speed, security, and long-term scale.'}
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {stacks.map((stack, idx) => (
            <div key={idx} className="card-3d-wrapper">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#F3D4E3] dark:border-white/10 bg-white/80 dark:bg-[#1B0C13]/85 p-5 md:p-6 backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60 hover:shadow-lift">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7A173A] via-[#9D224D] to-[#F472B6] opacity-85 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-0 bg-micro-grid-14 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-[#D9467A]/10 blur-2xl group-hover:bg-[#F472B6]/22" />

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="inline-flex size-10 md:size-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#7A173A] to-[#9D224D] text-white shadow-glass">
                    {stack.icon}
                  </div>
                  <span className="rounded-full border border-[#F3D4E3] dark:border-[#F472B6]/30 bg-[#FCE7F3]/70 dark:bg-[#9D224D]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A173A] dark:text-[#FCE7F3]">
                    Stack
                  </span>
                </div>

                <h3 className="relative z-10 mt-4 font-heading text-lg md:text-xl font-semibold text-[#1F0D15] dark:text-white">
                  {stack.title}
                </h3>
                <p className="relative z-10 mt-1.5 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
                  {stack.desc}
                </p>

                <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {stack.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F3D4E3] dark:border-white/14 bg-white dark:bg-white/[0.06] px-3 py-1 text-xs font-medium text-[#1F0D15] dark:text-white/90 shadow-2xs transition-colors group-hover:border-[#D9467A]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
