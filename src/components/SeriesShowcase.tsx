import React from 'react';
import { GearboxSeries, TranslationDictionary } from '../types';
import { GEARBOX_CATALOG } from '../data/gearboxes';
import { Layers, ArrowRight, Cog, Check } from 'lucide-react';

interface SeriesShowcaseProps {
  t: TranslationDictionary;
}

export const SeriesShowcase: React.FC<SeriesShowcaseProps> = ({ t }) => {
  const seriesKeys: GearboxSeries[] = ['planetary', 'helical', 'bevel', 'worm', 'crane'];

  const scrollToLookup = (series: string) => {
    const el = document.getElementById('lookup-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="series-section" className="py-20 md:py-28 bg-white text-[#0B2545] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8630A]/10 border border-[#E8630A]/30 text-[#E8630A] px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase mb-4">
            <Layers className="w-3.5 h-3.5 text-[#E8630A]" />
            <span>INDUSTRIAL TRANSMISSION ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2545]">
            {t.showcase.title}
          </h2>
          <p className="text-[#4A5568] mt-4 text-base sm:text-lg leading-relaxed">
            {t.showcase.subtitle}
          </p>
        </div>

        {/* Series Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {seriesKeys.map((key) => {
            const representative = GEARBOX_CATALOG.find(g => g.series === key) || GEARBOX_CATALOG[0];
            return (
              <div
                key={key}
                className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-lg hover:border-[#E8630A] transition-all duration-300 flex flex-col group transform hover:-translate-y-1"
              >
                {/* Image Header */}
                <div className="relative h-56 overflow-hidden bg-[#F7F8FA]">
                  <img
                    src={representative.imageUrl}
                    alt={t.showcase.seriesNames[key]}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-[#0B2545]/40 to-transparent"></div>
                  <span className="absolute top-4 right-4 bg-[#0B2545] text-[#E8630A] border border-[#E8630A]/30 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase backdrop-blur-sm shadow">
                    {key}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#0B2545] group-hover:text-[#E8630A] transition-colors">
                      {t.showcase.seriesNames[key]}
                    </h3>
                    <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                      {t.showcase.seriesDesc[key]}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <span className="text-xs font-mono text-[#4A5568] uppercase tracking-wider font-semibold block">
                      Mechanical Standards:
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-[#0B2545]">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#E8630A] flex-shrink-0" />
                        <span>AGMA Class 12</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#E8630A] flex-shrink-0" />
                        <span>IP68 Sealed</span>
                      </div>
                      <div className="flex items-center gap-1.5 col-span-2">
                        <Check className="w-3.5 h-3.5 text-[#E8630A] flex-shrink-0" />
                        <span>Max T: {representative.maxTorqueNm.toLocaleString()} Nm</span>
                      </div>
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    onClick={() => scrollToLookup(key)}
                    className="w-full bg-[#F7F8FA] hover:bg-[#E8630A] text-[#0B2545] hover:text-white font-bold py-3 px-4 rounded-xl text-xs uppercase font-mono tracking-wider transition-all flex items-center justify-center gap-2 mt-auto cursor-pointer border-2 border-[#E8630A]/50 hover:border-[#E8630A] shadow"
                  >
                    <Cog className="w-4 h-4" />
                    <span>Filter {key} Specs</span>
                    <ArrowRight className="w-4 h-4 ml-auto" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
