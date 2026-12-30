import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Factory,
  Info,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { GreenPipesLocationMap } from '../components/GreenPipesLocationMap';
import { Reveal } from '../components/Reveal';
import { COMPANY_INFO, t } from '../data/content';
import { InquiryFormData, InquiryFormErrors, Language } from '../types/site';
import { buildInquirySummaryText, buildMailtoHref } from '../utils/catalogue';
import {
  generateReferenceId,
  hasFormErrors,
  validateInquiryForm,
} from '../utils/validation';

interface ContactPageProps {
  lang: Language;
}

const INITIAL_FORM_DATA: InquiryFormData = {
  fullName: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactPage({ lang }: ContactPageProps) {
  const isAr = lang === 'ar';

  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [formErrorBanner, setFormErrorBanner] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyError, setCopyError] = useState<{
    scope: 'summary' | 'details';
    message: string;
  } | null>(null);

  const handleCopy = async (value: string, key: string, scope: 'summary' | 'details') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyError(null);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setCopiedKey(null);
      setCopyError({
        scope,
        message: isAr
          ? 'تعذّر النسخ تلقائياً. يرجى تحديد النص ونسخه يدوياً.'
          : 'Automatic copy is unavailable in this browser. Please select and copy the text manually.',
      });
      window.setTimeout(() => setCopyError(null), 5000);
    }
  };

  const handleFieldChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formErrorBanner) setFormErrorBanner(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData, lang);
    if (hasFormErrors(validation)) {
      setErrors(validation);
      setFormErrorBanner(
        isAr
          ? 'يرجى مراجعة الحقول الموضحة أدناه قبل تجهيز الرسالة.'
          : 'Please review and correct the highlighted fields before continuing.'
      );
      return;
    }

    const refId = generateReferenceId();
    const summary = buildInquirySummaryText(refId, formData, lang);
    setPreparedSummary(summary);
    setSubmittedRef(refId);
    setErrors({});
    setFormErrorBanner(null);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setPreparedSummary('');
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setFormErrorBanner(null);
  };

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 pb-16 lg:pt-20 lg:pb-28">
        <Reveal className="max-w-3xl mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
            {isAr ? 'تواصل معنا' : 'Contact Us'}
          </p>
          <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
            {isAr ? 'تواصل مع شركة الأنابيب الخضراء.' : 'Get in Touch With Green Pipes.'}
          </h1>
          <p className="mt-5 text-[15.5px] sm:text-lg text-[#435048] leading-relaxed max-w-2xl">
            {isAr
              ? 'للاستفسارات العامة والمعلومات عن الشركة أو مواقعنا في الرياض والخرج، أرسل رسالتك عبر النموذج أدناه أو تواصل معنا مباشرة عبر القنوات الرسمية.'
              : 'For general enquiries, company information, or details about our Riyadh headquarters and Al-Kharj facility, send us a message below or use our official contact details.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* General Enquiry Form Column */}
          <div className="lg:col-span-7 bg-[#EEEFE9]/65 border border-[#101814]/12 p-6 sm:p-10">
            <div className="pb-5 mb-7 border-b border-[#101814]/15">
              <h2 className="text-lg font-bold text-[#101814]">
                {isAr ? 'نموذج الاستفسار العام' : 'General Enquiry Form'}
              </h2>
              <p className="mt-1 text-xs sm:text-[13px] text-[#5D6A62]">
                {isAr
                  ? 'لا يتم إرسال الرسالة تلقائياً عبر خادم؛ بعد تجهيز الرسالة يمكنك فتحها في تطبيق البريد الإلكتروني لديك أو نسخها.'
                  : 'Messages are not sent automatically by a server. After preparing your message, clicking the email button opens your email app, or you can copy the text directly.'}
              </p>
            </div>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-4 space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-8 h-8 text-[#064E3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#064E3B] font-tabular mb-1.5">
                      {isAr ? 'الرقم المرجعي:' : 'Reference ID:'} {submittedRef}
                    </p>
                    <h3 className="text-2xl font-bold text-[#101814]">
                      {isAr
                        ? 'رسالتك جاهزة للإرسال عبر تطبيق البريد.'
                        : 'Your Message Is Ready to Send.'}
                    </h3>
                    <p className="mt-2 text-sm text-[#435048] leading-relaxed max-w-xl">
                      {isAr
                        ? `تم التحقق من بياناتك وتجهيز نص الرسالة. الضغط على "فتح في تطبيق البريد" يفتح برنامج البريد الإلكتروني في جهازك لإرسال الرسالة إلى ${COMPANY_INFO.email}؛ ولا يقوم الموقع بالإرسال التلقائي.`
                        : `Your message is validated and formatted below. Clicking "Open in Email App" launches your email client addressed to ${COMPANY_INFO.email}—this website does not send emails automatically.`}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[#F7F8F5] border border-[#101814]/15">
                  <pre
                    dir={isAr ? 'rtl' : 'ltr'}
                    className="whitespace-pre-wrap text-xs text-[#101814] font-sans leading-relaxed max-h-64 overflow-y-auto"
                  >
                    {preparedSummary}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={buildMailtoHref(
                      COMPANY_INFO.email,
                      isAr
                        ? `استفسار عام — الأنابيب الخضراء (${submittedRef})`
                        : `Green Pipes General Enquiry (${submittedRef})`,
                      preparedSummary
                    )}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{isAr ? 'فتح في تطبيق البريد' : 'Open in Email App'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(preparedSummary, 'inquiry-summary', 'summary')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#101814]/20 bg-[#F7F8F5] text-[#101814] text-sm font-semibold hover:border-[#064E3B] transition-colors"
                  >
                    {copiedKey === 'inquiry-summary' ? (
                      <>
                        <Check className="w-4 h-4 text-[#064E3B]" />
                        <span className="text-[#064E3B]">
                          {isAr ? 'تم نسخ الرسالة' : 'Message Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{isAr ? 'نسخ نص الرسالة' : 'Copy Message'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-xs font-semibold text-[#5D6A62] hover:text-[#101814] text-center"
                  >
                    {isAr ? 'رسالة جديدة' : 'Write Another Message'}
                  </button>
                </div>
                {copyError?.scope === 'summary' && (
                  <p role="alert" className="text-xs text-[#B91C1C]">
                    {copyError.message}
                  </p>
                )}
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formErrorBanner && (
                  <div
                    role="alert"
                    className="p-4 bg-[#FEE2E2] border border-[#DC2626]/30 text-[#991B1B] text-xs font-medium"
                  >
                    {formErrorBanner}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#101814] mb-1.5"
                    >
                      {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder={isAr ? 'الاسم الكامل' : 'e.g. Tariq Al-Mansoor'}
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-3.5 py-3 bg-[#F7F8F5] border text-sm text-[#101814] placeholder:text-[#5D6A62]/70 ${
                        errors.fullName ? 'border-[#DC2626]' : 'border-[#101814]/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#101814] mb-1.5"
                    >
                      {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      dir="ltr"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-3 bg-[#F7F8F5] border text-sm text-[#101814] placeholder:text-[#5D6A62]/70 ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#101814]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-[#101814] mb-1.5"
                  >
                    {isAr ? 'رقم الهاتف (اختياري)' : 'Phone Number (Optional)'}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-3 bg-[#F7F8F5] border text-sm text-[#101814] placeholder:text-[#5D6A62]/70 font-tabular ${
                      errors.phone ? 'border-[#DC2626]' : 'border-[#101814]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#101814] mb-1.5"
                  >
                    {isAr ? 'رسالتك *' : 'Message *'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={
                      isAr
                        ? 'اكتب استفسارك العام هنا...'
                        : 'How can Green Pipes assist you?'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-3 bg-[#F7F8F5] border text-sm text-[#101814] placeholder:text-[#5D6A62]/70 resize-y ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#101814]/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors whitespace-nowrap"
                  >
                    {isAr ? 'تجهيز الرسالة للإرسال' : 'Prepare Message'}
                  </button>
                  <span className="text-xs text-[#5D6A62] flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? `يفتح تطبيق البريد موجهاً إلى ${COMPANY_INFO.email}`
                        : `Opens your email app addressed to ${COMPANY_INFO.email}`}
                    </span>
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Verified Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6 pb-8 border-b border-[#101814]/12">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-[#101814]">
                    {t(COMPANY_INFO.headOffice.label, lang)}
                  </h2>
                  <p className="mt-1 text-sm text-[#435048] leading-relaxed">
                    {t(COMPANY_INFO.headOffice.address, lang)}
                  </p>
                  <p className="mt-1 text-xs text-[#5D6A62] font-tabular">
                    {isAr
                      ? `ص.ب: ${COMPANY_INFO.poBox.ar}`
                      : `P.O. Box: ${COMPANY_INFO.poBox.en}`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Factory className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-[#101814]">
                    {t(COMPANY_INFO.factory.label, lang)}
                  </h2>
                  <p className="mt-1 text-sm text-[#435048] leading-relaxed">
                    {t(COMPANY_INFO.factory.address, lang)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="text-sm font-bold text-[#101814]">
                    {isAr ? 'أرقام الهاتف الرسمية' : 'Direct Phone Lines'}
                  </h2>
                  <div className="mt-1 flex flex-col gap-1.5 text-sm text-[#435048] font-tabular">
                    {COMPANY_INFO.phones.map((phone) => (
                      <div key={phone} className="flex items-center justify-between gap-3">
                        <a
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          dir="ltr"
                          className="hover:text-[#064E3B] transition-colors"
                        >
                          {phone}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(phone, phone, 'details')}
                          aria-label={isAr ? `نسخ الرقم ${phone}` : `Copy ${phone}`}
                          className="inline-flex items-center gap-1 text-xs text-[#5D6A62] hover:text-[#064E3B] transition-colors"
                        >
                          {copiedKey === phone ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#064E3B]" />
                              <span className="text-[#064E3B]">{isAr ? 'تم النسخ' : 'Copied'}</span>
                            </>
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="text-sm font-bold text-[#101814]">
                    {isAr ? 'البريد الإلكتروني الرسمي' : 'Official Email'}
                  </h2>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      dir="ltr"
                      className="text-sm text-[#064E3B] font-medium hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.email, 'email', 'details')}
                      aria-label={isAr ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                      className="inline-flex items-center gap-1 text-xs text-[#5D6A62] hover:text-[#064E3B] transition-colors"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#064E3B]" />
                          <span className="text-[#064E3B]">{isAr ? 'تم النسخ' : 'Copied'}</span>
                        </>
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              {copyError?.scope === 'details' && (
                <p role="alert" className="text-xs text-[#B91C1C]">
                  {copyError.message}
                </p>
              )}
            </div>

            <GreenPipesLocationMap lang={lang} />
          </div>
        </div>
      </section>
    </div>
  );
}
