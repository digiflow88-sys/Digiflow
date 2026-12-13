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
    <footer className="bg-[#10253D] text-slate-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light-text" />
            <p className="text-sm font-medium text-[#DDF3EF]">
              {t.footer.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            {/* Language Switcher */}
            <div className="pt-2">
              <span className="block text-xs font-medium text-slate-400 mb-2">
                {t.footer.languageLabel}
              </span>
              <div className="inline-flex items-center p-0.5 bg-[#173B59] border border-white/10 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'en' ? 'bg-[#168F87] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    language === 'ta' ? 'bg-[#168F87] text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  தமிழ் (TA)
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">{t.footer.quickLinksTitle}</h2>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#DDF3EF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">{t.footer.servicesTitle}</h2>
            <ul className="space-y-2.5 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.to}>
                  <Link
                    to={service.to}
                    className="text-slate-300 hover:text-[#DDF3EF] transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white">{t.footer.contactTitle}</h2>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t.footer.regionsNote}</span>
              </div>

              {siteConfig.contactEmail && (
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  {isWhatsAppConfigured() && (
                    <p className="text-sm font-medium text-white tabular-nums">
                      {siteConfig.whatsappDisplay}
                    </p>
                  )}
                  <a
                    href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#DDF3EF] hover:text-white font-medium transition-colors"
                  >
                    <span>{t.contactPage.whatsappAction}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {!isWhatsAppConfigured() && (
                <p className="text-xs text-slate-400 leading-relaxed">
                  {t.contactPage.whatsappConfigHint}
                </p>
              )}
            </div>

            <div className="pt-2">
              <span className="block text-xs font-medium text-slate-400 mb-2">
                {t.footer.socialTitle}
              </span>
              {socialItems.length > 0 ? (
                <div className="flex flex-wrap gap-3 text-xs">
                  {socialItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
                    >
                      {item.key}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400">{t.footer.socialConfigNote}</p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            {t.footer.copyrightPrefix} {currentYear} {t.footer.copyrightSuffix}
          </p>
          <p className="text-slate-400">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
