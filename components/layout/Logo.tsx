import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  isFooter?: boolean;
  priority?: boolean;
}

export default function Logo({ className = "", isFooter = false, priority = false }: LogoProps) {
  return (
    <Link 
      href="/" 
      className={`group inline-flex items-center select-none flex-shrink-0 ${className}`} 
      aria-label="Sawda Digital Home"
    >
      {/* 
        The source logo image is 9000x9000 with huge whitespace around the central logo.
        This container uses overflow-hidden and exact responsive proportions to zoom in 
        and crop the whitespace via CSS, displaying the logo text crisply and centered.
        mix-blend-multiply makes white backgrounds transparent in light mode,
        while mix-blend-screen + invert + hue-rotate-180 keeps the vibrant brand color on dark backgrounds.
      */}
      <div 
        className={`relative overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03] ${
          isFooter 
            ? 'h-9 sm:h-11 w-36 min-[380px]:w-44 sm:w-52 md:w-60' 
            : 'h-9 sm:h-11 w-36 min-[380px]:w-44 sm:w-52 md:w-60'
        }`}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src="/sawdaDigitalLogo.png"
            alt="Sawda Digital Logo"
            width={600}
            height={600}
            priority={priority}
            className={`absolute max-w-none pointer-events-none object-contain transition-all duration-300 ${
              isFooter
                ? 'w-[155px] min-[380px]:w-[188px] sm:w-[225px] md:w-[260px] h-[155px] min-[380px]:h-[188px] sm:h-[225px] md:h-[260px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-screen invert hue-rotate-180 brightness-110 contrast-125'
                : 'w-[155px] min-[380px]:w-[188px] sm:w-[225px] md:w-[260px] h-[155px] min-[380px]:h-[188px] sm:h-[225px] md:h-[260px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-multiply dark:mix-blend-screen dark:invert dark:hue-rotate-180 dark:brightness-125'
            }`}
          />
        </div>
      </div>
    </Link>
  );
}
