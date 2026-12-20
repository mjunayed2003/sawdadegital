import type { Metadata } from 'next';
import Link from 'next/link';
import { FiShield, FiArrowLeft, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedEmail from '@/components/ui/ProtectedEmail';
import { getServerLanguage } from '@/lib/i18n-server';
import { SITE_LOCATION } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read the Privacy Policy of Sawda Digital to understand how we collect, use, protect, and respect your personal and business information.',
  alternates: {
    canonical: 'https://sawdadigital.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy | Sawda Digital',
    description:
      'Learn how Sawda Digital collects, uses, and protects your data across our website and digital services.',
    url: 'https://sawdadigital.com/privacy-policy',
    type: 'website',
  },
};

export default async function PrivacyPolicyPage() {
  const language = await getServerLanguage();
  const isBn = language === 'bn';

  const sections = isBn
    ? [
        {
          title: '১. আমরা যে তথ্য সংগ্রহ করি',
          body: 'আপনি যখন আমাদের ওয়েবসাইট ভিজিট করেন, ফর্ম পূরণ করেন বা হোয়াটসঅ্যাপ/ইমেইলের মাধ্যমে যোগাযোগ করেন, তখন আমরা আপনার নাম, ইমেইল ঠিকানা, ফোন নম্বর এবং প্রজেক্ট সম্পর্কিত প্রয়োজনীয় তথ্য সংগ্রহ করতে পারি।',
        },
        {
          title: '২. তথ্যের ব্যবহার',
          body: 'আপনার প্রদত্ত তথ্য আমরা কেবলমাত্র আপনার প্রশ্নের উত্তর দেওয়া, প্রজেক্টের প্রস্তাবনা তৈরি করা, সেবা প্রদান, গ্রাহক সহায়তা এবং আমাদের ওয়েবসাইট ও সেবার মান উন্নয়নের কাজে ব্যবহার করি।',
        },
        {
          title: '৩. কুকিজ ও অ্যানালিটিক্স',
          body: 'আপনার ভাষা পছন্দ (`en`/`bn`) ও থিম (`light`/`dark`) সংরক্ষণ করতে এবং ওয়েবসাইটের পারফরম্যান্স বিশ্লেষণ করতে (যেমন Google Analytics) আমরা কুকিজ ব্যবহার করি। আপনি চাইলে ব্রাউজার সেটিংস থেকে কুকিজ নিয়ন্ত্রণ করতে পারেন।',
        },
        {
          title: '৪. তথ্য নিরাপত্তা ও গোপনীয়তা',
          body: 'আমরা আপনার ব্যক্তিগত ও ব্যবসায়িক তথ্য নিরাপদ রাখতে আধুনিক নিরাপত্তা ব্যবস্থা ও এনক্রিপশন ব্যবহার করি। আপনার অনুমতি ছাড়া আমরা কখনোই আপনার তথ্য কোনো তৃতীয় পক্ষের কাছে বিক্রি বা ভাড়া দিই না।',
        },
        {
          title: '৫. তৃতীয় পক্ষের সেবা',
          body: 'আমাদের ওয়েবসাইটে WhatsApp, Google Maps, এবং পেমেন্ট বা অ্যানালিটিক্স সেবার লিংক/এম্বেড থাকতে পারে। এই সেবাগুলোর নিজস্ব গোপনীয়তা নীতি প্রযোজ্য হবে।',
        },
        {
          title: '৬. আপনার অধিকার',
          body: 'আপনি যেকোনো সময় আমাদের কাছে সংরক্ষিত আপনার তথ্য জানতে, সংশোধন করতে বা মুছে ফেলার অনুরোধ করতে পারেন। এ জন্য নিচের যোগাযোগ মাধ্যমে আমাদের সাথে যোগাযোগ করুন।',
        },
        {
          title: '৭. নীতিমালায় পরিবর্তন',
          body: 'সময়ের সাথে সাথে আমাদের এই গোপনীয়তা নীতি আপডেট হতে পারে। যেকোনো পরিবর্তন এই পেজে প্রকাশ করা হবে এবং সর্বশেষ আপডেটের তারিখ উপরে উল্লেখ থাকবে।',
        },
      ]
    : [
        {
          title: '1. Information We Collect',
          body: 'When you visit our website, submit an inquiry form, or contact us via WhatsApp or email, we may collect personal and business details such as your name, email address, phone number, and project requirements.',
        },
        {
          title: '2. How We Use Your Information',
          body: 'We use your information solely to respond to inquiries, prepare project proposals, deliver contracted digital services, provide customer support, and improve our website experience and service quality.',
        },
        {
          title: '3. Cookies & Analytics',
          body: 'We use essential cookies to remember your language preference (`en`/`bn`) and theme settings (`light`/`dark`), along with analytics tools (such as Google Analytics) to understand traffic and improve site performance. You can control cookies via your browser settings.',
        },
        {
          title: '4. Data Protection & Confidentiality',
          body: 'We implement industry-standard technical and organizational safeguards to keep your personal and project data secure. We never sell, rent, or trade your personal information to third parties.',
        },
        {
          title: '5. Third-Party Services',
          body: 'Our website may include links or embeds from third-party services such as WhatsApp, Google Maps, and analytics providers. Their respective privacy policies govern any data processed directly by those platforms.',
        },
        {
          title: '6. Your Rights',
          body: 'You have the right to request access to, correction of, or deletion of your personal information held by Sawda Digital. Please contact us using the details below to make a request.',
        },
        {
          title: '7. Updates to This Policy',
          body: 'We may update this Privacy Policy periodically to reflect operational, legal, or regulatory changes. Any updates will be published on this page with the revised effective date.',
        },
      ];

  return (
    <div className="min-h-screen bg-[#FDF7FA] dark:bg-[#12090D] text-[#1F0D15] dark:text-white font-sans overflow-x-clip transition-colors duration-300">
      <Navbar language={language} />

      <main className="relative py-12 sm:py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#F472B6]/12 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#F3D4E3] dark:border-white/15 bg-white/80 dark:bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#7A173A] dark:text-[#FCE7F3] transition-colors hover:border-[#9D224D]/60"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            <span>{isBn ? 'হোমে ফিরে যান' : 'Back to Home'}</span>
          </Link>

          <div className="mt-8 rounded-3xl md:rounded-[2rem] border border-[#F3D4E3] dark:border-white/10 bg-white/85 dark:bg-[#1B0C13]/90 p-6 sm:p-10 md:p-12 shadow-soft backdrop-blur-md">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F3D4E3] dark:border-[#F472B6]/30 bg-[#FCE7F3]/75 dark:bg-[#9D224D]/25 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#9D224D] dark:text-[#FCE7F3]">
              <FiShield className="w-3.5 h-3.5" />
              <span>{isBn ? 'গোপনীয়তা নীতি' : 'Privacy Policy'}</span>
            </div>

            <h1 className="mt-5 font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#1F0D15] dark:text-white">
              {isBn ? 'সাওদা ডিজিটাল গোপনীয়তা নীতি' : 'Privacy Policy'}
            </h1>
            <p className="mt-3 text-xs sm:text-sm font-medium text-[#5F4B54] dark:text-[#CBBAC2]">
              {isBn ? 'সর্বশেষ আপডেট: ডিসেম্বর ২০২৬' : 'Last updated: December 2026'}
            </p>

            <p className="mt-6 text-sm sm:text-base leading-7 text-[#4A3841] dark:text-white/80">
              {isBn
                ? 'সাওদা ডিজিটাল ("আমরা", "আমাদের") আপনার গোপনীয়তাকে সর্বোচ্চ গুরুত্ব দেয়। এই নীতিমালায় বর্ণনা করা হয়েছে কীভাবে আমরা আমাদের ওয়েবসাইট ও সেবার মাধ্যমে সংগৃহীত তথ্য ব্যবহার ও সুরক্ষিত রাখি।'
                : 'Sawda Digital ("we", "our", "us") respects your privacy and is committed to protecting the personal and business information you share with us. This Privacy Policy explains how we collect, use, and safeguard your information.'}
            </p>

            <div className="mt-8 space-y-6">
              {sections.map((section) => (
                <section
                  key={section.title}
                  className="rounded-2xl border border-[#F3D4E3]/80 dark:border-white/10 bg-[#FDF7FA]/70 dark:bg-white/[0.03] p-5 sm:p-6"
                >
                  <h2 className="font-heading text-lg sm:text-xl font-semibold text-[#1F0D15] dark:text-white">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-[#5F4B54] dark:text-[#CBBAC2]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            {/* Contact Box */}
            <div className="mt-10 rounded-2xl border border-[#9D224D]/25 dark:border-[#F472B6]/25 bg-gradient-to-br from-[#210610] via-[#4A0E24] to-[#7A173A] p-6 sm:p-8 text-white">
              <h2 className="font-heading text-lg sm:text-xl font-semibold">
                {isBn ? 'যোগাযোগের তথ্য' : 'Contact Us Regarding Privacy'}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/75">
                {isBn
                  ? 'এই গোপনীয়তা নীতি সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন:'
                  : 'If you have any questions or requests about this Privacy Policy, please reach out:'}
              </p>
              <div className="mt-5 space-y-3 text-sm text-white/90">
                <div className="flex items-center gap-3 min-w-0">
                  <FiMail className="w-4 h-4 shrink-0 text-[#F472B6]" />
                  <ProtectedEmail accentAt className="break-all hover:text-[#FCE7F3]" />
                </div>
                <a
                  href="tel:+8801316464075"
                  className="flex items-center gap-3 hover:text-[#FCE7F3] transition-colors"
                >
                  <FiPhone className="w-4 h-4 shrink-0 text-[#F472B6]" />
                  <span>+880 1316 464075</span>
                </a>
                <a
                  href={SITE_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-start gap-3 hover:text-[#FCE7F3] transition-colors"
                >
                  <FiMapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#F472B6]" />
                  <span>{isBn ? SITE_LOCATION.addressBn : SITE_LOCATION.addressEn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
