import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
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
    <header className="sticky top-0 z-40 w-full bg-[#ECF0F3]/95 dark:bg-[#212428]/95 backdrop-blur-md border-b border-slate-300/60 dark:border-black/40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Official Brand Logo */}
        <Logo variant="dark-text" />

        {/* Zone 2: Primary Navigation (Desktop) */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-sm ${
                  isActive
                    ? 'text-[#E85D04] dark:text-[#FF7A1A] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#E85D04]'
                    : 'text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04] dark:hover:text-[#FF7A1A]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle, Language Switcher & Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="df-icon-box inline-flex items-center justify-center w-9 h-9 rounded-full text-[#E85D04] dark:text-[#FF7A1A] hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="df-icon-box inline-flex items-center p-0.5 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] ${
                language === 'en'
                  ? 'bg-[#0D245C] text-white shadow-xs'
                  : 'text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] ${
                language === 'ta'
                  ? 'bg-[#0D245C] text-white shadow-xs'
                  : 'text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <Link
            to="/contact"
            className="df-btn-sculpted inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
          >
            {t.nav.getQuote}
          </Link>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="df-icon-box inline-flex items-center justify-center w-9 h-9 rounded-full text-[#E85D04] dark:text-[#FF7A1A]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="df-icon-box inline-flex items-center p-0.5 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap ${
                language === 'en' ? 'bg-[#0D245C] text-white' : 'text-[#3C3E41] dark:text-[#C4CFDE]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              className={`px-2 py-1 text-xs font-semibold rounded-md whitespace-nowrap ${
                language === 'ta' ? 'bg-[#0D245C] text-white' : 'text-[#3C3E41] dark:text-[#C4CFDE]'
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
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0D245C] dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#ECF0F3] dark:bg-[#212428] border-b border-slate-300/70 dark:border-black/40 px-4 pt-2 pb-5">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0D245C] text-white font-semibold'
                      : 'text-[#1E2125] dark:text-[#C4CFDE] hover:bg-black/5 dark:hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-300/70 dark:border-white/10">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] rounded-lg transition-colors"
            >
              {t.nav.getQuote}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
