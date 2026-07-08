import React from 'react';
import { TranslationDictionary } from '../types';
import { ShieldAlert, Flame, Wrench, Droplets, ShieldCheck } from 'lucide-react';

interface EngineeringStandardsProps {
  t: TranslationDictionary;
}

export const EngineeringStandards: React.FC<EngineeringStandardsProps> = ({ t }) => {
  const icons = [Flame, Wrench, Droplets, ShieldAlert];

  return (
    <section id="engineering-section" className="py-20 bg-white text-[#0B2545] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 bg-[#0B2545]/10 border border-[#0B2545]/20 text-[#0B2545] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest block mb-4 mx-auto w-fit">
            <ShieldCheck className="w-4 h-4 text-[#E8630A]" />
            <span>AGMA CLASS 12 • DIN 3990 • ISO H6 SPECIFICATIONS</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B2545]">
            {t.engineering.title}
          </h2>
          <p className="text-[#4A5568] mt-4 text-base sm:text-lg leading-relaxed">
            {t.engineering.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.engineering.standards.map((std, idx) => {
            const IconComponent = icons[idx] || Wrench;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-md hover:border-[#E8630A] hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#E8630A]/10 border border-[#E8630A]/20 text-[#E8630A] flex items-center justify-center mb-5 group-hover:bg-[#E8630A] group-hover:text-white transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B2545] mb-2 group-hover:text-[#E8630A] transition-colors">{std.title}</h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed font-sans">
                    {std.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-center text-[10px] font-mono text-[#4A5568] font-bold">
                  <span>EQUIPMENT 0{idx + 1}</span>
                  <span className="text-[#E8630A] font-bold">100% FEA VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
