import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SelectedWork from "@/components/SelectedWork";
import FlagshipSolutions from "@/components/FlagshipSolutions";
import WhyChooseUs from "@/components/WhyChooseUs";
import AgencyWorkflow from "@/components/AgencyWorkflow";
import TechStack from "@/components/TechStack";
import Leadership from "@/components/Leadership";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { getServerLanguage } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: {
    absolute: "Sawda Digital | Digital Marketing, Web, App & SEO Agency in Bangladesh",
  },
  description:
    "Sawda Digital is a leading digital marketing agency in Bangladesh integrating high-performance web development, mobile apps, UI/UX design, and data-backed SEO to drive sustainable business revenue.",
  alternates: {
    canonical: "https://sawdadigital.com",
    languages: {
      "en": "https://sawdadigital.com",
      "bn": "https://sawdadigital.com",
      "x-default": "https://sawdadigital.com",
    },
  },
  openGraph: {
    title: "Sawda Digital | Digital Marketing, Web, App & SEO Agency in Bangladesh",
    description:
      "Full-service digital marketing and tech agency in Bangladesh. Custom web development, mobile apps, UI/UX design, and Page 1 Google SEO to accelerate growth.",
    url: "https://sawdadigital.com",
    type: "website",
  },
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does Sawda Digital combine Digital Marketing, Web, App, SEO, and UI/UX for business growth?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sawda Digital operates an integrated growth model: our UI/UX team designs conversion-first user experiences, our engineering team builds lightning-fast Next.js websites and mobile apps, our SEO specialists secure Page 1 Google rankings, and our digital marketing leads run targeted Meta & Google Ads to convert visitors into loyal clients.",
      },
    },
    {
      "@type": "Question",
      name: "Does Sawda Digital offer digital marketing, web design, and SEO services in Rangpur as well as Dhaka?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Sawda Digital actively serves clients across both Dhaka and Rangpur, as well as businesses throughout Bangladesh. Whether you are a local enterprise in Rangpur or Dhaka looking for website development, Facebook boosting, Google Ads, or SEO, our expert team provides dedicated on-demand support and customized packages.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies do you use for Web & App Development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We use high-performance modern stacks including Next.js, React, Node.js, React Native, TypeScript, TailwindCSS, and secure cloud infrastructures (AWS / Vercel) to build scalable, lightning-fast digital products.",
      },
    },
    {
      "@type": "Question",
      name: "Can you build custom E-commerce stores with automated payment gateways?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! We engineer conversion-optimized e-commerce platforms with automated inventory, real-time analytics, and secure local & global payment gateways (bKash, Nagad, Stripe, SSLCommerz, PayPal).",
      },
    },
    {
      "@type": "Question",
      name: "What is included in your Media Production & Branding services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our media and branding suite covers end-to-end production: commercial promotional videos, brand films, 2D/3D animation, social media video ads, logo design, and complete visual identity guidelines.",
      },
    },
    {
      "@type": "Question",
      name: "How do your SEO & Google Marketing services rank businesses?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We execute comprehensive technical SEO audits, high-intent keyword ranking strategies, quality backlink building, and data-backed Google Ads campaigns to dominate top search results and deliver high-converting customer leads.",
      },
    },
    {
      "@type": "Question",
      name: "What is your typical project timeline and post-launch support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard web and branding projects typically take 2-4 weeks, while complex web applications take 4-8 weeks. Every project includes free post-launch warranty support, training, and ongoing maintenance.",
      },
    },
  ],
};

export default async function Home() {
  const language = await getServerLanguage();

  return (
    <>
      <JsonLd data={homeFaqSchema} />
      <div className="relative min-h-screen bg-[#FDF7FA] dark:bg-[#12090D] text-[#1F0D15] dark:text-white font-sans overflow-x-clip transition-colors duration-300">
        <Navbar language={language} isHome />
        <main>
          <Hero language={language} />
          <Services language={language} />
          <SelectedWork language={language} />
          <FlagshipSolutions language={language} />
          <WhyChooseUs language={language} />
          <AgencyWorkflow language={language} />
          <TechStack language={language} />
          <Leadership language={language} />
          <FAQ language={language} />
          <CTA language={language} />
        </main>
        <Footer language={language} />
      </div>
    </>
  );
}
