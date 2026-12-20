import React from 'react';
import Logo from '@/components/layout/Logo';
import NavbarControls from '@/components/layout/NavbarControls';
import BottomDockNav from '@/components/layout/BottomDockNav';
import { getTranslator, type Language } from '@/lib/i18n';

interface NavbarProps {
  language: Language;
  isHome?: boolean;
}

export default function Navbar({ language, isHome = false }: NavbarProps) {
  const t = getTranslator(language);

  const leftLinks = [
    { href: '/', label: t('home'), matchMode: 'exact' as const },
    { href: '/services', label: t('services'), matchMode: 'prefix' as const },
    { href: '/projects', label: language === 'bn' ? 'কাজ' : 'Work', matchMode: 'exact' as const },
  ];

  const rightLinks = [
    { href: '/#process', label: language === 'bn' ? 'প্রসেস' : 'Process', matchMode: 'none' as const },
    { href: '/pricing', label: t('pricing'), matchMode: 'prefix' as const },
    { href: '/expertise', label: language === 'bn' ? 'টিম' : 'Team', matchMode: 'team' as const },
  ];

  return (
    <>
      {isHome ? (
        <div className="absolute inset-x-0 top-0 z-40 pointer-events-none">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
            <div className="pointer-events-auto">
              <Logo isFooter priority />
            </div>
            <NavbarControls language={language} isHome={true} />
          </div>
        </div>
      ) : (
        <div className="sticky top-0 z-40 border-b border-[#F3D4E3]/80 dark:border-white/10 bg-[#FDF7FA]/85 dark:bg-[#12090D]/85 backdrop-blur-xl transition-colors duration-300">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Logo priority />
            <NavbarControls language={language} isHome={false} />
          </div>
        </div>
      )}

      <BottomDockNav
        leftLinks={leftLinks}
        rightLinks={rightLinks}
        startShortLabel={language === 'bn' ? 'শুরু' : 'Start'}
        startFullLabel={t('startProject')}
      />
    </>
  );
}
