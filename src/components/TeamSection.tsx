import React from 'react';
import { Mail, Phone, Linkedin } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/gearboxes';

interface TeamSectionProps {
  t?: any;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ t }) => {
  return (
    <section className="py-16 bg-[#F7F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-12 text-center">
          Meet Your Sinergy Contact
        </h2>

        {/* Split Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg overflow-hidden shadow-lg border border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Half - Photo */}
            <div className="h-64 md:h-auto">
              <img
                src={HERO_BANNER_IMAGE}
                alt="Your Sinergy Contact"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Half - Info */}
            <div className="p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-[#0B2545] mb-1">
                TODO: Insert Name
              </h3>
              <p className="text-[#E8630A] font-semibold mb-4">
                TODO: Insert Title
              </p>
              
              <p className="text-[#4A5568] text-sm leading-relaxed mb-6">
                TODO: Insert 2-3 sentence bio about experience, languages spoken, and what they help with.
              </p>

              {/* Contact Icons */}
              <div className="flex gap-4 mb-6">
                <a
                  href="mailto:TODO@example.com"
                  className="flex items-center gap-2 text-[#0B2545] hover:text-[#E8630A] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">Email</span>
                </a>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-2 text-[#0B2545] hover:text-[#E8630A] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">Phone/WhatsApp</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#0B2545] hover:text-[#E8630A] transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn</span>
                </a>
              </div>

              {/* Location/Availability Note */}
              <p className="text-xs text-[#4A5568] italic">
                Based in Nanjing, available for calls across European time zones
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
