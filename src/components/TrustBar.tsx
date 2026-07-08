import React from 'react';
import { Factory, Globe, Award, Building2 } from 'lucide-react';

interface TrustBarProps {
  t?: any;
}

export const TrustBar: React.FC<TrustBarProps> = ({ t }) => {
  const stats = [
    {
      icon: Factory,
      value: '20+',
      label: 'Years of Manufacturing Excellence',
    },
    {
      icon: Award,
      value: 'ISO 9001',
      label: 'Quality Certified',
    },
    {
      icon: Globe,
      value: '50+',
      label: 'Countries Exported',
    },
    {
      icon: Building2,
      value: '15,000',
      label: 'm² Manufacturing Facility',
    },
  ];

  return (
    <section className="bg-[#0B2545] py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <Icon className="w-8 h-8 text-[#E8630A] mb-3" />
                <div className="text-3xl font-bold text-white mb-1 font-mono">
                  {stat.value}
                </div>
                <div className="text-sm text-white/80 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
