import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/app-development/Hero";
import Capabilities from "@/components/app-development/Capabilities";
import Process from "@/components/app-development/Process";
import SelectedWork from "@/components/SelectedWork";
import Pricing from "@/components/app-development/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/layout/Footer";
import { getServerLanguage } from "@/lib/i18n-server";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Mobile App Development Company in Bangladesh | iOS & Android Apps",
  description:
    "Top mobile app development company in Bangladesh. Custom iOS & Android mobile apps engineered with React Native and Flutter, featuring intuitive UI/UX and scalable cloud architectures by Sawda Digital.",
  alternates: {
    canonical: "https://sawdadigital.com/services/app-development",
  },
  openGraph: {
    title: "Mobile App Development Company in Bangladesh | Sawda Digital",
    description:
      "Crafting world-class iOS and Android applications with React Native, Flutter, and conversion-focused UI/UX.",
    url: "https://sawdadigital.com/services/app-development",
    type: "website",
  },
  twitter: {
    title: "Mobile App Development Company | Sawda Digital",
    description:
      "Cross-platform iOS and Android apps engineered for speed, responsiveness, and scale.",
  },
};

const appDevSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Mobile App Development",
      provider: {
        "@type": "Organization",
        name: "Sawda Digital",
        url: "https://sawdadigital.com",
      },
      serviceType: "Mobile Application Development",
      description:
        "Full-cycle iOS and Android app engineering from Figma mobile UX to App Store and Google Play deployment.",
      areaServed: "Worldwide",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://sawdadigital.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://sawdadigital.com/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "App Development",
          item: "https://sawdadigital.com/services/app-development",
        },
      ],
    },
  ],
};

export default async function AppDevelopmentPage() {
  const language = await getServerLanguage();

  return (
    <>
      <JsonLd data={appDevSchema} />
      <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#111111] font-sans overflow-x-hidden text-[#262626] dark:text-white transition-colors duration-300">
        <Navbar language={language} />
        <main>
          <Hero language={language} />
          <Capabilities language={language} />
          <Process language={language} />
          <SelectedWork language={language} />
          <Pricing language={language} />
          <FAQ language={language} />
        </main>
        <Footer language={language} />
      </div>
    </>
  );
}
