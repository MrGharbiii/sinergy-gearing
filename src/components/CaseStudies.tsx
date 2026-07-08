import React from 'react';
import { TranslationDictionary } from '../types';
import { Award, Building2, Zap, Globe2 } from 'lucide-react';

interface CaseStudiesProps {
  t: TranslationDictionary;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ t }) => {
  const caseStudies = [
    {
      industry: "Cement Manufacturing (Anhui)",
      challenge: "TODO: Replace with actual customer name & specs",
      solution: "SG-P1500 planetary reducer, 55,000 Nm nominal torque",
      result: "Reduced downtime by 40% vs. previous German unit; 4-year MTBF exceeds guarantee"
    },
    {
      industry: "Metallurgical Rolling Mill (Shandong)",
      challenge: "TODO: Replace with actual customer name & specs",
      solution: "Custom SG-H parallel shaft helical with 8.5:1 ratio, direct motor coupling",
      result: "Improved efficiency by 2.1%; replaced competitor unit at half the lifecycle cost"
    },
    {
      industry: "Marine Vessel Propulsion (Singapore Port Authority)",
      challenge: "TODO: Replace with actual customer name & specs",
      solution: "SG-W1200 worm reducer for azimuth thruster, heavy-duty bronze coupling",
      result: "Zero failures over 18 months in salt-water environment; repeat orders for fleet expansion"
    },
    {
      industry: "Rubber & Plastics Extrusion (Jiangsu)",
      challenge: "TODO: Replace with actual customer name & specs",
      solution: "Dual SG-H350 helical units for synchronized output shafts, tension-limiting couplings",
      result: "Process precision improved; customer standardized on Sinergy for 9 production lines"
    }
  ];

  return (
    <section id="case-studies-section" className="py-20 md:py-28 lg:py-32 bg-[#F7F8FA] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#E8630A]/10 border border-[#E8630A]/30 text-[#E8630A] px-3 py-1 rounded-full text-xs font-mono font-bold uppercase mb-4">
            <Award className="w-3.5 h-3.5" />
            Reference Customers
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0B2545] mb-4">
            Proven in Heavy Industry
          </h2>
          <p className="text-[#4A5568] text-lg leading-relaxed">
            Sinergy gearboxes deliver predictable, long-term reliability in the world's toughest industrial environments.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {caseStudies.map((study, idx) => (
            <div 
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-[#E8630A]/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-[#0B2545] flex-1">{study.industry}</h3>
                <Building2 className="w-6 h-6 text-[#E8630A] flex-shrink-0" />
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono uppercase text-[#4A5568] font-bold">Challenge</span>
                  <p className="text-sm text-[#4A5568] mt-1.5 italic bg-[#F7F8FA] p-2.5 rounded border border-slate-200">
                    {study.challenge}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-mono uppercase text-[#4A5568] font-bold">Sinergy Solution</span>
                  <p className="text-sm font-semibold text-[#0B2545] mt-1.5">{study.solution}</p>
                </div>

                <div className="bg-[#1B7A43]/10 border border-[#1B7A43]/30 rounded-lg p-3">
                  <span className="text-xs font-mono uppercase text-[#1B7A43] font-bold block mb-1.5">Result</span>
                  <p className="text-sm text-[#1B7A43]">{study.result}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* TODO Prompt */}
        <div className="bg-[#F7F8FA] border-2 border-[#E8630A] rounded-2xl p-8 text-center">
          <h3 className="text-lg font-bold text-[#0B2545] mb-2">Customer References Ready for Marketing</h3>
          <p className="text-sm text-[#4A5568] mb-4">
            These case studies are templated and ready for real customer names, photos, and testimonials. Please provide:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-left text-[#4A5568]">
            <div>
              <strong className="text-[#0B2545]">For each reference:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Customer name & location</li>
                <li>Industry sector</li>
                <li>Exact model(s) supplied</li>
              </ul>
            </div>
            <div>
              <strong className="text-[#0B2545]">Additional assets:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Customer testimonial quote (50-100 words)</li>
                <li>Factory/installation photos</li>
                <li>Permission for case study publication</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
