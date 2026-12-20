import React from 'react';
import ServicePackages from '@/components/expertise/ServicePackages';
import type { Language } from '@/lib/i18n';

export default function Pricing({ language }: { language: Language }) {
  return (
    <div id="pricing">
      <ServicePackages language={language} initialCategory="branding-graphics" hideCategories={true} />
    </div>
  );
}
