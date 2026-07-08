/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TranslationDictionary } from '../types';
import { SEOHead } from '../components/SEOHead';
import { HeroBanner } from '../components/HeroBanner';
import { TrustBar } from '../components/TrustBar';
import { ProductCategories } from '../components/ProductCategories';
import { HeavyIndustrialDivisions } from '../components/HeavyIndustrialDivisions';
import { ServiceProcess } from '../components/ServiceProcess';
import { TeamSection } from '../components/TeamSection';
import { GlobalClientsMap } from '../components/GlobalClientsMap';
import { QuoteConsultationSection } from '../components/QuoteConsultationSection';

interface HomePageProps {
  t: TranslationDictionary;
}

export default function HomePage({ t }: HomePageProps) {
  return (
    <>
      <SEOHead
        title="Sinergy Gearing - Heavy-Duty Industrial Gearboxes | Chinese Manufacturer"
        description="Nanjing Sinergy Gearing Technology: Manufacturer of hardened-tooth industrial gearboxes for cement, metallurgy, marine, rubber industries. AGMA 12 certified, DIN 3990 compliant."
        keywords="industrial gearbox, Chinese gearbox manufacturer, hardened tooth reducer, cement mill gearbox, metallurgy gearbox, marine gearbox, AGMA 12, DIN 3990"
      />

      {/* 1. Hero Section */}
      <HeroBanner t={t} />

      {/* 2. Trust Bar - Certifications/Logos */}
      <TrustBar t={t} />

      {/* 3. Product Categories */}
      <ProductCategories t={t} />

      {/* 4. Applications / Industries */}
      <HeavyIndustrialDivisions t={t} />

      {/* 5. Why Sinergy - Service Process */}
      <ServiceProcess t={t} />

      {/* 6. Meet the Team */}
      <TeamSection t={t} />

      {/* 7. Locations with Map */}
      <GlobalClientsMap t={t} />

      {/* 8. CTA Banner */}
      <QuoteConsultationSection t={t} />
    </>
  );
}
