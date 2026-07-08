import React from 'react';
import { TranslationDictionary } from '../types';
import { HERO_BANNER_IMAGE } from '../data/gearboxes';

interface HeavyIndustrialDivisionsProps {
  t: TranslationDictionary;
}

interface Industry {
  name: string;
  description: string;
  image: string;
}

export const HeavyIndustrialDivisions: React.FC<HeavyIndustrialDivisionsProps> = ({ t }) => {
  const industries: Industry[] = [
    {
      name: 'Cement Plants',
      description: 'Our gearboxes power rotary kilns and vertical mills with dustproof seals and dual cooling systems for continuous operation in abrasive environments.',
      image: HERO_BANNER_IMAGE,
    },
    {
      name: 'Steel Mills',
      description: 'Heavy-duty gearboxes designed for hot rolling mills and continuous casters, withstanding high-frequency impact loads and extreme temperatures.',
      image: HERO_BANNER_IMAGE,
    },
    {
      name: 'Rubber & Plastics',
      description: 'Specialized twin-screw extruder gearboxes with tandem thrust bearings to handle extreme axial forces in polymer processing.',
      image: HERO_BANNER_IMAGE,
    },
    {
      name: 'Marine & Offshore',
      description: 'Corrosion-resistant gearboxes for marine thrusters and deck machinery, certified by DNV-GL and ABS for maritime applications.',
      image: HERO_BANNER_IMAGE,
    },
    {
      name: 'Mining',
      description: 'Robust gearboxes for crushers, conveyors, and grinding mills, engineered to handle shock loads and harsh operating conditions.',
      image: HERO_BANNER_IMAGE,
    },
    {
      name: 'Power Generation',
      description: 'Precision gearboxes for turbine drives and cooling tower fans, ensuring reliable power transmission in critical infrastructure.',
      image: HERO_BANNER_IMAGE,
    },
  ];

  return (
    <section className="py-16 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-12 text-center">
          Industries We Serve
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-shadow group"
            >
              {/* Industry Photo */}
              <div className="h-48 overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Industry Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0B2545] mb-3">
                  {industry.name}
                </h3>
                <p className="text-[#4A5568] text-sm leading-relaxed">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
