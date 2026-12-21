import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedEmail from '@/components/ui/ProtectedEmail';
import ContactForm from '@/components/contact/ContactForm';
import { getServerLanguage } from '@/lib/i18n-server';
import { SITE_LOCATION } from '@/lib/siteConfig';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaExternalLinkAlt } from 'react-icons/fa';
import { FaLinkedinIn, FaXTwitter, FaFacebookF, FaInstagram } from 'react-icons/fa6';
import { LuMessageSquare } from 'react-icons/lu';

export default async function ContactPage() {
  const language = await getServerLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-[#111111] font-sans overflow-x-hidden text-[#262626] dark:text-white transition-colors duration-300">
      <Navbar language={language} />

      <main className="relative pb-14 sm:pb-20 md:pb-28">
        <div className="absolute inset-0 top-0 h-[60vh] z-0 opacity-30 pointer-events-none bg-grid-dots" />

        {/* Header Section */}
        <div className="relative z-10 pt-8 sm:pt-14 md:pt-20 pb-6 sm:pb-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#FCE7F3] dark:bg-[#262626] border border-[#334155]/30 dark:border-white/10 text-[#262626] dark:text-white text-[11px] sm:text-xs font-black tracking-widest mb-4 sm:mb-6 uppercase shadow-sm">
            <LuMessageSquare className="w-3.5 h-3.5 mr-2 text-[#9D224D]" />{' '}
            {language === 'bn' ? 'যোগাযোগ করুন' : "LET'S CONNECT"}
          </div>
          <h1 className="text-2xl min-[380px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#262626] dark:text-white tracking-tight leading-tight mb-3 sm:mb-5">
            {language === 'bn'
              ? 'আপনার পরবর্তী প্রজেক্ট শুরু করতে প্রস্তুত?'
              : 'Ready to start your next project?'}
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {language === 'bn'
              ? 'আপনার নির্দিষ্ট কোনো প্রজেক্টের পরিকল্পনা থাকুক বা নতুন আইডিয়া নিয়ে পরামর্শ প্রয়োজন হোক—আমাদের অভিজ্ঞ টিম আপনাকে সহায়তা করতে প্রস্তুত।'
              : 'Whether you have a specific project in mind or just want to explore possibilities, our senior team is ready to help you achieve your goals.'}
          </p>
        </div>

        {/* Main Contact Section */}
        <div className="container mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-5 sm:gap-8 lg:gap-12">
            {/* Contact Information (SSR) */}
            <div className="w-full lg:w-5/12 xl:w-1/3 flex flex-col gap-4 sm:gap-6">
              <div className="bg-[#111827] rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-5 sm:p-8 md:p-10 text-white shadow-2xl relative overflow-hidden border border-white/10">
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#9D224D] rounded-full blur-[80px] opacity-20 pointer-events-none" />

                <h2 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-8 text-white">
                  {language === 'bn' ? 'যোগাযোগের তথ্য' : 'Contact Information'}
                </h2>

                <div className="space-y-5 sm:space-y-7">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#9D224D]/20 flex items-center justify-center flex-shrink-0 text-[#9D224D] border border-[#9D224D]/30">
                      <FaPhoneAlt className="text-base sm:text-lg" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5 sm:mb-1">
                        {language === 'bn' ? 'ফোন করুন' : 'Call Us'}
                      </p>
                      <a
                        href="tel:+8801316464075"
                        className="text-base sm:text-lg font-bold hover:text-[#9D224D] transition-colors break-words"
                      >
                        +880 1316 464075
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#9D224D]/20 flex items-center justify-center flex-shrink-0 text-[#9D224D] border border-[#9D224D]/30">
                      <FaEnvelope className="text-base sm:text-lg" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5 sm:mb-1">
                        {language === 'bn' ? 'ইমেইল পাঠান' : 'Email Us'}
                      </p>
                      <ProtectedEmail className="text-sm sm:text-base md:text-lg font-bold hover:text-[#9D224D] transition-colors break-all" />
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#9D224D]/20 flex items-center justify-center flex-shrink-0 text-[#9D224D] border border-[#9D224D]/30">
                      <FaMapMarkerAlt className="text-base sm:text-lg" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5 sm:mb-1">
                        {language === 'bn' ? 'অফিস ঠিকানা' : 'Visit Us'}
                      </p>
                      <a
                        href={SITE_LOCATION.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-sm sm:text-base font-bold leading-snug text-gray-200 hover:text-[#9D224D] transition-colors inline-block"
                      >
                        {language === 'bn' ? SITE_LOCATION.addressBn : SITE_LOCATION.addressEn}
                      </a>
                    </div>
                  </div>
                </div>

                <hr className="border-white/10 my-6 sm:my-8" />

                <div>
                  <p className="text-[11px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider mb-3 sm:mb-4">
                    {language === 'bn' ? 'সোশ্যাল মিডিয়ায় যুক্ত থাকুন' : 'Follow Us'}
                  </p>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3">
                    <a
                      href="https://www.facebook.com/share/194KjGcPox/?mibextid=wwXIfr"
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Facebook"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#9D224D] hover:border-[#9D224D] transition-all duration-300"
                    >
                      <FaFacebookF className="text-white text-sm" />
                    </a>
                    <a
                      href="https://linkedin.com/company/sawdadigital"
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="LinkedIn"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#9D224D] hover:border-[#9D224D] transition-all duration-300"
                    >
                      <FaLinkedinIn className="text-white text-sm" />
                    </a>
                    <a
                      href="https://x.com/sawdadigital?s=11"
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Twitter"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#9D224D] hover:border-[#9D224D] transition-all duration-300"
                    >
                      <FaXTwitter className="text-white text-sm" />
                    </a>
                    <a
                      href="https://www.instagram.com/sawdadigital?stkn=cGJuazZmNHZ1bjc4&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      aria-label="Instagram"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#9D224D] hover:border-[#9D224D] transition-all duration-300"
                    >
                      <FaInstagram className="text-white text-sm" />
                    </a>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/8801316464075"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-emerald-200 dark:border-emerald-800/60 shadow-sm flex items-center justify-between cursor-pointer group hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500 flex items-center justify-center text-white text-xl sm:text-2xl shadow-md shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <FaWhatsapp />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#262626] dark:text-white truncate">
                      {language === 'bn' ? 'হোয়াটসঅ্যাপে সরাসরি চ্যাট' : 'Chat on WhatsApp'}
                    </h3>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                      {language === 'bn' ? 'দ্রুততম রিপ্লাই সময় (৫ মিনিট)' : 'Fastest response time'}
                    </p>
                  </div>
                </div>
              </a>
            </div>

            {/* Contact Form Client Island */}
            <div className="w-full lg:w-7/12 xl:w-2/3">
              <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] p-5 sm:p-8 md:p-12 shadow-xl border border-[#FCE7F3] dark:border-white/10 relative">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-[#262626] dark:text-white mb-1.5 sm:mb-2">
                  {language === 'bn' ? 'আমাদের একটি মেসেজ পাঠান' : 'Send us a message'}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6 sm:mb-8 text-xs sm:text-sm md:text-base">
                  {language === 'bn'
                    ? 'নিচের ফর্মটি পূরণ করুন, আমাদের টিম ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবে।'
                    : 'Fill out the form below and our leadership team will get back to you within 24 hours.'}
                </p>

                <ContactForm language={language} />
              </div>
            </div>
          </div>

          {/* Office Location & Embedded Google Map */}
          <div className="mt-6 sm:mt-10 md:mt-14 bg-white dark:bg-[#1a1a1a] rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] p-4 sm:p-8 shadow-xl border border-[#FCE7F3] dark:border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#9D224D]/10 text-[#9D224D] flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-lg" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-2xl font-black text-[#262626] dark:text-white">
                    {language === 'bn' ? 'আমাদের অফিস লোকেশন' : 'Our Office Location'}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                    {language === 'bn' ? SITE_LOCATION.addressBn : SITE_LOCATION.addressEn}
                  </p>
                  <p className="text-[11px] font-mono text-[#9D224D] dark:text-[#F472B6] mt-1">
                    {SITE_LOCATION.plusCode}
                  </p>
                </div>
              </div>

              <a
                href={SITE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#9D224D] hover:bg-[#7A173A] text-white text-xs sm:text-sm font-bold shadow-md transition-all shrink-0"
              >
                <span>{language === 'bn' ? 'গুগল ম্যাপে খুলুন' : 'Open in Google Maps'}</span>
                <FaExternalLinkAlt className="w-3 h-3" />
              </a>
            </div>

            <div className="w-full h-72 sm:h-96 md:h-[420px] min-h-[280px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#FCE7F3] dark:border-white/10 bg-slate-100 dark:bg-[#262626]">
              <iframe
                title="Sawda Digital Office Location Map"
                src={SITE_LOCATION.mapsEmbedUrl}
                width="100%"
                height="420"
                className="block w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
}
