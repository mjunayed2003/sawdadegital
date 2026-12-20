import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';
import { FaCrown, FaLaptopCode, FaChartPie, FaShopify } from 'react-icons/fa6';
import { getTranslator, type Language } from '@/lib/i18n';

const teamMembers = [
  {
    id: 1,
    name: 'Md Khairul Bashar',
    roleKey: 'roleFounder',
    image: '/team-member/MdKhairulBashar4.jpg',
    objectPosition: 'object-[55%_12%]',
    tag: 'Executive Lead',
    badgeIcon: <FaCrown className="w-3 h-3" />,
  },
  {
    id: 2,
    name: 'Md Junayed',
    roleKey: 'roleCoFounder',
    image: '/team-member/MdJunayed.jpg',
    objectPosition: 'object-center',
    tag: 'AI & Engineering',
    badgeIcon: <FaLaptopCode className="w-3 h-3" />,
  },
  {
    id: 3,
    name: 'Md Mohibullah Islam Reza',
    roleKey: 'roleStrategist',
    image: '/team-member/reza2.jpeg',
    objectPosition: 'object-top',
    tag: 'Strategy & Growth',
    badgeIcon: <FaChartPie className="w-3 h-3" />,
  },
  {
    id: 4,
    name: 'Md Asfier Rahman Marjan',
    roleKey: 'roleWebShopify',
    image: '/team-member/MdAsfierRahmanMarjan.jpeg',
    objectPosition: 'object-[center_15%]',
    tag: 'Web & Shopify',
    badgeIcon: <FaShopify className="w-3 h-3" />,
  },
];

interface LeadershipProps {
  language: Language;
}

export default function Leadership({ language }: LeadershipProps) {
  const t = getTranslator(language);

  return (
    <section
      id="team"
      className="relative bg-white/60 dark:bg-white/[0.02] py-16 md:py-24 transition-colors duration-300"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9467A]/35 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
            {t('leadership')}
          </p>
          <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[40px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
            {t('meetExperts')}
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
            {language === 'bn'
              ? 'অভিজ্ঞ সফটওয়্যার ইঞ্জিনিয়ার, ডিজাইনার ও গ্রোথ স্ট্র্যাটেজিস্টদের সমন্বয়ে গঠিত আমাদের লিডারশিপ টিম।'
              : 'Meet the engineers, strategists, and digital specialists guiding every Sawda Digital project.'}
          </p>
        </div>

        <div className="mt-8 md:mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="card-3d-wrapper">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-[#F3D4E3] dark:border-white/10 bg-white/85 dark:bg-[#1B0C13]/85 p-5 text-center backdrop-blur-md shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9467A]/60 hover:shadow-lift">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7A173A] via-[#9D224D] to-[#F472B6] opacity-85 group-hover:opacity-100" />

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3D4E3] dark:border-[#F472B6]/30 bg-[#FCE7F3]/70 dark:bg-[#9D224D]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#7A173A] dark:text-[#FCE7F3]">
                    {member.badgeIcon}
                    {member.tag}
                  </span>
                  <span className="size-2 rounded-full bg-[#9D224D] dark:bg-[#F472B6]" />
                </div>

                <div className="mx-auto mt-5 relative h-36 w-36 overflow-hidden rounded-2xl border border-[#F3D4E3] dark:border-white/15 bg-[#FDF7FA] dark:bg-[#2A0815] shadow-sm">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={180}
                    height={180}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${member.objectPosition || 'object-center'}`}
                  />
                </div>

                <h3 className="mt-4 font-heading text-lg font-semibold text-[#1F0D15] dark:text-white transition-colors group-hover:text-[#9D224D] dark:group-hover:text-[#F472B6]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium leading-5 text-[#5F4B54] dark:text-[#CBBAC2]">
                  {t(member.roleKey)}
                </p>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/expertise"
            className="group inline-flex items-center gap-2 rounded-full border border-[#F3D4E3] dark:border-white/15 bg-white/85 dark:bg-white/[0.06] px-6 py-3 text-sm font-semibold text-[#7A173A] dark:text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#9D224D] hover:bg-[#9D224D] hover:text-white"
          >
            <span>{t('meetFullTeam')}</span>
            <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
