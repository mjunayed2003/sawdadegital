"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LuArrowUpRight } from 'react-icons/lu';

interface DockLink {
  href: string;
  label: string;
  matchMode: 'exact' | 'prefix' | 'team' | 'none';
}

interface BottomDockNavProps {
  leftLinks: DockLink[];
  rightLinks: DockLink[];
  startShortLabel: string;
  startFullLabel: string;
}

function isActivePath(pathname: string, item: DockLink): boolean {
  if (item.matchMode === 'exact') return pathname === item.href;
  if (item.matchMode === 'prefix') return pathname.startsWith(item.href);
  if (item.matchMode === 'team') return pathname === '/expertise' || pathname === '/about';
  return false;
}

export default function BottomDockNav({
  leftLinks,
  rightLinks,
  startShortLabel,
  startFullLabel,
}: BottomDockNavProps) {
  const pathname = usePathname();

  return (
    <header className="pointer-events-none fixed inset-x-0 dock-safe-bottom z-[80] flex justify-center px-2 sm:px-3">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto dock-rise grid w-full max-w-[460px] grid-cols-[1fr_auto_1fr] items-center gap-0.5 sm:gap-1 rounded-full border border-[#9D224D]/22 dark:border-[#F472B6]/25 bg-white/88 dark:bg-[#1B0A11]/92 px-1 py-1 sm:px-2 sm:py-2 backdrop-blur-2xl shadow-[0_18px_60px_rgba(157,34,77,0.22)] dark:shadow-[0_18px_60px_rgba(0,0,0,0.55)] lg:flex lg:w-max lg:max-w-none lg:gap-1"
      >
        {/* Left 3 Nav Links */}
        <div className="flex items-center justify-around min-w-0 lg:justify-start lg:gap-0.5">
          {leftLinks.map((item) => {
            const active = isActivePath(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex h-10 sm:h-11 items-center justify-center rounded-full px-1 min-[380px]:px-2 sm:px-3.5 lg:px-4 text-[10px] min-[380px]:text-[11px] sm:text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                  active
                    ? 'text-[#7A173A] dark:text-[#FCE7F3]'
                    : 'text-[#5F4B54] dark:text-white/70 hover:text-[#9D224D] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-1 sm:bottom-1.5 left-[18%] right-[18%] h-[2.5px] rounded-full bg-gradient-to-r from-[#9D224D] via-[#D9467A] to-[#9D224D] dark:from-[#F472B6] dark:via-[#FCE7F3] dark:to-[#F472B6]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Center Hero CTA Pill */}
        <Link
          href="/contact"
          className="group relative inline-flex h-9 min-[380px]:h-10 sm:h-12 items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#9D224D] via-[#B8295B] to-[#7A173A] px-2.5 min-[380px]:px-3.5 sm:px-4 lg:px-5 text-[11px] min-[380px]:text-xs sm:text-sm font-bold text-white shadow-[0_12px_30px_rgba(157,34,77,0.38)] ring-1 ring-[#F472B6]/45 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(157,34,77,0.52)] active:scale-[0.98] whitespace-nowrap"
        >
          <span className="hidden sm:inline-flex size-7 items-center justify-center rounded-full bg-white/18 text-[#FCE7F3] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <LuArrowUpRight className="w-3.5 h-3.5" />
          </span>
          <span className="sm:hidden">{startShortLabel}</span>
          <span className="hidden sm:inline">{startFullLabel}</span>
        </Link>

        {/* Right 3 Nav Links */}
        <div className="flex items-center justify-around min-w-0 lg:justify-end lg:gap-0.5">
          {rightLinks.map((item) => {
            const active = isActivePath(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex h-10 sm:h-11 items-center justify-center rounded-full px-1 min-[380px]:px-2 sm:px-3.5 lg:px-4 text-[10px] min-[380px]:text-[11px] sm:text-xs lg:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                  active
                    ? 'text-[#7A173A] dark:text-[#FCE7F3]'
                    : 'text-[#5F4B54] dark:text-white/70 hover:text-[#9D224D] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-1 sm:bottom-1.5 left-[18%] right-[18%] h-[2.5px] rounded-full bg-gradient-to-r from-[#9D224D] via-[#D9467A] to-[#9D224D] dark:from-[#F472B6] dark:via-[#FCE7F3] dark:to-[#F472B6]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
