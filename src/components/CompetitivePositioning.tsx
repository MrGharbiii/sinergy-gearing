import React from 'react';
import { TranslationDictionary } from '../types';
import { TrendingUp, Zap, Trophy, Gauge } from 'lucide-react';

interface CompetitivePositioningProps {
  t: TranslationDictionary;
}

export const CompetitivePositioning: React.FC<CompetitivePositioningProps> = ({ t }) => {
  const competitors = [
    {
      name: "Flender (Germany)",
      advantage: "Established 1899, global supply chain",
      sinergyWin: "Faster custom lead times, local Nanjing engineering, lower capital investment for offshore customers"
    },
    {
      name: "RENK (Germany)",
      advantage: "High-volume marine drive specialist",
      sinergyWin: "Competitive on hardened-tooth torque, full NDT testing, responsive technical support"
    },
    {
      name: "Voith (Germany)",
      advantage: "Power transmission conglomerate",
      sinergyWin: "Direct R&D access, custom geometry, non-standard applications welcome"
    },
    {
      name: "MAAG (Switzerland)",
      advantage: "Precision gearbox technology leader",
      sinergyWin: "¥44.2M registered capital backing equals 18+ CNC stations, Klingelnberg bevel capability parity"
    },
    {
      name: "Reintjes (Germany)",
      advantage: "Marine reverse-gear specialist",
      sinergyWin: "Cold-start reliability in tropical climates (cement + rubber plants), hardened tooth profile options"
    }
  ];

  const factLabels = [
    { icon: <Gauge className="w-5 h-5" />, label: "TODO: Founding Year", value: "FILL IN: Year of establishment?" },
    { icon: <Zap className="w-5 h-5" />, label: "TODO: Employee Count", value: "FILL IN: Total workforce size?" },
    { icon: <Trophy className="w-5 h-5" />, label: "TODO: Export Markets", value: "FILL IN: Active export countries?" },
    { icon: <TrendingUp className="w-5 h-5" />, label: "TODO: Annual Production", value: "FILL IN: Gearboxes/year capacity?" }
  ];

  return (
    <section id="competitive-section" className="py-20 md:py-28 lg:py-32 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B2545] mb-4">
            Why Sinergy Gearing vs. European Premium Brands
          </h2>
          <p className="text-[#4A5568] text-lg leading-relaxed">
            International B2B buyers comparing across Flender, RENK, Voith, MAAG, and Reintjes often overlook the Chinese alternative advantage: speed, customization, and responsiveness.
          </p>
        </div>

        {/* Competitive Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-16">
          {competitors.map((comp, idx) => (
            <div 
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:border-[#E8630A]/50 transition-all"
            >
              <h4 className="text-sm font-bold text-[#0B2545] mb-3">{comp.name}</h4>
              <div className="space-y-3 text-xs text-[#4A5568]">
                <div>
                  <span className="font-semibold text-[#0B2545]">Their Strength:</span>
                  <p className="mt-1">{comp.advantage}</p>
                </div>
                <div className="bg-[#F7F8FA] p-2.5 rounded-lg border border-[#E8630A]/20">
                  <span className="font-semibold text-[#E8630A]">Sinergy Edge:</span>
                  <p className="mt-1 text-[#0B2545]">{comp.sinergyWin}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Missing Facts Section */}
        <div className="bg-[#F7F8FA] border-2 border-[#0B2545]/20 rounded-2xl p-8 mb-12">
          <h3 className="text-lg font-bold text-[#0B2545] mb-4 flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            Company Facts Needing Completion
          </h3>
          <p className="text-sm text-[#4A5568] mb-6">
            To strengthen our competitive positioning for international B2B buyers, please provide:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {factLabels.map((fact, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200">
                <div className="flex items-center gap-2 text-[#0B2545] font-semibold text-sm mb-2">
                  {React.cloneElement(fact.icon as React.ReactElement, { className: 'w-5 h-5 text-[#E8630A]' })}
                  {fact.label}
                </div>
                <p className="text-xs text-[#4A5568] italic">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#0B2545] text-white rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Sinergy's Core Advantages</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">✓</span>
                <span><strong>Fast Customization:</strong> 4-hour engineering turnaround for non-standard requirements</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">✓</span>
                <span><strong>Direct R&D Access:</strong> No distribution layers; talk directly to design engineers</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">✓</span>
                <span><strong>Equipment Parity:</strong> Klingelnberg C100U, Rapid 2000/2500, ZPI25 grinding—matching Flender's shop floor</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">✓</span>
                <span><strong>Cold-Climate Reliability:</strong> Proven hardened-tooth profiles for extreme cement & rubber plant conditions</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">✓</span>
                <span><strong>Cost-Competitive:</strong> Chinese manufacturing efficiency + premium German-spec equipment = 20-30% price advantage</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#F7F8FA] rounded-2xl p-8 border border-[#E8630A]/20">
            <h3 className="text-2xl font-bold text-[#0B2545] mb-4">Why International Buyers Choose Sinergy</h3>
            <ul className="space-y-3 text-sm text-[#4A5568]">
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">★</span>
                <span><strong className="text-[#0B2545]">No Long Waits:</strong> European lead times for equivalent torque units: 16-24 weeks. Sinergy: 8-12 weeks custom.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">★</span>
                <span><strong className="text-[#0B2545]">Responsive Support:</strong> Nanjing engineering team responds same business day; no regional distributors.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">★</span>
                <span><strong className="text-[#0B2545]">Uncompromising Standards:</strong> AGMA Class 12, DIN 3990, DNV-GL, ABS, Lloyd's Register certifications apply.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">★</span>
                <span><strong className="text-[#0B2545]">Localized Production:</strong> Strategic sourcing from Nanjing Lishui District suppliers ensures 24/7 material availability.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#E8630A] font-bold">★</span>
                <span><strong className="text-[#0B2545]">Portfolio Proven:</strong> Currently supplying cement mills (Anhui, Hunan), metallurgical plants (Shandong), and marine operators.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
};
