import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, TranslationDictionary } from '../types';
import { LANGUAGE_NAMES } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { Globe, ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  t: TranslationDictionary;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, onLangChange, t }) => {
  const navigate = useNavigate();
  const [langOpen, setLangOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [dropdowns, setDropdowns] = React.useState<Record<string, boolean>>({});
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    setDropdowns((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const navLinks = [
    {
      label: 'Products',
      path: '/products',
      icon: '📦',
      submenu: [
        { label: 'Hardened-Tooth Gearboxes', path: '/products/hardened-tooth' },
        { label: 'Helical Series', path: '/products/helical' },
        { label: 'Cylindrical Gearboxes', path: '/products/cylindrical' },
        { label: 'Bevel Gearboxes', path: '/products/bevel' },
      ],
    },
    {
      label: 'Applications',
      path: '/applications',
      icon: '🏭',
      submenu: [
        { label: 'Cement Industry', path: '/applications/cement' },
        { label: 'Metallurgical Plants', path: '/applications/metallurgy' },
        { label: 'Marine & Offshore', path: '/applications/marine' },
        { label: 'Rubber & Plastics', path: '/applications/rubber' },
      ],
    },
    {
      label: 'Service',
      path: '/service',
      icon: '🔧',
    },
    {
      label: 'About',
      path: '/about',
      icon: 'ℹ️',
    },
    {
      label: 'News',
      path: '/news',
      icon: '📰',
    },
    {
      label: 'Locations',
      path: '/locations',
      icon: '📍',
    },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      scrolled ? 'bg-[#0B2545] text-white shadow-lg' : 'bg-transparent text-white'
    }`}>
      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => handleNavClick('/')}
        >
          <BrandLogo lightMode={true} />
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
          {navLinks.map((link) => (
            <div key={link.label} className="relative group">
              <button
                onClick={() => handleNavClick(link.path)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                  scrolled ? 'text-white hover:text-[#E8630A]' : 'text-white hover:text-[#E8630A]'
                }`}
              >
                {link.label}
                {link.submenu && (
                  <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
                )}
              </button>

              {/* Desktop Dropdown */}
              {link.submenu && (
                <div className="absolute left-0 mt-0 w-56 rounded-lg bg-white border border-slate-200 shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {link.submenu.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item.path)}
                      className="w-full text-left px-4 py-2.5 text-sm text-[#4A5568] hover:bg-[#F7F8FA] hover:text-[#E8630A] transition-colors border-b border-slate-100 last:border-0"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right action controls */}
        <div className="flex items-center gap-4">
          {/* Language Selector - Always visible */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                scrolled 
                  ? 'bg-white/10 hover:bg-white/20 text-white border border-white/30' 
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/30'
              }`}
              aria-label="Select Language"
            >
              <Globe className="w-4 h-4 text-[#E8630A]" />
              <span className="hidden sm:inline font-mono text-xs">
                {LANGUAGE_NAMES[currentLang].native}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  langOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setLangOpen(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white border border-slate-200 shadow-2xl py-2 z-20 overflow-hidden text-[#0B2545]">
                  <div className="px-3 py-1.5 text-[10px] font-mono text-[#4A5568] uppercase tracking-wider border-b border-slate-100">
                    Language
                  </div>
                  {(Object.keys(LANGUAGE_NAMES) as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        onLangChange(lang);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-colors ${
                        currentLang === lang
                          ? 'bg-[#E8630A]/10 text-[#E8630A] font-bold border-l-2 border-[#E8630A]'
                          : 'text-[#4A5568] hover:bg-[#F7F8FA]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-base">
                          {LANGUAGE_NAMES[lang].flag}
                        </span>
                        <span>{LANGUAGE_NAMES[lang].native}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Contact CTA - Desktop - Always visible */}
          <button
            onClick={() => handleNavClick('/contact')}
            className="hidden sm:flex items-center gap-2 bg-[#E8630A] hover:bg-[#d45709] text-white font-bold px-4 py-2 rounded-lg text-sm shadow-md shadow-orange-500/20 transition-all transform hover:-translate-y-0.5"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full-screen overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#0B2545]">
          {/* Mobile header with language switcher */}
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#E8630A]" />
              <span className="text-white font-mono text-sm">
                {LANGUAGE_NAMES[currentLang].native}
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile nav links */}
          <div className="px-4 py-6 space-y-2 overflow-y-auto h-[calc(100vh-80px)]" role="navigation" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <div key={link.label}>
                <button
                  onClick={() =>
                    link.submenu
                      ? toggleDropdown(link.label)
                      : handleNavClick(link.path)
                  }
                  className="w-full flex items-center justify-between text-left px-4 py-3 text-white hover:bg-white/10 rounded-lg font-semibold transition-colors"
                  aria-expanded={dropdowns[link.label] || false}
                  aria-controls={`mobile-submenu-${link.label}`}
                >
                  {link.label}
                  {link.submenu && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        dropdowns[link.label] ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Mobile Dropdown */}
                {link.submenu && dropdowns[link.label] && (
                  <div className="pl-4 space-y-2 mt-2">
                    {link.submenu.map((item) => (
                      <button
                        key={item.label}
                        onClick={() => handleNavClick(item.path)}
                        className="w-full text-left px-4 py-2 text-sm text-white/80 hover:text-[#E8630A] hover:bg-white/10 rounded-lg transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Contact CTA */}
            <button
              onClick={() => handleNavClick('/contact')}
              className="w-full mt-6 flex items-center justify-center gap-2 bg-[#E8630A] hover:bg-[#d45709] text-white font-bold py-3 rounded-lg transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
