import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function FloatingWhatsApp() {
  const { t } = useLanguage();
  const location = useLocation();

  const routeContextMap: Record<string, string> = {
    '/services': t.nav.services,
    '/portfolio': t.nav.portfolio,
    '/pricing': t.nav.pricing,
    '/contact': t.nav.contact,
  };

  const contextSection = routeContextMap[location.pathname];
  const prefillMessage = contextSection
    ? `${t.whatsapp.serviceMessagePrefix} ${contextSection}`
    : t.whatsapp.defaultMessage;

  return (
    <a
      href={buildWhatsAppUrl(prefillMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingLabel}
      title={t.whatsapp.floatingLabel}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center sm:gap-2 w-11 h-11 sm:w-auto sm:h-11 sm:px-4 rounded-full bg-[#168F87] hover:bg-[#127972] text-white shadow-lg shadow-[#10253D]/20 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10253D] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
