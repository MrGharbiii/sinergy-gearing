/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { Building2, Waves, Cog, Factory } from 'lucide-react';

interface ApplicationsPageProps {
  t: TranslationDictionary;
}

export default function ApplicationsPage({ t }: ApplicationsPageProps) {
  const { industry } = useParams<{ industry?: string }>();

  const industries = [
    {
      id: 'cement',
      name: 'Cement Industry',
      icon: Building2,
      description: 'High-torque gearboxes for cement mill kilns and ball mills',
      applications: [
        'Kiln drives',
        'Ball mill reducers',
        'Cooler drives',
        'Raw mill systems',
      ],
      specs: 'AGMA 12 Rating, 50-500kW, Custom ratios up to 1:50',
    },
    {
      id: 'metallurgy',
      name: 'Metallurgical Plants',
      icon: Cog,
      description: 'Robust solutions for steel mills, rolling mills, and metal processing',
      applications: [
        'Rolling mill drives',
        'Sinter cooler systems',
        'Ore crusher drives',
        'Conveyor systems',
      ],
      specs: 'Heavy-duty rated, 100-1000kW, High-frequency rated',
    },
    {
      id: 'marine',
      name: 'Marine & Offshore',
      icon: Waves,
      description: 'Marine-certified gearboxes with DNV-GL and ABS approval',
      applications: [
        'Propulsion systems',
        'Winch drives',
        'Pumping systems',
        'Deck machinery',
      ],
      specs: 'DNV-GL certified, Marine-rated corrosion protection, redundancy options',
    },
    {
      id: 'rubber',
      name: 'Rubber & Plastics',
      icon: Factory,
      description: 'Precision gearboxes for extrusion and processing equipment',
      applications: [
        'Extruder drives',
        'Conveyor systems',
        'Mixer drives',
        'Press systems',
      ],
      specs: 'Precision-engineered, Variable speed rated, Low-noise options',
    },
  ];

  const selectedIndustry = industry
    ? industries.find((i) => i.id === industry)
    : null;

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        {/* Hero */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Industry Applications
          </h1>
          <p className="text-lg text-[#4A5568] max-w-3xl mx-auto">
            Specialized gearbox solutions tailored for your industry's unique demands
          </p>
        </div>

        {selectedIndustry ? (
          // Industry Detail View
          <div className="bg-white rounded-lg border-2 border-[#E8630A] p-8 md:p-12">
            <button
              onClick={() => window.history.back()}
              className="text-[#E8630A] hover:text-[#0B2545] font-semibold mb-6 flex items-center gap-2"
            >
              ← Back to Industries
            </button>
            <div className="flex items-start gap-6 mb-8">
              {React.createElement(selectedIndustry.icon, {
                className: 'w-12 h-12 text-[#E8630A] flex-shrink-0',
              })}
              <div>
                <h2 className="text-3xl font-bold text-[#0B2545] mb-2">
                  {selectedIndustry.name}
                </h2>
                <p className="text-[#4A5568] text-lg">
                  {selectedIndustry.description}
                </p>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#0B2545] mb-4">
                Primary Applications
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {selectedIndustry.applications.map((app, i) => (
                  <div
                    key={i}
                    className="bg-[#F7F8FA] p-3 rounded text-[#0B2545] font-semibold text-sm text-center"
                  >
                    {app}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F7F8FA] p-6 rounded-lg mb-8">
              <h3 className="text-lg font-bold text-[#0B2545] mb-2">
                Technical Specifications
              </h3>
              <p className="text-[#4A5568]">{selectedIndustry.specs}</p>
            </div>

            <p className="text-[#4A5568] mb-6 leading-relaxed">
              TODO: Add case studies, customer references, installation photos, and
              performance data for {selectedIndustry.name}
            </p>

            <button className="btn-primary">
              Get Industry-Specific Quote
            </button>
          </div>
        ) : (
          // Industry Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industries.map((ind) => {
              const IconComponent = ind.icon;
              return (
                <div
                  key={ind.id}
                  className="bg-white border-2 border-slate-200 rounded-lg p-6 hover:border-[#E8630A] transition-all duration-300 cursor-pointer hover:shadow-lg"
                  onClick={() =>
                    window.history.pushState(null, '', `/applications/${ind.id}`)
                  }
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#E8630A]/10 rounded-lg">
                      <IconComponent className="w-6 h-6 text-[#E8630A]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B2545]">
                      {ind.name}
                    </h3>
                  </div>
                  <p className="text-[#4A5568] mb-4">{ind.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {ind.applications.slice(0, 2).map((app, i) => (
                      <span
                        key={i}
                        className="text-xs bg-[#F7F8FA] text-[#0B2545] px-2 py-1 rounded"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
