import React from 'react';
import { getTranslator, type Language } from '@/lib/i18n';
import FaqAccordion, { type FaqItem } from '@/components/ui/FaqAccordion';

interface FAQProps {
  language: Language;
}

export default function FAQ({ language }: FAQProps) {
  const t = getTranslator(language);

  const items: FaqItem[] = [
    { question: t('faq1Q'), answer: t('faq1A') },
    { question: t('faq2Q'), answer: t('faq2A') },
    { question: t('faq3Q'), answer: t('faq3A') },
    { question: t('faq4Q'), answer: t('faq4A') },
    { question: t('faq5Q'), answer: t('faq5A') },
  ];

  return (
    <section
      id="faq"
      className="relative py-16 md:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9467A] dark:text-[#F472B6]">
              {t('faqBadge')}
            </p>
            <h2 className="mt-3 font-heading text-2xl sm:text-3xl md:text-[38px] font-semibold leading-tight tracking-[-0.02em] text-[#1F0D15] dark:text-white text-balance">
              {t('faqTitle')}
            </h2>
            <p className="mt-4 max-w-md text-sm sm:text-base leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
              {t('faqDesc')}
            </p>
          </div>

          {/* Right Accordion Client Island */}
          <div className="lg:col-span-7">
            <FaqAccordion items={items} variant="architectural" />
          </div>
        </div>
      </div>
    </section>
  );
}
