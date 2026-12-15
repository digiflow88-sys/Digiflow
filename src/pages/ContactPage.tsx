import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Globe,
  Languages,
  Mail,
  MessageCircle,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, isWhatsAppConfigured, siteConfig } from '../config/siteConfig';
import { PageMeta } from '../components/PageMeta';

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  country: string;
  businessType: string;
  service: string;
  budget: string;
  description: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;
type SubmissionStatus = 'idle' | 'submitting' | 'backend-success' | 'backend-error' | 'whatsapp-ready';

export function ContactPage() {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';

  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    whatsapp: '',
    country: '',
    businessType: '',
    service: '',
    budget: '',
    description: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    const matchedOption = t.contactPage.serviceOptions.find(
      (opt) => opt.value.toLowerCase() === preselectedService.toLowerCase()
    );
    setFormData((prev) => ({
      ...prev,
      service: matchedOption ? matchedOption.value : prev.service || 'Other',
      description:
        !matchedOption && !prev.description
          ? `${preselectedService} — `
          : prev.description,
    }));
  }, [preselectedService, t.contactPage.serviceOptions]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const v = t.contactPage.validation;

    if (!formData.name.trim()) nextErrors.name = v.nameRequired;
    if (!formData.email.trim()) {
      nextErrors.email = v.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = v.emailInvalid;
    }
    if (!formData.whatsapp.trim()) nextErrors.whatsapp = v.whatsappRequired;
    if (!formData.country.trim()) nextErrors.country = v.countryRequired;
    if (!formData.businessType.trim()) nextErrors.businessType = v.businessTypeRequired;
    if (!formData.service.trim()) nextErrors.service = v.serviceRequired;
    if (!formData.budget.trim()) nextErrors.budget = v.budgetRequired;
    if (!formData.description.trim()) {
      nextErrors.description = v.descriptionRequired;
    } else if (formData.description.trim().length < 20) {
      nextErrors.description = v.descriptionTooShort;
    }

    return nextErrors;
  };

  const buildSummaryText = (): string => {
    const langLabel = language === 'ta' ? 'Tamil (தமிழ்)' : 'English';
    return [
      `DigiFlow Solutions – Project Enquiry (${langLabel})`,
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `WhatsApp: ${formData.whatsapp.trim()}`,
      `Country: ${formData.country.trim()}`,
      `Business Type: ${formData.businessType.trim()}`,
      `Required Service: ${formData.service}`,
      `Estimated Budget: ${formData.budget}`,
      `Project Description: ${formData.description.trim()}`,
    ].join('\n');
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle' && status !== 'submitting') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot.trim().length > 0) {
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');

    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            whatsapp: formData.whatsapp.trim(),
            country: formData.country.trim(),
            businessType: formData.businessType.trim(),
            service: formData.service,
            budget: formData.budget,
            description: formData.description.trim(),
            language,
          }),
        });
        if (res.ok) {
          setStatus('backend-success');
          return;
        }
        setStatus('backend-error');
        return;
      } catch {
        setStatus('backend-error');
        return;
      }
    }

    if (siteConfig.enableNetlifyForms) {
      try {
        const encoded = new URLSearchParams({
          'form-name': 'digiflow-project-enquiry',
          name: formData.name.trim(),
          email: formData.email.trim(),
          whatsapp: formData.whatsapp.trim(),
          country: formData.country.trim(),
          businessType: formData.businessType.trim(),
          service: formData.service,
          budget: formData.budget,
          description: formData.description.trim(),
          language,
        }).toString();

        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encoded,
        });

        if (res.ok) {
          setStatus('backend-success');
          return;
        }
        setStatus('backend-error');
        return;
      } catch {
        setStatus('backend-error');
        return;
      }
    }

    setStatus('whatsapp-ready');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const inputBaseClass = (hasError?: string) =>
    `w-full px-3.5 py-2.5 text-sm text-[#1E2125] dark:text-white bg-white dark:bg-[#191B1E] border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#E85D04]/30 focus:border-[#E85D04] ${
      hasError ? 'border-red-500' : 'border-slate-300 dark:border-white/15'
    }`;

  return (
    <>
      <PageMeta title={t.meta.contactTitle} description={t.contactPage.subtitle} />

      {/* Page Header */}
      <section className="bg-[#ECF0F3] dark:bg-[#212428] py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#E85D04] dark:text-[#FF7A1A] tracking-wide mb-2.5">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1E2125] dark:text-white tracking-tight">
              {t.contactPage.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
              {t.contactPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Layout */}
      <section className="df-section-divider py-10 sm:py-14 lg:py-16 bg-[#ECF0F3] dark:bg-[#212428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="df-card-static rounded-2xl p-6 sm:p-7 space-y-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1E2125] dark:text-white">
                    {t.contactPage.directChannelsTitle}
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B] dark:text-[#878E99] leading-relaxed">
                    {t.contactPage.directChannelsNote}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-slate-300/60 dark:border-white/10">
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] dark:text-[#878E99]">
                        {t.contactPage.regionsLabel}
                      </p>
                      <p className="text-sm font-medium text-[#1E2125] dark:text-white mt-0.5">
                        {t.contactPage.regionsValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Languages className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] dark:text-[#878E99]">
                        {t.contactPage.languagesLabel}
                      </p>
                      <p className="text-sm font-medium text-[#1E2125] dark:text-white mt-0.5">
                        {t.contactPage.languagesValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#E85D04] dark:text-[#FF7A1A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#64748B] dark:text-[#878E99]">
                        {t.contactPage.emailLabel}
                      </p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="text-sm font-semibold text-[#0D245C] dark:text-white hover:text-[#E85D04] dark:hover:text-[#FF7A1A] transition-colors mt-0.5 inline-block break-all"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-[#168F87] mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="w-full">
                      <p className="text-xs font-semibold text-[#64748B] dark:text-[#878E99]">
                        {t.contactPage.whatsappLabel}
                      </p>
                      {isWhatsAppConfigured() && (
                        <p className="text-sm font-semibold text-[#1E2125] dark:text-white mt-0.5 tabular-nums">
                          {siteConfig.whatsappDisplay}
                        </p>
                      )}
                      <a
                        href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors"
                      >
                        <span>{t.contactPage.whatsappAction}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-8">
              <div className="df-card-static rounded-2xl p-6 sm:p-10">
                <div className="pb-6 border-b border-slate-300/60 dark:border-white/10">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2125] dark:text-white">
                    {t.contactPage.formTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#64748B] dark:text-[#878E99]">
                    {t.contactPage.formSubtitle}
                  </p>
                </div>

                {/* Submission Feedback States */}
                {status === 'backend-success' && (
                  <div
                    role="status"
                    className="mt-6 p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-400/50 flex items-start gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-bold text-[#1E2125] dark:text-white">
                        {t.contactPage.feedback.backendSuccessTitle}
                      </h3>
                      <p className="mt-1 text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                        {t.contactPage.feedback.backendSuccessText}
                      </p>
                    </div>
                  </div>
                )}

                {(status === 'whatsapp-ready' || status === 'backend-error') && (
                  <div
                    role="status"
                    className={`mt-6 p-6 rounded-xl border space-y-4 ${
                      status === 'backend-error'
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
                        : 'bg-white/60 dark:bg-black/20 border-[#168F87]/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className={`w-5 h-5 mt-0.5 shrink-0 ${
                          status === 'backend-error' ? 'text-amber-700 dark:text-amber-400' : 'text-[#168F87]'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-[#1E2125] dark:text-white">
                          {status === 'backend-error'
                            ? t.contactPage.feedback.backendErrorTitle
                            : t.contactPage.feedback.whatsappFallbackTitle}
                        </h3>
                        <p className="mt-1 text-sm text-[#3C3E41] dark:text-[#C4CFDE] leading-relaxed">
                          {status === 'backend-error'
                            ? t.contactPage.feedback.backendErrorText
                            : t.contactPage.feedback.whatsappFallbackText}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppUrl(buildSummaryText())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#168F87] hover:bg-[#127972] rounded-lg transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.contactPage.feedback.sendViaWhatsApp}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1E2125] dark:text-white bg-white dark:bg-[#191B1E] border border-slate-300 dark:border-white/15 rounded-lg transition-colors"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-[#168F87]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>
                          {copied
                            ? t.contactPage.feedback.copiedConfirmation
                            : t.contactPage.feedback.copySummary}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="px-3 py-2 text-xs font-semibold text-[#64748B] dark:text-[#878E99] hover:text-[#1E2125] dark:hover:text-white"
                      >
                        {t.contactPage.feedback.editForm}
                      </button>
                    </div>
                  </div>
                )}

                {/* Form */}
                <form
                  name="digiflow-project-enquiry"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <input type="hidden" name="form-name" value="digiflow-project-enquiry" />

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="bot-field">
                      {t.contactPage.fields.honeypotLabel}
                      <input
                        id="bot-field"
                        name="bot-field"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.honeypot}
                        onChange={(e) => handleChange('honeypot', e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.name} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder={t.contactPage.fields.namePlaceholder}
                        className={inputBaseClass(errors.name)}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.email} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder={t.contactPage.fields.emailPlaceholder}
                        className={inputBaseClass(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.whatsapp} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => handleChange('whatsapp', e.target.value)}
                        placeholder={t.contactPage.fields.whatsappPlaceholder}
                        className={inputBaseClass(errors.whatsapp)}
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-country"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.country} <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-country"
                        name="country"
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        placeholder={t.contactPage.fields.countryPlaceholder}
                        className={inputBaseClass(errors.country)}
                      />
                      {errors.country && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                    >
                      {t.contactPage.fields.businessType} <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-business"
                      name="businessType"
                      type="text"
                      required
                      value={formData.businessType}
                      onChange={(e) => handleChange('businessType', e.target.value)}
                      placeholder={t.contactPage.fields.businessTypePlaceholder}
                      className={inputBaseClass(errors.businessType)}
                    />
                    {errors.businessType && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                        {errors.businessType}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.service} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className={inputBaseClass(errors.service)}
                      >
                        <option value="">{t.contactPage.fields.servicePlaceholder}</option>
                        {t.contactPage.serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                      >
                        {t.contactPage.fields.budget} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        className={inputBaseClass(errors.budget)}
                      >
                        <option value="">{t.contactPage.fields.budgetPlaceholder}</option>
                        {t.contactPage.budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                          {errors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-xs font-semibold text-[#1E2125] dark:text-[#C4CFDE] mb-1.5"
                    >
                      {t.contactPage.fields.description} <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={5}
                      required
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      placeholder={t.contactPage.fields.descriptionPlaceholder}
                      className={inputBaseClass(errors.description)}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-red-600 dark:text-red-400" role="alert">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E85D04] hover:bg-[#D14E00] disabled:opacity-60 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D245C]"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>{t.contactPage.submittingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          <span>{t.contactPage.submitButton}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
