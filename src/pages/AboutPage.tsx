/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TranslationDictionary } from '../types';
import { Award, Users, Factory, Globe } from 'lucide-react';

interface AboutPageProps {
  t: TranslationDictionary;
}

export default function AboutPage({ t }: AboutPageProps) {
  const stats = [
    { icon: Factory, label: 'Years in Business', value: '{/* TODO: confirm with client - founding year */}' },
    { icon: Users, label: 'Employees', value: '{/* TODO: confirm with client - employee count */}' },
    { icon: Globe, label: 'Export Countries', value: '{/* TODO: confirm with client - export reach */}' },
    { icon: Award, label: 'Certifications', value: '{/* TODO: confirm with client - check Honors page for actual cert names */}' },
  ];

  const certifications = [
    {/* TODO: confirm with client - actual certification names from Honors page (currently image-based, not indexed) */},
    { name: '{/* TODO: confirm cert name */}', desc: '{/* TODO: cert description */}' },
    { name: '{/* TODO: confirm cert name */}', desc: '{/* TODO: cert description */}' },
    { name: '{/* TODO: confirm cert name */}', desc: '{/* TODO: cert description */}' },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            About Sinergy Gearing
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl">
            Nanjing-based manufacturer of heavy-duty industrial gearboxes serving
            global industries with precision, reliability, and responsive engineering
            support
          </p>
        </div>

        {/* Company Story */}
        <div className="bg-[#F7F8FA] rounded-lg p-12 mb-16">
          <h2 className="text-3xl font-bold text-[#0B2545] mb-6">
            Our Story
          </h2>
          <p className="text-[#4A5568] leading-relaxed mb-4">
            Sinergy Gearing Technology Company is a premier manufacturer of industrial gearboxes. Ever since Sinergy's inception in Nanjing, it has strived to reach new frontiers of technical excellence.
          </p>
          <p className="text-[#4A5568] leading-relaxed mb-4">
            Sinergy designs and produces a wide range of worm, parallel shaft and right angle shaft helical and spiral bevel helical gears with horizontal and vertical output shafts in various sizes, from single to quadruple stage reduction.
          </p>
          <p className="text-[#4A5568] leading-relaxed mb-4">
            These products can be applied in steel industry, cement industry, marine industry, locomotive industry, wind turbine industry etc. We have established the reputation of excellence in customer's mind.
          </p>
          <p className="text-[#4A5568] leading-relaxed font-semibold mt-6">
            Through continuous innovation and development, strive to provide customers with diversified one-stop service solutions.
          </p>
          <p className="text-sm text-slate-500 mt-4 italic">
            {/* TODO: confirm with client - actual founding year (not stated on old site, credibility gap vs competitors) */}
          </p>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="bg-white border-2 border-slate-200 rounded-lg p-6 text-center hover:border-[#E8630A] transition-colors"
              >
                <Icon className="w-8 h-8 text-[#E8630A] mx-auto mb-4" />
                <div className="text-3xl font-bold text-[#0B2545] mb-2">
                  {stat.value}
                </div>
                <div className="text-[#4A5568]">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div>
          <h2 className="text-3xl font-bold text-[#0B2545] mb-8">
            Certifications & Compliance
          </h2>
          <div className="bg-[#F7F8FA] rounded-lg p-8 border-l-4 border-[#1B7A43]">
            <p className="text-[#4A5568] leading-relaxed">
              {/* TODO: confirm with client - actual certification names from Honors page (currently image-based, not indexed by search engines). Check the old site's "Honors and qualifications" page directly in browser or ask IT/manager for certificate files. */}
            </p>
            <p className="text-sm text-slate-500 mt-4 italic">
              Note: The old site has a "Honors and qualifications" page, but certificate names are not available in indexed content (likely image-based scanned certificates).
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-[#0B2545] text-white rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to Learn More?</h2>
          <button className="btn-primary">Contact Our Team</button>
        </div>
      </div>
    </section>
  );
}
