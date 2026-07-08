import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TranslationDictionary } from '../types';
import { BrandLogo } from './BrandLogo';
import { Shield, Globe2, Mail, Phone, MapPin, Linkedin, Facebook, X } from 'lucide-react';

interface FooterProps {
  t: TranslationDictionary;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const currentYear = new Date().getFullYear();
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setShowCookieBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setShowCookieBanner(false);
  };

  return (
    <>
      <footer className="bg-[#0B2545] text-slate-300 border-t border-slate-700 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Col 1: Brand & Description + Social Icons */}
            <div className="space-y-4">
              <Link to="/" className="inline-block">
                <BrandLogo lightMode={false} />
              </Link>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm pt-2">
                Heavy-duty industrial gearboxes for cement, metallurgy, marine, and rubber industries.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://linkedin.com/company/sinergy-gearing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-700/50 hover:bg-[#E8630A] text-slate-300 hover:text-white rounded-lg transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com/sinergygearing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-700/50 hover:bg-[#E8630A] text-slate-300 hover:text-white rounded-lg transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/about" className="hover:text-[#E8630A] transition-colors">About</Link></li>
                <li><Link to="/service" className="hover:text-[#E8630A] transition-colors">Service</Link></li>
                <li><Link to="/news" className="hover:text-[#E8630A] transition-colors">News</Link></li>
              </ul>
            </div>

            {/* Col 3: Product Category Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
                Products
              </h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/products/spiral-bevel" className="hover:text-[#E8630A] transition-colors">Spiral Bevel Gear</Link></li>
                <li><Link to="/products/cement" className="hover:text-[#E8630A] transition-colors">Cement Industry</Link></li>
                <li><Link to="/products/metallurgical" className="hover:text-[#E8630A] transition-colors">Metallurgical Industry</Link></li>
                <li><Link to="/products/rubber-plastic" className="hover:text-[#E8630A] transition-colors">Rubber & Plastic</Link></li>
                <li><Link to="/products/couplings" className="hover:text-[#E8630A] transition-colors">Couplings</Link></li>
              </ul>
            </div>

            {/* Col 4: Contact Block + Map Thumbnail */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-white font-bold tracking-wider">
                Contact
              </h4>
              <ul className="space-y-2.5 text-xs font-mono">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E8630A] flex-shrink-0 mt-0.5" />
                  <span>Qinyin Avenue 168, Lishui Development Zone, Nanjing, Jiangsu Province, China</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#E8630A] flex-shrink-0" />
                  <a href="tel:+86-025-57424190" className="hover:text-[#E8630A] transition-colors">
                    +86-025-57424190
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#E8630A] flex-shrink-0" />
                  <a href="mailto:adamzbj@126.com" className="hover:text-[#E8630A] transition-colors text-slate-200">
                    adamzbj@126.com
                  </a>
                </li>
              </ul>
              {/* Static Map Thumbnail */}
              <Link to="/locations" className="block mt-4">
                <div className="h-24 bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-[#E8630A] transition-colors">
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                    <MapPin className="w-6 h-6 mr-2" />
                    View Map
                  </div>
                </div>
              </Link>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
              <p>&copy; {currentYear} Sinergy Gearing Technology. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-[#E8630A] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#E8630A] transition-colors">Terms of Use</a>
                <a href="#" className="hover:text-[#E8630A] transition-colors">Cookie Settings</a>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* Cookie Consent Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 bg-[#0B2545] border-t border-slate-700 p-4 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-300 text-center sm:text-left">
              We use cookies to improve your experience. By continuing to visit this site you agree to our use of cookies.
              <a href="#" className="text-[#E8630A] hover:underline ml-1">Privacy Policy</a>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCookieBanner(false)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white transition-colors"
              >
                Decline
              </button>
              <button
                onClick={acceptCookies}
                className="px-4 py-2 text-xs bg-[#E8630A] hover:bg-[#d45709] text-white rounded-lg transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
