import React from 'react';
import { useNavigate } from 'react-router-dom';

interface QuoteConsultationSectionProps {
  t?: any;
}

export const QuoteConsultationSection: React.FC<QuoteConsultationSectionProps> = ({ t }) => {
  const navigate = useNavigate();

  return (
    <section id="quote-section" className="py-16 bg-[#0B2545] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Discuss Your Project?
        </h2>
        <button
          onClick={() => navigate('/contact')}
          className="bg-[#E8630A] hover:bg-[#d45709] text-white font-bold px-8 py-4 rounded-lg text-base shadow-lg transition-all transform hover:-translate-y-0.5"
        >
          Request a Quote
        </button>
      </div>
    </section>
  );
};
