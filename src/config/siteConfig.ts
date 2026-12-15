export interface SiteConfig {
  brandName: string;
  shortMark: string;
  logoUrl: string;
  siteUrl: string;
  /**
   * Configure your business WhatsApp number in international digits-only format
   * (e.g., "94753759710" without "+" or spaces) via VITE_WHATSAPP_NUMBER.
   */
  whatsappNumber: string;
  whatsappDisplay: string;
  /**
   * Public business contact email.
   */
  contactEmail: string;
  /**
   * Optional form submission endpoint (e.g., Formspree or Netlify Function).
   */
  formEndpoint: string;
  enableNetlifyForms: boolean;
  socialLinks: {
    linkedin: string;
    github: string;
    facebook: string;
    instagram: string;
  };
}

const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').trim();
const rawEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

export const siteConfig: SiteConfig = {
  brandName: 'DigiFlow Solutions',
  shortMark: 'DF',
  logoUrl: '/assets/aistudio/file_00000000c55882118945987679f769bc_10adf367.png',
  siteUrl: (import.meta.env.VITE_SITE_URL ?? 'https://digiflow-solutions.netlify.app').replace(/\/$/, ''),
  whatsappNumber: rawWhatsApp || '94753759710',
  whatsappDisplay: '+94 75 375 9710',
  contactEmail: rawEmail || 'digiflow88@gmail.com',
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT ?? '').trim(),
  enableNetlifyForms: import.meta.env.VITE_NETLIFY_FORMS === 'true',
  socialLinks: {
    linkedin: (import.meta.env.VITE_LINKEDIN_URL ?? '').trim(),
    github: (import.meta.env.VITE_GITHUB_URL ?? '').trim(),
    facebook: (import.meta.env.VITE_FACEBOOK_URL ?? '').trim(),
    instagram: (import.meta.env.VITE_INSTAGRAM_URL ?? '').trim(),
  },
};

export function isWhatsAppConfigured(): boolean {
  const digitsOnly = siteConfig.whatsappNumber.replace(/\D/g, '');
  return digitsOnly.length >= 8;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (isWhatsAppConfigured()) {
    const digitsOnly = siteConfig.whatsappNumber.replace(/\D/g, '');
    return `https://wa.me/${digitsOnly}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
