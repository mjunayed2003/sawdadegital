"use client";

import React, { useState } from 'react';
import type { Language } from '@/lib/i18n';

interface ContactFormProps {
  language: Language;
}

export default function ContactForm({ language }: ContactFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName} ${lastName}`.trim();
    const message =
      language === 'bn'
        ? `আসসালামু আলাইকুম সাওদা ডিজিটাল।\nনাম: ${fullName || 'N/A'}\nইমেইল: ${email || 'N/A'}\nফোন: ${phone || 'N/A'}\nসার্ভিস: ${service || 'General'}\nবিস্তারিত: ${details || 'N/A'}`
        : `Hello Sawda Digital!\nName: ${fullName || 'N/A'}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nService: ${service || 'General'}\nDetails: ${details || 'N/A'}`;

    setSubmitted(true);
    window.open(
      `https://wa.me/8801316464075?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
            {language === 'bn' ? 'নামের প্রথম অংশ' : 'First Name'}
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder={language === 'bn' ? 'যেমন: খাইরুল' : 'Khairul'}
            className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all text-sm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
            {language === 'bn' ? 'নামের শেষ অংশ' : 'Last Name'}
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder={language === 'bn' ? 'যেমন: বাশার' : 'Basar'}
            className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
            {language === 'bn' ? 'ইমেইল অ্যাড্রেস' : 'Email Address'}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@company.com"
            className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all text-sm"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
            {language === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={language === 'bn' ? '+৮৮০ ১৭১২-৩৪৫৬৭৮' : '+880 1712-345678'}
            className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
          {language === 'bn' ? 'কাঙ্ক্ষিত সেবা নির্বাচন করুন' : 'Service of Interest'}
        </label>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all text-sm cursor-pointer"
        >
          <option value="">
            {language === 'bn' ? 'একটি সেবা নির্বাচন করুন...' : 'Select a service area...'}
          </option>
          <option value="Web Design & Development">
            {language === 'bn' ? '১. ওয়েব ডিজাইন ও ডেভেলপমেন্ট' : '1. Web Design & Development'}
          </option>
          <option value="Media & Content Production">
            {language === 'bn' ? '২. মিডিয়া ও কনটেন্ট প্রোডাকশন' : '2. Media & Content Production'}
          </option>
          <option value="Social Media Management & Marketing">
            {language === 'bn'
              ? '৩. সোশ্যাল মিডিয়া ম্যানেজমেন্ট ও মার্কেটিং'
              : '3. Social Media Management & Marketing'}
          </option>
          <option value="Branding & Graphics Design">
            {language === 'bn' ? '৪. ব্র্যান্ডিং ও গ্রাফিক্স ডিজাইন' : '4. Branding & Graphics Design'}
          </option>
          <option value="SEO & Google Marketing">
            {language === 'bn' ? '৫. এসইও ও গুগল মার্কেটিং' : '5. SEO & Google Marketing'}
          </option>
          <option value="E-commerce Solutions">
            {language === 'bn' ? '৬. ই-কমার্স সলিউশনস' : '6. E-commerce Solutions'}
          </option>
          <option value="App Development">
            {language === 'bn' ? '৭. অ্যাপ ডেভেলপমেন্ট' : '7. App Development'}
          </option>
          <option value="UI/UX Design">
            {language === 'bn' ? '৮. ইউআই/ইউএক্স ডিজাইন' : '8. UI/UX Design'}
          </option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
          {language === 'bn' ? 'আপনার প্রজেক্টের বিবরণ' : 'Project Details & Goals'}
        </label>
        <textarea
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder={
            language === 'bn'
              ? 'আপনার প্রজেক্টের বিস্তারিত চাহিদা, সময়সীমা এবং লক্ষ্য আমাদের জানান...'
              : 'Tell us about your requirements, timeline, and deliverables...'
          }
          className="w-full bg-[#F8FAFC] dark:bg-[#262626] border border-[#FCE7F3] dark:border-white/10 rounded-2xl px-4 py-3.5 text-[#262626] dark:text-white focus:outline-none focus:border-[#9D224D] focus:ring-2 focus:ring-[#9D224D]/20 transition-all resize-none text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="w-full sm:w-auto px-10 py-4 bg-[#9D224D] text-white rounded-full font-bold hover:bg-[#7A173A] transition-all duration-300 shadow-lg shadow-[#9D224D]/25 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
        >
          {language === 'bn' ? 'মেসেজ পাঠান' : 'Send Message'}
        </button>

        {submitted && (
          <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            {language === 'bn'
              ? 'হোয়াটসঅ্যাপে আপনার মেসেজ প্রস্তুত করা হয়েছে!'
              : 'Your inquiry has been prepared on WhatsApp!'}
          </span>
        )}
      </div>
    </form>
  );
}
