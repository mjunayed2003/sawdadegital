import type { Metadata } from 'next';
import Link from 'next/link';
import { FiFileText, FiArrowLeft, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedEmail from '@/components/ui/ProtectedEmail';
import { getServerLanguage } from '@/lib/i18n-server';
import { SITE_LOCATION } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Review the Terms & Conditions governing Sawda Digital’s web development, app engineering, UI/UX, SEO, media production, and digital marketing services.',
  alternates: {
    canonical: 'https://sawdadigital.com/terms-and-conditions',
  },
  openGraph: {
    title: 'Terms & Conditions | Sawda Digital',
    description:
      'Clear milestone-based terms, IP ownership, revision scope, and service commitments for Sawda Digital clients.',
    url: 'https://sawdadigital.com/terms-and-conditions',
    type: 'website',
  },
};

export default async function TermsAndConditionsPage() {
  const language = await getServerLanguage();
  const isBn = language === 'bn';

  const sections = isBn
    ? [
        {
          title: '১. কাজের পরিধি ও চুক্তি',
          body: 'প্রতিটি প্রজেক্ট শুরু করার আগে লিখিত প্রজেক্ট স্কোপ, ডেলিভারেবলস, সময়সীমা এবং বাজেট নির্ধারণ করা হবে। চুক্তির বাইরে কোনো অতিরিক্ত ফিচার বা কাজের জন্য আলাদা কোটেশন প্রযোজ্য হবে।',
        },
        {
          title: '২. পেমেন্ট ও মাইলস্টোন',
          body: 'সাধারণত প্রজেক্ট শুরুর পূর্বে ৫০% অগ্রিম পেমেন্ট এবং কাজ সম্পন্ন ও রিভিউ হওয়ার পর বাকি ৫০% পরিশোধ করতে হয়। মাসিক সার্ভিসের ক্ষেত্রে প্রতিটি বিলিং সাইকেলের শুরুতে পেমেন্ট প্রদেয়।',
        },
        {
          title: '৩. রিভিশন ও সময়সীমা',
          body: 'প্রতিটি প্যাকেজে নির্ধারিত সংখ্যক ফ্রি রিভিশন অন্তর্ভুক্ত থাকে। ক্লায়েন্টের পক্ষ থেকে কনটেন্ট, ফিডব্যাক বা অ্যাপ্রুভাল দিতে বিলম্ব হলে ডেলিভারি সময়সীমা সেই অনুযায়ী বাড়তে পারে।',
        },
        {
          title: '৪. মেধাস্বত্ব ও সোর্স কোড (IP Ownership)',
          body: 'সম্পূর্ণ পেমেন্ট পরিশোধের পর চুক্তিকৃত ডিজাইন ফাইল, কাস্টম সোর্স কোড এবং চূড়ান্ত ডেলিভারেবলগুলোর মালিকানা ক্লায়েন্টের কাছে হস্তান্তর করা হয়। পূর্ব-বিদ্যমান থার্ড-পার্টি লাইব্রেরি বা ফন্টের ক্ষেত্রে তাদের নিজস্ব লাইসেন্স প্রযোজ্য থাকবে।',
        },
        {
          title: '৫. গোপনীয়তা',
          body: 'উভয় পক্ষই প্রজেক্ট চলাকালীন প্রাপ্ত সংবেদনশীল ব্যবসায়িক তথ্য, অ্যাক্সেস ক্রেডেনশিয়াল ও কৌশলগত ডেটা গোপন রাখতে সম্মত।',
        },
        {
          title: '৬. পোস্ট-লঞ্চ সাপোর্ট ও ওয়ারেন্টি',
          body: 'প্রজেক্ট ডেলিভারির পর নির্ধারিত ওয়ারেন্টি মেয়াদের মধ্যে চুক্তিকৃত স্কোপের যেকোনো বাগ বা টেকনিক্যাল সমস্যা আমরা কোনো অতিরিক্ত চার্জ ছাড়াই সমাধান করি।',
        },
        {
          title: '৭. বাতিল ও রিফান্ড নীতি',
          body: 'প্রজেক্ট শুরু হওয়ার পর ক্লায়েন্টের অনুরোধে কাজ বাতিল করা হলে, যে পরিমাণ কাজ ইতোমধ্যে সম্পন্ন হয়েছে তার অনুপাতে চার্জ প্রযোজ্য হবে এবং অগ্রিম পেমেন্টের অব্যবহৃত অংশ আলোচনা সাপেক্ষে বিবেচনা করা হবে।',
        },
        {
          title: '৮. প্রযোজ্য আইন',
          body: 'এই শর্তাবলী বাংলাদেশের প্রচলিত আইন অনুযায়ী পরিচালিত ও ব্যাখ্যা করা হবে। যেকোনো বিরোধ প্রথমে পারস্পরিক আলোচনার মাধ্যমে সমাধানের চেষ্টা করা হবে।',
        },
      ]
    : [
        {
          title: '1. Project Scope & Agreement',
          body: 'Every project begins with an agreed written scope detailing deliverables, timeline, and fixed or milestone-based pricing. Requests outside the agreed scope will be quoted separately prior to execution.',
        },
        {
          title: '2. Payment & Milestones',
          body: 'Unless otherwise agreed in writing, projects are structured with a 50% kick-off deposit and 50% upon completed review before final deployment or handover. Monthly retainers and marketing packages are billed at the start of each cycle.',
        },
        {
          title: '3. Revisions & Timelines',
          body: 'Each service package includes a defined number of revision cycles. Estimated delivery dates depend on timely feedback, approvals, and content provided by the client.',
        },
        {
          title: '4. Intellectual Property & Code Ownership',
          body: 'Upon full and final payment, ownership of custom source code, original design files, and final deliverables transfers to the client. Third-party frameworks, plugins, stock assets, and fonts remain governed by their respective licenses.',
        },
        {
          title: '5. Confidentiality',
          body: 'Both parties agree to keep all non-public business strategies, credentials, analytics, and project materials strictly confidential during and after the engagement.',
        },
        {
          title: '6. Post-Launch Support & Warranty',
          body: 'Delivered projects include a defined post-launch warranty period covering bug fixes within the agreed scope at no extra charge. Ongoing feature updates and maintenance can be covered under an SLA retainer.',
        },
        {
          title: '7. Cancellation & Refunds',
          body: 'If a client cancels a project after work has commenced, fees for completed milestones and committed hours remain payable. Any unworked portion of advance payments will be reviewed fairly on a case-by-case basis.',
        },
        {
          title: '8. Governing Law',
          body: 'These Terms & Conditions are governed by and construed in accordance with the laws of Bangladesh. Both parties agree to pursue good-faith resolution before escalating any dispute.',
        },
      ];

  return (
    <div className="min-h-screen bg-[#FDF7FA] dark:bg-[#12090D] text-[#1F0D15] dark:text-white font-sans overflow-x-clip transition-colors duration-300">
      <Navbar language={language} />

      <main className="relative py-12 sm:py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#9D224D]/12 blur-3xl" />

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
              <FiFileText className="w-3.5 h-3.5" />
              <span>{isBn ? 'শর্তাবলী' : 'Terms & Conditions'}</span>
            </div>

            <h1 className="mt-5 font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#1F0D15] dark:text-white">
              {isBn ? 'ব্যবহারের শর্তাবলী' : 'Terms & Conditions'}
            </h1>
            <p className="mt-3 text-xs sm:text-sm font-medium text-[#5F4B54] dark:text-[#CBBAC2]">
              {isBn ? 'সর্বশেষ আপডেট: ডিসেম্বর ২০২৬' : 'Last updated: December 2026'}
            </p>

            <p className="mt-6 text-sm sm:text-base leading-7 text-[#4A3841] dark:text-white/80">
              {isBn
                ? 'সাওদা ডিজিটালের ওয়েবসাইট ব্যবহার বা আমাদের যেকোনো সেবা গ্রহণের মাধ্যমে আপনি নিচের শর্তাবলীতে সম্মত হচ্ছেন।'
                : 'By accessing the Sawda Digital website or engaging us for digital services, you agree to be bound by the following Terms & Conditions.'}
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
                {isBn ? 'শর্তাবলী সম্পর্কে প্রশ্ন?' : 'Questions About These Terms?'}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/75">
                {isBn
                  ? 'আমাদের শর্তাবলী বা চুক্তি সম্পর্কিত যেকোনো প্রশ্নের জন্য যোগাযোগ করুন:'
                  : 'For clarifications regarding project agreements or these terms, contact us:'}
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
