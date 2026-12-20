import React from 'react';
import Link from 'next/link';
import Logo from '@/components/layout/Logo';
import ScrollToTopButton from '@/components/layout/ScrollToTopButton';
import ProtectedEmail from '@/components/ui/ProtectedEmail';
import { getTranslator, type Language } from '@/lib/i18n';
import { SITE_LOCATION } from '@/lib/siteConfig';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaWhatsapp,
} from 'react-icons/fa6';

interface FooterProps {
  language: Language;
}

export default function Footer({ language }: FooterProps) {
  const t = getTranslator(language);

  const companyLinks = [
    { name: t('home'), path: '/' },
    { name: language === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us', path: '/about' },
    { name: t('ourTeam'), path: '/expertise' },
    { name: t('projects'), path: '/projects' },
    { name: t('pricing'), path: '/pricing' },
    { name: t('contact'), path: '/contact' },
  ];

  const serviceLinks = [
    { name: t('webDesign'), path: '/services/web-development' },
    { name: t('appDev'), path: '/services/app-development' },
    { name: t('ecommerce'), path: '/services/ecommerce' },
    { name: t('seoGoogle'), path: '/services/seo' },
    { name: t('uiUx'), path: '/services/ui-ux' },
    { name: t('socialMarketing'), path: '/services/marketing-sales' },
    { name: t('brandingGraphics'), path: '/services/graphics-design' },
    { name: t('mediaProduction'), path: '/services/video-production' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF className="w-4 h-4" />, href: 'https://www.facebook.com/share/194KjGcPox/?mibextid=wwXIfr', label: 'Facebook' },
    { icon: <FaLinkedinIn className="w-4 h-4" />, href: 'https://linkedin.com/company/sawdadigital', label: 'LinkedIn' },
    { icon: <FaInstagram className="w-4 h-4" />, href: 'https://www.instagram.com/sawdadigital?stkn=cGJuazZmNHZ1bjc4&utm_source=qr', label: 'Instagram' },
    { icon: <FaXTwitter className="w-4 h-4" />, href: 'https://x.com/sawdadigital?s=11', label: 'X' },
    { icon: <FaYoutube className="w-4 h-4" />, href: 'https://youtube.com/@sawdadigital', label: 'YouTube' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-sawda-dark-band text-white pt-12 md:pt-16 footer-safe-bottom font-sans">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px shimmer-border" />
      <div className="pointer-events-none absolute inset-0 bg-eng-grid-42 opacity-[0.08]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:gap-6 xl:grid-cols-[1.35fr_0.85fr_0.9fr_1fr]">
          {/* Col 1: Brand Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/14 bg-white/[0.07] p-5 md:p-6 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:border-white/24 hover:bg-white/[0.10]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Logo isFooter />
                <span className="inline-flex items-center rounded-full border border-[#F472B6]/40 bg-[#F472B6]/15 px-3 py-1 text-[11px] font-semibold text-[#FCE7F3]">
                  {language === 'bn' ? 'ডিজিটাল ও টেক স্টুডিও' : 'Digital & Tech Studio'}
                </span>
              </div>

              <p className="mt-4 text-sm leading-6 text-white/75">
                {language === 'bn'
                  ? 'সাওদা ডিজিটাল—ডিজাইন, সফটওয়্যার ইঞ্জিনিয়ারিং, এসইও ও পারফরম্যান্স মার্কেটিংয়ের সমন্বয়ে আপনার ব্র্যান্ডকে নিয়ে যায় পরবর্তী উচ্চতায়।'
                  : 'Sawda Digital combines custom web & app engineering, UI/UX design, technical SEO, and performance marketing to scale ambitious brands globally.'}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={social.label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.07] text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FCE7F3] hover:bg-[#FCE7F3] hover:text-[#2A0815] hover:shadow-[0_0_20px_rgba(244,114,182,0.45)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Company Card */}
          <div className="rounded-xl border border-white/10 bg-white/[0.045] p-5 md:p-6 backdrop-blur-md transition-colors duration-300 hover:border-white/18">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F9A8D4]">
              {language === 'bn' ? 'কোম্পানি' : 'Company'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="group relative inline-block text-white/78 transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#F472B6] after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services Card */}
          <div className="rounded-xl border border-white/10 bg-white/[0.045] p-5 md:p-6 backdrop-blur-md transition-colors duration-300 hover:border-white/18">
            <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F9A8D4]">
              {language === 'bn' ? 'সেবাসমূহ' : 'Services'}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.path}>
                  <Link
                    href={service.path}
                    className="group relative inline-block text-white/78 transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#F472B6] after:transition-transform after:duration-300 hover:after:scale-x-100"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.045] p-5 md:p-6 backdrop-blur-md transition-colors duration-300 hover:border-white/18">
            <div>
              <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F9A8D4]">
                {language === 'bn' ? 'যোগাযোগ' : 'Contact'}
              </h4>
              <div className="mt-4 space-y-3.5 text-sm text-white/80">
                <a
                  href="tel:+8801316464075"
                  className="flex items-center gap-3 transition-colors hover:text-[#FCE7F3]"
                >
                  <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-[#F472B6]">
                    <FaPhone className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-medium">+880 1316 464075</span>
                </a>

                <div className="flex items-center gap-3">
                  <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-[#F472B6]">
                    <FaEnvelope className="w-3.5 h-3.5" />
                  </span>
                  <ProtectedEmail accentAt={true} className="text-white/85 hover:text-[#FCE7F3] transition-colors" />
                </div>

                <a
                  href={SITE_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-start gap-3 transition-colors hover:text-[#FCE7F3] group"
                >
                  <span className="inline-flex size-8 flex-shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.06] text-[#F472B6] mt-0.5 transition-colors group-hover:border-[#F472B6]/50">
                    <FaLocationDot className="w-3.5 h-3.5" />
                  </span>
                  <address className="not-italic text-xs leading-5 text-white/70 group-hover:text-white/95 transition-colors">
                    {language === 'bn' ? SITE_LOCATION.addressBn : SITE_LOCATION.addressEn}
                  </address>
                </a>
              </div>
            </div>

            <a
              href="https://wa.me/8801316464075"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#FCE7F3]/60 hover:bg-[#FCE7F3] hover:text-[#2A0815]"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>{language === 'bn' ? 'হোয়াটসঅ্যাপে কথা বলুন' : 'Chat on WhatsApp'}</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 md:mt-10 flex flex-col gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center md:justify-between md:pt-6 text-xs sm:text-sm text-white/60">
          <p>
            © {currentYear} <span className="font-semibold text-white/85">Sawda Digital</span>.{' '}
            {language === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              {language === 'bn' ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
              {language === 'bn' ? 'শর্তাবলী' : 'Terms & Conditions'}
            </Link>
            <ScrollToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
