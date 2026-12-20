import React from 'react';
import Logo from '@/components/layout/Logo';
import NavbarControls from '@/components/layout/NavbarControls';
import TopPillDock, { type TopPillLink } from '@/components/layout/TopPillDock';
import SmartHeader from '@/components/layout/SmartHeader';
import { getTranslator, type Language } from '@/lib/i18n';

interface NavbarProps {
  language: Language;
  isHome?: boolean;
}

export default function Navbar({ language, isHome = false }: NavbarProps) {
  const t = getTranslator(language);

  const navLinks: TopPillLink[] = [
    { href: '/', label: t('home'), matchMode: 'exact' },
    { href: '/services', label: t('services'), matchMode: 'prefix' },
    { href: '/projects', label: language === 'bn' ? 'কাজ' : 'Work', matchMode: 'exact' },
    { href: '/#process', label: language === 'bn' ? 'প্রসেস' : 'Process', matchMode: 'hash' },
    { href: '/pricing', label: t('pricing'), matchMode: 'prefix' },
    { href: '/expertise', label: language === 'bn' ? 'টিম' : 'Team', matchMode: 'team' },
    { href: '/contact', label: t('contact'), matchMode: 'exact' },
  ];

  const startShortLabel = language === 'bn' ? 'শুরু' : 'Start';
  const startFullLabel = t('startProject');

  return (
    <SmartHeader
      className={
        isHome
          ? 'fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#210610]/75 backdrop-blur-xl'
          : 'sticky top-0 z-50 border-b border-[#F3D4E3]/80 dark:border-white/10 bg-[#FDF7FA]/90 dark:bg-[#12090D]/90 backdrop-blur-xl transition-colors'
      }
    >
      {/* Main Row: Logo | (Desktop Pill Dock) | Language & Theme Controls */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 ${
          isHome ? 'py-3 sm:py-4 lg:py-5' : 'h-14 sm:h-16 lg:h-[72px]'
        }`}
      >
        <div className="pointer-events-auto shrink-0">
          <Logo isFooter={isHome} priority />
        </div>

        {/* Desktop Single-Line Pill Dock */}
        <div className="hidden lg:flex pointer-events-none flex-1 justify-center min-w-0">
          <TopPillDock
            links={navLinks}
            startShortLabel={startShortLabel}
            startFullLabel={startFullLabel}
          />
        </div>

        <div className="pointer-events-auto shrink-0">
          <NavbarControls language={language} isHome={isHome} />
        </div>
      </div>

      {/* Mobile / Tablet Row: Pill Dock Right Below Logo */}
      <div
        className={`flex lg:hidden pointer-events-none justify-center px-2 sm:px-4 ${
          isHome ? 'pb-2' : 'pb-2.5 sm:pb-3'
        }`}
      >
        <TopPillDock
          links={navLinks}
          startShortLabel={startShortLabel}
          startFullLabel={startFullLabel}
        />
      </div>
    </SmartHeader>
  );
}
