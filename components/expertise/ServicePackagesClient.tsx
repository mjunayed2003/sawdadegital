"use client";

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  FaCheck,
  FaWhatsapp,
  FaArrowRight,
  FaBullhorn,
  FaPenNib,
  FaMagnifyingGlass,
  FaVideo,
  FaStar,
  FaPhoneVolume,
  FaCode,
  FaDesktop,
  FaShopify,
  FaChevronDown,
} from 'react-icons/fa6';
import { LuSmartphone, LuZap } from 'react-icons/lu';
import type { Language } from '@/lib/i18n';
import type {
  LocalizedServiceCategory,
  LocalizedTier,
  ServiceIconKey,
} from '@/data/servicePackages';

interface ServicePackagesClientProps {
  language: Language;
  categories: LocalizedServiceCategory[];
  initialCategory: string;
  hideCategories: boolean;
}

function renderCategoryIcon(iconKey: ServiceIconKey) {
  switch (iconKey) {
    case 'social-media':
      return <FaBullhorn className="w-5 h-5" />;
    case 'branding-graphics':
      return <FaPenNib className="w-5 h-5" />;
    case 'seo-marketing':
      return <FaMagnifyingGlass className="w-5 h-5" />;
    case 'video-production':
      return <FaVideo className="w-5 h-5" />;
    case 'web-development':
      return <FaCode className="w-5 h-5" />;
    case 'app-development':
      return <LuSmartphone className="w-5 h-5" />;
    case 'ui-ux':
      return <FaDesktop className="w-5 h-5" />;
    case 'ecommerce':
      return <FaShopify className="w-5 h-5" />;
  }
}

