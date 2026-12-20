"use client";

import React, { useEffect, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { LuSun, LuMoon, LuGlobe } from 'react-icons/lu';
import type { Language } from '@/lib/i18n';
import { setLanguageAction } from '@/app/actions/language';
import { triggerColorSplash } from '@/components/ui/colorSplash';

interface NavbarControlsProps {
  language: Language;
  isHome: boolean;
}

export default function NavbarControls({ language, isHome }: NavbarControlsProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const toggleLanguage = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextLang: Language = language === 'en' ? 'bn' : 'en';
    void triggerColorSplash(e);
    startTransition(async () => {
      await setLanguageAction(nextLang);
      router.refresh();
    });
  };

  if (isHome) {
    return (
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLanguage}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md transition-all hover:border-[#F472B6]/60 hover:bg-white/15 cursor-pointer disabled:opacity-70"
          aria-label="Switch Language"
        >
          <LuGlobe className="w-3 h-3 text-[#F472B6]" />
          <span>{language === 'en' ? 'বাংলা' : 'EN'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/90 backdrop-blur-md transition-all hover:border-[#F472B6]/60 hover:bg-white/15 cursor-pointer"
          aria-label="Toggle Theme"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {mounted ? (
            isDark ? (
              <LuSun className="w-3.5 h-3.5 text-[#FCE7F3]" />
            ) : (
              <LuMoon className="w-3.5 h-3.5 text-[#FCE7F3]" />
            )
          ) : (
            <LuMoon className="w-3.5 h-3.5 opacity-50" />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleLanguage}
        disabled={isPending}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#F3D4E3] dark:border-white/15 bg-white/80 dark:bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#1F0D15] dark:text-white shadow-xs transition-all hover:border-[#9D224D]/50 cursor-pointer disabled:opacity-70"
        aria-label="Switch Language"
      >
        <LuGlobe className="w-3 h-3 text-[#9D224D] dark:text-[#F472B6]" />
        <span>{language === 'en' ? 'বাংলা' : 'English'}</span>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F3D4E3] dark:border-white/15 bg-white/80 dark:bg-white/10 text-[#9D224D] dark:text-[#FCE7F3] shadow-xs transition-all hover:border-[#9D224D]/50 cursor-pointer"
        aria-label="Toggle Theme"
        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {mounted ? (
          isDark ? (
            <LuSun className="w-3.5 h-3.5" />
          ) : (
            <LuMoon className="w-3.5 h-3.5" />
          )
        ) : (
          <LuMoon className="w-3.5 h-3.5 opacity-50" />
        )}
      </button>
    </div>
  );
}
