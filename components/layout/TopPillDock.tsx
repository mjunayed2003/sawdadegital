"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LuArrowUpRight } from 'react-icons/lu';

export interface TopPillLink {
  href: string;
  label: string;
  matchMode: 'exact' | 'prefix' | 'team' | 'hash';
}

interface TopPillDockProps {
  links: TopPillLink[];
  startShortLabel: string;
  startFullLabel: string;
}

function isActivePath(pathname: string, hash: string, item: TopPillLink): boolean {
  if (item.matchMode === 'hash') {
    const itemHash = item.href.includes('#') ? `#${item.href.split('#')[1]}` : '';
    return pathname === '/' && hash === itemHash;
  }
  if (item.matchMode === 'exact') {
    if (item.href === '/') return pathname === '/' && hash !== '#process';
    return pathname === item.href;
  }
  if (item.matchMode === 'prefix') return pathname.startsWith(item.href);
  if (item.matchMode === 'team') return pathname === '/expertise' || pathname === '/about';
  return false;
}

export default function TopPillDock({
  links = [],
  startShortLabel,
  startFullLabel,
}: TopPillDockProps) {
  const pathname = usePathname();
  const [hash, setHash] = useState('');

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  return (
    <nav
      aria-label="Primary Navigation"
      className="pointer-events-auto dock-rise flex w-full max-w-[460px] items-center gap-1 rounded-full border border-[#9D224D]/22 dark:border-[#F472B6]/25 bg-white/88 dark:bg-[#1B0A11]/92 p-1 sm:p-1.5 backdrop-blur-2xl shadow-[0_14px_40px_rgba(157,34,77,0.18)] dark:shadow-[0_14px_40px_rgba(0,0,0,0.45)] lg:w-max lg:max-w-none lg:gap-1"
    >
      {/* Left Hero CTA Pill */}
      <Link
        href="/contact"
        onClick={() => setHash('')}
        className="group relative inline-flex h-9 sm:h-10 shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#9D224D] via-[#B8295B] to-[#7A173A] px-3 sm:px-4 text-[11px] min-[380px]:text-xs sm:text-sm font-bold text-white shadow-[0_10px_24px_rgba(157,34,77,0.35)] ring-1 ring-[#F472B6]/45 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(157,34,77,0.5)] active:scale-[0.98] whitespace-nowrap"
      >
        <span className="hidden sm:inline-flex size-5 items-center justify-center rounded-full bg-white/18 text-[#FCE7F3] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <LuArrowUpRight className="w-3 h-3" />
        </span>
        <span className="sm:hidden">{startShortLabel}</span>
        <span className="hidden sm:inline">{startFullLabel}</span>
      </Link>

      {/* Nav Links */}
      <div className="flex flex-1 items-center justify-around min-w-0 lg:flex-none lg:gap-0.5">
        {links.map((item) => {
          const active = isActivePath(pathname, hash, item);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                if (item.matchMode === 'hash' && item.href.includes('#')) {
                  setHash(`#${item.href.split('#')[1]}`);
                } else {
                  setHash('');
                }
              }}
              className={`relative inline-flex h-9 sm:h-10 items-center justify-center rounded-full px-1 min-[380px]:px-1.5 sm:px-3 lg:px-3.5 text-[10px] min-[380px]:text-[11px] sm:text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                active
                  ? 'text-[#7A173A] dark:text-[#FCE7F3]'
                  : 'text-[#5F4B54] dark:text-white/70 hover:text-[#9D224D] dark:hover:text-white'
              }`}
            >
              {item.label}
              {active && (
                <span className="absolute bottom-1 left-[18%] right-[18%] h-[2.5px] rounded-full bg-gradient-to-r from-[#9D224D] via-[#D9467A] to-[#9D224D] dark:from-[#F472B6] dark:via-[#FCE7F3] dark:to-[#F472B6]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
