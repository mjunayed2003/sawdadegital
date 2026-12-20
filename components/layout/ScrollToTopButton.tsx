"use client";

import React from 'react';
import { FaArrowUp } from 'react-icons/fa6';

export default function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Scroll to top"
      className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition-all hover:-translate-y-0.5 hover:bg-[#FCE7F3] hover:text-[#2A0815] cursor-pointer"
    >
      <FaArrowUp className="w-3 h-3" />
    </button>
  );
}
