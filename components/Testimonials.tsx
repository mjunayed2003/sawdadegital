import React from 'react';
import { getTranslator, type Language } from '@/lib/i18n';
import TestimonialsSlider, { type TestimonialReview } from '@/components/testimonials/TestimonialsSlider';

interface TestimonialsProps {
  language: Language;
}

export default function Testimonials({ language }: TestimonialsProps) {
  const t = getTranslator(language);

  const reviews: TestimonialReview[] = [
    {
      quote: t('testi1Quote'),
      name: t('testi1Name'),
      role: t('testi1Role'),
      service: t('testi1Service'),
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      stars: 5,
    },
    {
      quote: t('testi2Quote'),
      name: t('testi2Name'),
      role: t('testi2Role'),
      service: t('testi2Service'),
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      stars: 5,
    },
    {
      quote: t('testi3Quote'),
      name: t('testi3Name'),
      role: t('testi3Role'),
      service: t('testi3Service'),
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      stars: 5,
    },
  ];

  return (
    <section className="py-24 bg-[#FAFAFA] dark:bg-[#111111] relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-10 left-10 text-[10rem] text-[#FCE7F3] dark:text-[#262626] opacity-30 pointer-events-none -rotate-12 z-0 font-serif transition-colors duration-300">
        &ldquo;
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#FCE7F3] dark:bg-[#262626] border border-[#334155]/30 dark:border-white/10 text-[#262626] dark:text-white text-[10px] font-black tracking-[0.2em] mb-3 uppercase shadow-sm transition-colors duration-300">
            {t('testimonialsBadge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-[#262626] dark:text-white tracking-tight transition-colors duration-300">
            {t('testimonialsTitle')}
          </h2>
        </div>

        <TestimonialsSlider reviews={reviews} />
      </div>
    </section>
  );
}
