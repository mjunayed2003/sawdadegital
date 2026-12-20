import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServicePackages from '@/components/expertise/ServicePackages';
import {
  AgencyTeamSection,
  AgencyServicesGrid,
  AgencyFeaturesBanner,
} from '@/components/agency/AgencySections';
import { getServerLanguage } from '@/lib/i18n-server';

export default async function ExpertisePage() {
  const language = await getServerLanguage();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#111111] font-sans overflow-x-hidden text-[#0f172a] dark:text-white transition-colors duration-300">
      <Navbar language={language} />
      <main className="relative pb-32">
        <div className="absolute inset-0 top-0 h-[60vh] z-0 opacity-40 pointer-events-none bg-grid-dots-light" />
        <AgencyTeamSection language={language} />
        <AgencyServicesGrid language={language} />
        <ServicePackages language={language} />
        <AgencyFeaturesBanner language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}
