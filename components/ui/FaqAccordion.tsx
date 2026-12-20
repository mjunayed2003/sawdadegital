"use client";

import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';
import { FaChevronDown } from 'react-icons/fa6';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  variant?: 'architectural' | 'pricing';
}

export default function FaqAccordion({ items, variant = 'architectural' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (variant === 'pricing') {
    return (
      <div className="space-y-4">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-[#1a1a1a] border border-slate-200/80 dark:border-white/10 overflow-hidden transition-all shadow-sm"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-4 px-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white text-sm sm:text-base cursor-pointer"
              >
                <span>{faq.question}</span>
                <FaChevronDown
                  className={`w-4 h-4 text-[#9D224D] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className="accordion-panel" data-open={isOpen}>
                <div>
                  <div className="border-t border-slate-100 dark:border-white/5 p-6 pt-4 text-xs sm:text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`relative overflow-hidden rounded-lg border bg-white/80 dark:bg-[#1B0C13]/85 backdrop-blur-md transition-all duration-300 ${
              isOpen
                ? 'border-[#9D224D]/60 dark:border-[#F472B6]/50 shadow-soft'
                : 'border-[#F3D4E3] dark:border-white/10 hover:border-[#D9467A]/50'
            }`}
          >
            {isOpen && (
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7A173A] via-[#9D224D] to-[#F472B6]" />
            )}

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 p-5 md:p-6 text-left cursor-pointer focus:outline-none"
            >
              <h3
                className={`font-heading text-base md:text-lg font-semibold transition-colors ${
                  isOpen
                    ? 'text-[#9D224D] dark:text-[#FCE7F3]'
                    : 'text-[#1F0D15] dark:text-white'
                }`}
              >
                {faq.question}
              </h3>
              <span
                className={`inline-flex size-8 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? 'border-[#9D224D] bg-[#9D224D] text-white'
                    : 'border-[#F3D4E3] dark:border-white/15 bg-[#FDF7FA] dark:bg-white/[0.06] text-[#7A173A] dark:text-white'
                }`}
              >
                {isOpen ? <FiMinus className="w-4 h-4" /> : <FiPlus className="w-4 h-4" />}
              </span>
            </button>

            <div className="accordion-panel" data-open={isOpen}>
              <div>
                <div className="border-t border-[#F3D4E3]/70 dark:border-white/10 px-5 md:px-6 pb-5 md:pb-6 pt-4 text-sm leading-6 text-[#5F4B54] dark:text-[#CBBAC2]">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
