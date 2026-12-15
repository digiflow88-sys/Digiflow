import { Link } from 'react-router-dom';
import { Globe, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, isWhatsAppConfigured, siteConfig } from '../config/siteConfig';

export function Footer() {
  const { language, setLanguage, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialItems = [
    { key: 'LinkedIn', url: siteConfig.socialLinks.linkedin },
    { key: 'GitHub', url: siteConfig.socialLinks.github },
    { key: 'Facebook', url: siteConfig.socialLinks.facebook },
    { key: 'Instagram', url: siteConfig.socialLinks.instagram },
  ].filter((item) => Boolean(item.url));

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/pricing', label: t.nav.pricing },
    { to: '/contact', label: t.nav.contact },
  ];

  const serviceLinks = [
    { to: '/services#website-development', label: t.homeServices.cards[0].title },
    { to: '/services#web-application-development', label: t.homeServices.cards[1].title },
    { to: '/services#business-management-systems', label: t.homeServices.cards[2].title },
    { to: '/services#ai-digital-automation', label: t.homeServices.cards[3].title },
  ];

  return (
    <footer className="df-section-divider bg-[#ECF0F3] dark:bg-[#212428] text-[#3C3E41] dark:text-[#C4CFDE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark-text" />
            <p className="text-sm font-semibold text-[#0D245C] dark:text-[#FF7A1A]">
              {t.footer.tagline}
            </p>
            <p className="text-sm text-[#3C3E41] dark:text-[#878E99] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            {/* Language Switcher */}
            <div className="pt-1">
              <span className="block text-xs font-medium text-[#64748B] dark:text-[#878E99] mb-2">
                {t.footer.languageLabel}
              </span>
              <div className="df-icon-box inline-flex items-center p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'en'
                      ? 'bg-[#0D245C] text-white'
                      : 'text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04]'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'ta'
                      ? 'bg-[#0D245C] text-white'
                      : 'text-[#3C3E41] dark:text-[#C4CFDE] hover:text-[#E85D04]'
                  }`}
                >
                  தமிழ் (TA)
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-4">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#1E2125] dark:text-[#C4CFDE] hover:text-[#E85D04] dark:hover:text-[#FF7A1A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A] mb-4">
              {t.footer.servicesTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="text-[#1E2125] dark:text-[#C4CFDE] hover:text-[#E85D04] dark:hover:text-[#FF7A1A] transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-[#E85D04] dark:text-[#FF7A1A]">
              {t.footer.contactTitle}
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.footer.regionsNote}</span>
              </div>

              {siteConfig.contactEmail && (
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-medium text-[#1E2125] dark:text-white hover:text-[#E85D04] dark:hover:text-[#FF7A1A] transition-colors break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  {isWhatsAppConfigured() && (
                    <p className="text-sm font-semibold text-[#1E2125] dark:text-white tabular-nums">
                      {siteConfig.whatsappDisplay}
                    </p>
                  )}
                  <a
                    href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#168F87] hover:text-[#E85D04] font-medium transition-colors"
                  >
                    <span>{t.contactPage.whatsappAction}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {socialItems.length > 0 && (
              <div className="pt-2">
                <span className="block text-xs font-medium text-[#64748B] dark:text-[#878E99] mb-2">
                  {t.footer.socialTitle}
                </span>
                <div className="flex flex-wrap gap-3 text-xs">
                  {socialItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1E2125] dark:text-[#C4CFDE] hover:text-[#E85D04] underline underline-offset-4 transition-colors"
                    >
                      {item.key}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-6 border-t border-slate-300/70 dark:border-black/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#878E99]">
          <p>
            {t.footer.copyrightPrefix} {currentYear} {t.footer.copyrightSuffix}
          </p>
          <p>{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
