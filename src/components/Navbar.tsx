import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Mark */}
        <Logo variant="dark-text" />

        {/* Zone 2: Primary Navigation (Desktop) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] rounded-sm ${
                  isActive
                    ? 'text-[#10253D] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#168F87]'
                    : 'text-[#738195] hover:text-[#10253D]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 bg-[#F5F7FA] border border-slate-200 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] ${
                language === 'en'
                  ? 'bg-white text-[#10253D] shadow-xs'
                  : 'text-[#738195] hover:text-[#10253D]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] ${
                language === 'ta'
                  ? 'bg-white text-[#10253D] shadow-xs'
                  : 'text-[#738195] hover:text-[#10253D]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10253D] focus-visible:ring-offset-2"
          >
            {t.nav.getQuote}
          </Link>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-0.5 bg-[#F5F7FA] border border-slate-200 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap ${
                language === 'en' ? 'bg-white text-[#10253D] shadow-xs' : 'text-[#738195]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap ${
                language === 'ta' ? 'bg-white text-[#10253D] shadow-xs' : 'text-[#738195]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#10253D] hover:bg-[#F5F7FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DDF3EF] text-[#10253D] font-semibold'
                      : 'text-[#253449] hover:bg-[#F5F7FA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors"
            >
              {t.nav.getQuote}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