export default function ServicePackagesClient({
  language,
  categories,
  initialCategory,
  hideCategories,
}: ServicePackagesClientProps) {
  const initialMatch = categories.find((c) => c.id === initialCategory) ?? categories[0];

  const [activeMainCat, setActiveMainCat] = useState<string>(initialMatch.id);
  const [activeSubCat, setActiveSubCat] = useState<string>(
    initialMatch.subcategories?.[0]?.id ?? ''
  );
  const [selectedTierId, setSelectedTierId] = useState<string>('basic');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isSubDropdownOpen, setIsSubDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const subDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (subDropdownRef.current && !subDropdownRef.current.contains(event.target as Node)) {
        setIsSubDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
        setIsSubDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleCategorySync = () => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category') || params.get('service');
      if (cat) {
        const match = categories.find((c) => c.id === cat);
        if (match) {
          setActiveMainCat(cat);
          setSelectedTierId('basic');
          setSelectedAddons([]);
          if (match.subcategories && match.subcategories.length > 0) {
            setActiveSubCat(match.subcategories[0].id);
          }
        }
      }
    };

    handleCategorySync();
    window.addEventListener('popstate', handleCategorySync);
    window.addEventListener('categorychange', handleCategorySync);
    return () => {
      window.removeEventListener('popstate', handleCategorySync);
      window.removeEventListener('categorychange', handleCategorySync);
    };
  }, [categories]);

  const currentMainCat = useMemo(
    () => categories.find((c) => c.id === activeMainCat) || categories[0],
    [categories, activeMainCat]
  );

  const currentSubCat = useMemo(() => {
    if (currentMainCat.subcategories && currentMainCat.subcategories.length > 0) {
      return (
        currentMainCat.subcategories.find((s) => s.id === activeSubCat) ||
        currentMainCat.subcategories[0]
      );
    }
    return null;
  }, [currentMainCat, activeSubCat]);

  const activeTiers = useMemo(
    () => (currentSubCat ? currentSubCat.tiers : currentMainCat.tiers || []),
    [currentMainCat, currentSubCat]
  );

  const activeAddons = useMemo(
    () => (currentSubCat ? currentSubCat.addons : currentMainCat.addons || []),
    [currentMainCat, currentSubCat]
  );

  const activeTier = useMemo(
    () => activeTiers.find((t) => t.id === selectedTierId) || activeTiers[0] || null,
    [activeTiers, selectedTierId]
  );

  const handleToggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  const calculateTotal = useMemo(() => {
    const basePrice = activeTier ? activeTier.price : 0;
    const addonsTotal = selectedAddons.reduce((sum, addonId) => {
      const addon = activeAddons.find((a) => a.id === addonId);
      return sum + (addon ? addon.price : 0);
    }, 0);
    return {
      basePrice,
      addonsTotal,
      grandTotal: basePrice + addonsTotal,
    };
  }, [activeTier, selectedAddons, activeAddons]);

  const formatBDT = (amount: number) => {
    if (language === 'bn') {
      const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return '৳ ' + amount.toLocaleString('en-US').replace(/[0-9]/g, (w) => bnDigits[+w]);
    }
    return '৳ ' + amount.toLocaleString('en-US');
  };

  const whatsappUrl = useMemo(() => {
    const serviceTitle = currentSubCat
      ? `${currentMainCat.title} (${currentSubCat.name})`
      : currentMainCat.title;
    const tierName = activeTier ? activeTier.name : 'Custom';

    const chosenAddonsList = selectedAddons
      .map((id) => {
        const a = activeAddons.find((item) => item.id === id);
        return a ? `• ${a.name} (${formatBDT(a.price)})` : '';
      })
      .filter(Boolean)
      .join('\n');

    let text =
      language === 'bn'
        ? `আসসালামু আলাইকুম সাওদা ডিজিটাল। আমি "${serviceTitle}" সার্ভিসের "${tierName}" প্যাকেজে আগ্রহী।\n\n`
        : `Hello Sawda Digital. I am interested in "${serviceTitle}" - "${tierName}".\n\n`;

    text +=
      language === 'bn'
        ? `মূল প্যাকেজ মূল্য: ${formatBDT(calculateTotal.basePrice)}\n`
        : `Base Package: ${formatBDT(calculateTotal.basePrice)}\n`;

    if (selectedAddons.length > 0) {
      text +=
        language === 'bn'
          ? `নির্বাচিত কাস্টম অ্যাড-অন:\n${chosenAddonsList}\nঅ্যাড-অন মোট: ${formatBDT(calculateTotal.addonsTotal)}\n\n`
          : `Selected Add-ons:\n${chosenAddonsList}\nAdd-ons Total: ${formatBDT(calculateTotal.addonsTotal)}\n\n`;
    }

    text +=
      language === 'bn'
        ? `সর্বমোট প্রাক্কলিত বাজেট: ${formatBDT(calculateTotal.grandTotal)}\n\nদয়া করে প্রজেক্টটি শুরুর বিষয়ে বিস্তারিত জানাবেন।`
        : `Total Estimated Budget: ${formatBDT(calculateTotal.grandTotal)}\n\nPlease let me know how we can proceed.`;

    return `https://wa.me/8801316464075?text=${encodeURIComponent(text)}`;
  }, [currentMainCat, currentSubCat, activeTier, selectedAddons, activeAddons, calculateTotal, language]);

  const getTierWhatsAppUrl = (tier: LocalizedTier) => {
    const serviceTitle = currentSubCat
      ? `${currentMainCat.title} (${currentSubCat.name})`
      : currentMainCat.title;
    const priceText = formatBDT(tier.price) + (tier.billingPeriod ? ` ${tier.billingPeriod}` : '');

    const text =
      language === 'bn'
        ? `আসসালামু আলাইকুম সাওদা ডিজিটাল। আমি "${serviceTitle}" সার্ভিসের "${tier.name}" (${priceText}) প্যাকেজটি নিতে আগ্রহী। দয়া করে প্রজেক্ট শুরুর বিষয়ে জানাবেন।`
        : `Hello Sawda Digital. I am interested in the "${tier.name}" (${priceText}) package for "${serviceTitle}". Please let me know how we can proceed.`;

    return `https://wa.me/8801316464075?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      {/* 1. Pricing Dropdown Selector Hub */}
      {!hideCategories && (
        <div
          className={`relative z-30 ${
            currentMainCat.subcategories && currentMainCat.subcategories.length > 0
              ? 'max-w-3xl'
              : 'max-w-xl'
          } mx-auto mb-10 px-4`}
        >
          <div className="text-center mb-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FCE7F3] dark:bg-white/10 text-[#9D224D] dark:text-[#f472b6] text-[11px] font-extrabold uppercase tracking-widest border border-[#9D224D]/20 dark:border-white/10 shadow-xs">
              <LuZap className="w-3.5 h-3.5" />
              {currentMainCat.subcategories && currentMainCat.subcategories.length > 0
                ? language === 'bn'
                  ? 'সার্ভিস ও সাব-ক্যাটাগরি ড্রপডাউন'
                  : 'SELECT SERVICE & SUB-CATEGORY'
                : language === 'bn'
                ? 'সার্ভিস ড্রপডাউন নির্বাচন করুন'
                : 'SELECT SERVICE CATEGORY'}
            </span>
          </div>

          <div
            className={`grid ${
              currentMainCat.subcategories && currentMainCat.subcategories.length > 0
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1'
            } gap-3 sm:gap-4 items-center`}
          >
            {/* Main Service Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setIsDropdownOpen((prev) => !prev);
                  setIsSubDropdownOpen(false);
                }}
                aria-expanded={isDropdownOpen}
                className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-white dark:bg-[#161618] border-2 border-slate-200 dark:border-white/10 hover:border-[#9D224D] dark:hover:border-[#9D224D] rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-[#9D224D]/10 text-[#9D224D] flex items-center justify-center text-lg flex-shrink-0 group-hover:scale-105 group-hover:bg-[#9D224D] group-hover:text-white transition-all duration-300">
                    {renderCategoryIcon(currentMainCat.iconKey)}
                  </div>
                  <div className="text-left truncate">
                    <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-gray-500">
                      {language === 'bn' ? 'মূল সার্ভিস' : 'Main Service'}
                    </div>
                    <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                      {currentMainCat.title}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <div
                    className={`w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-[#9D224D] transition-transform duration-300 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <FaChevronDown className="w-3 h-3" />
                  </div>
                </div>
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 right-0 mt-2 p-2 sm:p-2.5 bg-white/98 dark:bg-[#161618]/98 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl z-50 max-h-[70vh] overflow-y-auto thin-scrollbar">
                  <div className="grid grid-cols-1 gap-1.5">
                    {categories.map((cat) => {
                      const isActive = activeMainCat === cat.id;
                      const hasSub = Boolean(cat.subcategories && cat.subcategories.length > 0);
                      return (
                        <div key={cat.id} className="flex flex-col">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMainCat(cat.id);
                              setSelectedTierId('basic');
                              setSelectedAddons([]);
                              if (hasSub && cat.subcategories) {
                                setActiveSubCat(cat.subcategories[0].id);
                              }
                              if (!hasSub) {
                                setIsDropdownOpen(false);
                              }
                            }}
                            className={`w-full flex items-center justify-between p-3 rounded-xl sm:rounded-2xl transition-all duration-200 text-left cursor-pointer ${
                              isActive
                                ? 'bg-[#9D224D]/10 dark:bg-[#9D224D]/25 border border-[#9D224D]/30'
                                : 'hover:bg-slate-50 dark:hover:bg-white/5 border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0 transition-colors ${
                                  isActive
                                    ? 'bg-[#9D224D] text-white'
                                    : 'bg-slate-100 dark:bg-white/5 text-[#9D224D]'
                                }`}
                              >
                                {renderCategoryIcon(cat.iconKey)}
                              </div>
                              <div className="truncate">
                                <div
                                  className={`text-sm font-bold truncate ${
                                    isActive
                                      ? 'text-[#9D224D] dark:text-white'
                                      : 'text-slate-800 dark:text-gray-200'
                                  }`}
                                >
                                  {cat.title}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-gray-400 truncate">
                                  {cat.subtitle}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 flex-shrink-0">
                              {hasSub && (
                                <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#9D224D]/10 dark:bg-[#9D224D]/20 text-[#9D224D] dark:text-[#f472b6] font-bold">
                                  {cat.subcategories?.length}{' '}
                                  {language === 'bn' ? 'টি অপশন' : 'Options'}
                                </span>
                              )}
                              {isActive && (
                                <div className="w-5 h-5 rounded-full bg-[#9D224D] text-white flex items-center justify-center flex-shrink-0 text-xs">
                                  <FaCheck className="w-2.5 h-2.5" />
                                </div>
                              )}
                            </div>
                          </button>

                          {hasSub && isActive && (
                            <div className="ml-6 pl-3 my-1.5 border-l-2 border-[#9D224D]/30 flex flex-col gap-1">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-gray-500 py-1">
                                {language === 'bn' ? 'সাব-সার্ভিস বেছে নিন:' : 'Choose Sub-Service:'}
                              </span>
                              {cat.subcategories?.map((sub) => {
                                const isSubActive = activeSubCat === sub.id;
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setActiveMainCat(cat.id);
                                      setActiveSubCat(sub.id);
                                      setSelectedTierId('basic');
                                      setSelectedAddons([]);
                                      setIsDropdownOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                      isSubActive
                                        ? 'bg-[#9D224D] text-white shadow-xs'
                                        : 'text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5'
                                    }`}
                                  >
                                    <span>{sub.name}</span>
                                    {isSubActive && <FaCheck className="w-2.5 h-2.5" />}
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Subcategory Dropdown */}
            {currentMainCat.subcategories && currentMainCat.subcategories.length > 0 && (
              <div className="relative" ref={subDropdownRef}>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubDropdownOpen((prev) => !prev);
                    setIsDropdownOpen(false);
                  }}
                  aria-expanded={isSubDropdownOpen}
                  className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-white dark:bg-[#161618] border-2 border-slate-200 dark:border-white/10 hover:border-[#9D224D] dark:hover:border-[#9D224D] rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-[#9D224D]/10 text-[#9D224D] flex items-center justify-center text-base flex-shrink-0 group-hover:scale-105 group-hover:bg-[#9D224D] group-hover:text-white transition-all duration-300">
                      <FaCheck className="w-4 h-4" />
                    </div>
                    <div className="text-left truncate">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-[#9D224D] dark:text-rose-400">
                        {language === 'bn' ? 'সাব-ক্যাটাগরি' : 'Sub-Category'}
                      </div>
                      <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                        {currentSubCat?.name}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <div
                      className={`w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-[#9D224D] transition-transform duration-300 ${
                        isSubDropdownOpen ? 'rotate-180' : ''
                      }`}
                    >
                      <FaChevronDown className="w-3 h-3" />
                    </div>
                  </div>
                </button>

                {isSubDropdownOpen && (
                  <div className="absolute left-0 right-0 mt-2 p-2 bg-white/98 dark:bg-[#161618]/98 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl z-50 max-h-[60vh] overflow-y-auto thin-scrollbar">
                    <div className="grid grid-cols-1 gap-1">
                      {currentMainCat.subcategories.map((sub) => {
                        const isSubActive = activeSubCat === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => {
                              setActiveSubCat(sub.id);
                              setSelectedTierId('basic');
                              setSelectedAddons([]);
                              setIsSubDropdownOpen(false);
                            }}
                            className={`w-full flex items-center justify-between p-3 rounded-xl sm:rounded-2xl transition-all duration-200 text-left cursor-pointer ${
                              isSubActive
                                ? 'bg-[#9D224D]/10 dark:bg-[#9D224D]/25 border border-[#9D224D]/30 text-[#9D224D] dark:text-white font-bold'
                                : 'hover:bg-slate-50 dark:hover:bg-white/5 border border-transparent text-slate-700 dark:text-gray-300'
                            }`}
                          >
                            <span className="text-sm font-semibold">{sub.name}</span>
                            {isSubActive && (
                              <div className="w-5 h-5 rounded-full bg-[#9D224D] text-white flex items-center justify-center text-xs flex-shrink-0">
                                <FaCheck className="w-2.5 h-2.5" />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dedicated Service Page Subcategory Dropdown */}
      {hideCategories && currentMainCat.subcategories && currentMainCat.subcategories.length > 0 && (
        <div className="relative z-20 max-w-md mx-auto mb-10 px-4" ref={subDropdownRef}>
          <div className="text-center mb-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE7F3] dark:bg-white/10 text-[#9D224D] dark:text-[#f472b6] text-[11px] font-extrabold uppercase tracking-widest border border-[#9D224D]/20 dark:border-white/10 shadow-xs">
              <LuZap className="w-3.5 h-3.5" />
              {language === 'bn' ? 'প্যাকেজ টাইপ নির্বাচন করুন' : 'SELECT PACKAGE TYPE'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsSubDropdownOpen((prev) => !prev)}
            aria-expanded={isSubDropdownOpen}
            className="w-full flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-white dark:bg-[#161618] border-2 border-slate-200 dark:border-white/10 hover:border-[#9D224D] dark:hover:border-[#9D224D] rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#9D224D]/10 text-[#9D224D] flex items-center justify-center text-base flex-shrink-0 group-hover:scale-105 group-hover:bg-[#9D224D] group-hover:text-white transition-all duration-300">
                <FaCheck className="w-4 h-4" />
              </div>
              <div className="text-left truncate">
                <div className="text-[10px] uppercase font-bold tracking-wider text-[#9D224D] dark:text-rose-400">
                  {language === 'bn' ? 'সাব-ক্যাটাগরি' : 'Sub-Category'}
                </div>
                <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate">
                  {currentSubCat?.name}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <div
                className={`w-7 h-7 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 group-hover:text-[#9D224D] transition-transform duration-300 ${
                  isSubDropdownOpen ? 'rotate-180' : ''
                }`}
              >
                <FaChevronDown className="w-3 h-3" />
              </div>
            </div>
          </button>

          {isSubDropdownOpen && (
            <div className="absolute left-4 right-4 mt-2 p-2 bg-white/98 dark:bg-[#161618]/98 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl z-40 max-h-[60vh] overflow-y-auto thin-scrollbar">
              <div className="grid grid-cols-1 gap-1">
                {currentMainCat.subcategories.map((sub) => {
                  const isSubActive = activeSubCat === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        setActiveSubCat(sub.id);
                        setSelectedTierId('basic');
                        setSelectedAddons([]);
                        setIsSubDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-xl sm:rounded-2xl transition-all duration-200 text-left cursor-pointer ${
                        isSubActive
                          ? 'bg-[#9D224D]/10 dark:bg-[#9D224D]/25 border border-[#9D224D]/30 text-[#9D224D] dark:text-white font-bold'
                          : 'hover:bg-slate-50 dark:hover:bg-white/5 border border-transparent text-slate-700 dark:text-gray-300'
                      }`}
                    >
                      <span className="text-sm font-semibold">{sub.name}</span>
                      {isSubActive && (
                        <div className="w-5 h-5 rounded-full bg-[#9D224D] text-white flex items-center justify-center text-xs flex-shrink-0">
                          <FaCheck className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Active Service Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-14 pt-2 px-1">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#FCE7F3] dark:bg-[#262626] border border-[#334155]/30 dark:border-white/10 text-[#262626] dark:text-white text-[11px] sm:text-xs font-black tracking-widest mb-4 uppercase shadow-xs">
          {language === 'bn' ? 'সার্ভিস প্যাকেজ ও রেট' : 'SERVICE PACKAGES & RATES'}
        </div>
        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight mb-3">
          {currentSubCat ? currentSubCat.name : currentMainCat.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          {currentMainCat.subtitle}
        </p>
      </div>

      {/* 4. Side-by-Side Package Cards Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 ${
          activeTiers.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-5 sm:gap-6 lg:gap-8 mb-12 md:mb-20 items-stretch`}
      >
        {activeTiers.map((plan) => {
          const isPopular = plan.isPopular;
          return (
            <div
              key={`${activeMainCat}-${activeSubCat}-${plan.id}`}
              className={`rounded-3xl md:rounded-[2.5rem] p-5 sm:p-7 md:p-8 flex flex-col justify-between transition-all duration-300 relative border ${
                isPopular
                  ? 'bg-white dark:bg-[#1a1a1a] border-[#9D224D] shadow-2xl lg:scale-[1.02] z-10'
                  : 'bg-white dark:bg-[#1a1a1a] border-[#FCE7F3] dark:border-white/10 shadow-md hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {isPopular && (
                <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#9D224D] text-white text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg whitespace-nowrap">
                  {plan.badge || (language === 'bn' ? 'সবচেয়ে জনপ্রিয়' : 'Most Popular')}
                </span>
              )}

              <div>
                <h4 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white mb-2">
                  {plan.name}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-5 min-h-[34px] leading-relaxed">
                  {plan.description}
                </p>

                <div className="text-3xl sm:text-4xl font-black text-[#9D224D] mb-5 flex items-baseline gap-1">
                  <span>{formatBDT(plan.price)}</span>
                  {plan.billingPeriod && (
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      {plan.billingPeriod}
                    </span>
                  )}
                </div>

                <div className="space-y-3 pt-5 border-t border-gray-100 dark:border-white/10 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <div
                      key={fIndex}
                      className="flex items-start gap-2.5 text-xs text-gray-700 dark:text-gray-300"
                    >
                      <FaCheck className="w-3.5 h-3.5 text-[#9D224D] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={getTierWhatsAppUrl(plan)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-full font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
                    isPopular
                      ? 'bg-[#9D224D] text-white hover:bg-[#7A173A]'
                      : 'bg-[#111827] dark:bg-white text-white dark:text-[#111827] hover:bg-[#9D224D] dark:hover:bg-[#9D224D] dark:hover:text-white'
                  }`}
                >
                  <FaWhatsapp className="text-base" />
                  <span>{language === 'bn' ? 'শুরু করুন / হোয়াটসঅ্যাপ' : 'Get Started / WhatsApp'}</span>
                  <FaArrowRight className="w-3 h-3" />
                </a>

                {activeAddons && activeAddons.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTierId(plan.id);
                      const addonSec = document.getElementById('custom-addons-section');
                      if (addonSec) addonSec.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-1.5 rounded-full text-[11px] font-semibold text-slate-500 dark:text-gray-400 hover:text-[#9D224D] dark:hover:text-rose-400 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>
                      {language === 'bn' ? '+ কাস্টম অ্যাড-অন যোগ করুন' : '+ Customize with Add-ons'}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 5. Custom Add-ons Checkboxes Section */}
      {activeAddons && activeAddons.length > 0 && (
        <div
          id="custom-addons-section"
          className="bg-white dark:bg-[#161618] rounded-3xl md:rounded-[2.5rem] border border-slate-200/80 dark:border-white/10 shadow-xl p-5 sm:p-8 md:p-10 mb-12 transition-all"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-orange-500/10 text-orange-600 dark:text-orange-400 mb-2 border border-orange-500/20">
                {language === 'bn' ? 'কাস্টম অপশন' : 'CUSTOM MODULAR ADD-ONS'}
              </span>
              <h4 className="text-lg sm:text-2xl font-black text-[#0f172a] dark:text-white">
                {language === 'bn'
                  ? 'চেকবক্স দিয়ে কাস্টম অ্যাড-অন যোগ করুন (ঐচ্ছিক)'
                  : 'Customize Your Deliverables with Add-on Checkboxes'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
                {language === 'bn'
                  ? 'যেকোনো প্যাকেজের সাথে প্রয়োজনমতো অতিরিক্ত সেবা বেছে নিন, লাইভ মোট বাজেট স্বয়ংক্রিয়ভাবে আপডেট হবে।'
                  : 'Check any custom extras to dynamically calculate your live estimate.'}
              </p>
            </div>

            <div className="flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-2 w-full sm:w-auto bg-slate-100 dark:bg-white/5 p-2 rounded-2xl border border-slate-200/70 dark:border-white/10">
              <span className="text-xs font-bold text-slate-600 dark:text-gray-300 px-2 whitespace-nowrap">
                {language === 'bn' ? 'নির্বাচিত প্যাকেজ:' : 'Base Package:'}
              </span>
              <select
                value={activeTier?.id ?? ''}
                onChange={(e) => setSelectedTierId(e.target.value)}
                className="w-full min-[420px]:w-auto min-w-0 bg-white dark:bg-[#202024] text-xs font-bold text-slate-800 dark:text-white px-3 py-2 min-[420px]:py-1.5 rounded-xl border border-slate-200 dark:border-white/10 focus:outline-none cursor-pointer"
              >
                {activeTiers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({formatBDT(t.price)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {activeAddons.map((addon) => {
              const isChecked = selectedAddons.includes(addon.id);
              return (
                <button
                  type="button"
                  key={addon.id}
                  onClick={() => handleToggleAddon(addon.id)}
                  className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5 text-left select-none ${
                    isChecked
                      ? 'bg-[#9D224D]/5 dark:bg-[#9D224D]/15 border-[#9D224D] shadow-sm'
                      : 'bg-slate-50 dark:bg-[#1a1a1e] border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                >
                  <div className="pt-0.5">
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        isChecked
                          ? 'bg-[#9D224D] border-[#9D224D] text-white'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-[#121214]'
                      }`}
                    >
                      {isChecked && <FaCheck className="w-3 h-3" />}
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-bold text-[#0f172a] dark:text-white mb-1 leading-snug">
                      {addon.name}
                    </p>
                    <span className="inline-block text-xs font-extrabold text-[#9D224D] dark:text-rose-400">
                      {formatBDT(addon.price)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Summary Bar */}
          <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-slate-900 via-[#1e293b] to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 border border-white/10">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#9D224D]/30 border border-[#9D224D]/50 flex items-center justify-center text-white text-2xl flex-shrink-0">
                <FaStar />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">
                  {language === 'bn' ? 'মোট প্রাক্কলিত বাজেট' : 'TOTAL ESTIMATED COST'}
                </p>
                <div className="flex items-baseline gap-2 justify-center sm:justify-start">
                  <span className="text-3xl sm:text-4xl font-black text-white">
                    {formatBDT(calculateTotal.grandTotal)}
                  </span>
                  {selectedAddons.length > 0 && (
                    <span className="text-xs font-semibold text-emerald-400">
                      ({selectedAddons.length} {language === 'bn' ? 'অ্যাড-অন যুক্ত' : 'addons added'})
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm transition-all shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer"
              >
                <FaWhatsapp className="text-lg" />
                <span>{language === 'bn' ? 'হোয়াটসঅ্যাপে বুক করুন' : 'Book via WhatsApp'}</span>
              </a>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all cursor-pointer"
              >
                <FaPhoneVolume className="text-xs text-rose-300" />
                <span>{language === 'bn' ? 'কাস্টম কোটেশন চান?' : 'Get Custom Quote'}</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
