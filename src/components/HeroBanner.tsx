import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { HERO_BANNER_IMAGE } from '../data/gearboxes';
import { ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  t: TranslationDictionary;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ t }) => {
  const navigate = useNavigate();

  return (
    <section className="relative h-[75vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BANNER_IMAGE}
          alt="Sinergy Gearing Factory"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Dark Navy Overlay - 40% opacity */}
        <div className="absolute inset-0 bg-[#0B2545]/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Precision Gearboxes Engineered for the World's Heaviest Industries
        </h1>
        
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
          Heavy-duty industrial gearboxes for cement, metallurgy, rubber & plastics, and marine applications worldwide
        </p>

        {/* Dual CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/products')}
            className="bg-[#E8630A] hover:bg-[#d45709] text-white font-bold px-8 py-4 rounded-lg text-base shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            Explore Products
          </button>

          <button
            onClick={() => navigate('/contact')}
            className="bg-transparent hover:bg-white/10 text-white font-bold px-8 py-4 rounded-lg text-base border-2 border-white transition-all"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};
