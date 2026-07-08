import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Factory, Wrench, Settings } from 'lucide-react';

interface ServiceProcessProps {
  t?: any;
}

export const ServiceProcess: React.FC<ServiceProcessProps> = ({ t }) => {
  const navigate = useNavigate();

  const steps = [
    {
      icon: MessageSquare,
      title: 'Consultation & Engineering Support',
      description: 'Technical consultation and custom engineering solutions for your specific application requirements.',
    },
    {
      icon: Factory,
      title: 'Manufacturing & Quality Control',
      description: 'Precision manufacturing with rigorous quality control and AGMA 12/DIN 5 standards compliance.',
    },
    {
      icon: Wrench,
      title: 'Installation & Commissioning',
      description: 'On-site installation support and commissioning services to ensure optimal performance.',
    },
    {
      icon: Settings,
      title: 'Maintenance, Spare Parts & Retrofit',
      description: 'Comprehensive after-sales support including maintenance, spare parts supply, and retrofit services.',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-4 text-center">
          Why Sinergy
        </h2>
        <p className="text-lg text-[#4A5568] mb-12 text-center max-w-3xl mx-auto">
          We don't just manufacture gearboxes — we support their full lifecycle
        </p>

        {/* 4-Step Horizontal Process Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative text-center group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#E8630A] text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="bg-[#F7F8FA] rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#E8630A] transition-colors">
                  <Icon className="w-10 h-10 text-[#E8630A] group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#0B2545] mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {step.description}
                </p>

                {/* Connector Line (not on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 right-0 transform translate-x-1/2 w-8 h-0.5 bg-[#E8630A]"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/service')}
            className="bg-[#E8630A] hover:bg-[#d45709] text-white font-bold px-8 py-4 rounded-lg text-base shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Learn About Our Service
          </button>
        </div>
      </div>
    </section>
  );
};
