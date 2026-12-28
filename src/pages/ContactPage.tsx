import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Factory,
  Info,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCT_SYSTEMS, t } from '../data/content';
import {
  CATALOGUE_ITEMS,
  CATALOGUE_PRICING_NOTICE,
  getCatalogueCategoryMeta,
} from '../data/productCatalogue';
import { CatalogueItem, QuoteCartEntry } from '../types/catalogue';
import { InquiryFormData, InquiryFormErrors, InquiryMode, Language, RouteState } from '../types/site';
import {
  buildMailtoHref,
  buildQuoteSummaryText,
  formatCataloguePrice,
} from '../utils/catalogue';
import { buildHash } from '../utils/router';
import {
  generateReferenceId,
  hasFormErrors,
  validateInquiryForm,
} from '../utils/validation';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  lang: Language;
  initialMode?: InquiryMode;
  preselectedProduct?: string;
  quoteItems: QuoteCartEntry[];
  onAddToQuote: (item: CatalogueItem, quantity?: number) => void;
  onUpdateQuoteQty: (itemId: string, quantity: number) => void;
  onRemoveQuoteItem: (itemId: string) => void;
  onClearQuoteCart: () => void;
  onNavigate: (route: RouteState) => void;
}

export function ContactPage({
  lang,
  initialMode = 'quote',
  preselectedProduct,
  quoteItems,
  onAddToQuote,
  onUpdateQuoteQty,
  onRemoveQuoteItem,
  onClearQuoteCart,
  onNavigate,
}: ContactPageProps) {
  const isAr = lang === 'ar';

  const resolveInitialSystem = (value?: string): string => {
    if (!value) return quoteItems.length > 0 ? 'catalogue-rfq' : 'pprc';
    if (value === 'custom-manifolds' || value === 'catalogue-rfq' || value === 'multiple') {
      return value;
    }
    if (PRODUCT_SYSTEMS.some((p) => p.slug === value)) {
      return value;
    }
    if (CATALOGUE_ITEMS.some((item) => item.code.toLowerCase() === value.toLowerCase())) {
      return 'catalogue-rfq';
    }
    return quoteItems.length > 0 ? 'catalogue-rfq' : 'pprc';
  };

  const [formData, setFormData] = useState<InquiryFormData>({
    mode: initialMode,
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    city: '',
    productSystem: resolveInitialSystem(preselectedProduct),
    projectType: isAr ? 'مبنى سكني / تجاري' : 'Residential / Commercial Building',
    message:
      preselectedProduct === 'custom-manifolds'
        ? isAr
          ? 'طلب تصميم وتصنيع شبكة (بطارية) مخصصة وفق المواصفات التالية:'
          : 'Requesting custom manifold design and fabrication based on the following requirements:'
        : preselectedProduct === 'warranty-info'
        ? isAr
          ? 'أرغب في الحصول على معلومات حول شروط الضمان الشامل لمدة 15 عاماً واختبارات الضغط الثلاثة.'
          : 'Requesting details on the 15-year comprehensive warranty terms and three-stage pressure testing.'
        : '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [formErrorBanner, setFormErrorBanner] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quickAddCode, setQuickAddCode] = useState<string>('');

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // clipboard unavailable in restricted environments
    }
  };

  useEffect(() => {
    if (preselectedProduct) {
      const matchedSku = CATALOGUE_ITEMS.find(
        (item) => item.code.toLowerCase() === preselectedProduct.toLowerCase()
      );
      if (matchedSku && !quoteItems.some((entry) => entry.item.id === matchedSku.id)) {
        onAddToQuote(matchedSku, 1);
      }
    }
    setFormData((prev) => ({
      ...prev,
      mode: initialMode,
      productSystem: preselectedProduct ? resolveInitialSystem(preselectedProduct) : prev.productSystem,
      message:
        !prev.message.trim() && preselectedProduct === 'custom-manifolds'
          ? isAr
            ? 'طلب تصميم وتصنيع شبكة (بطارية) مخصصة وفق المواصفات التالية:'
            : 'Requesting custom manifold design and fabrication based on the following requirements:'
          : !prev.message.trim() && preselectedProduct === 'warranty-info'
          ? isAr
            ? 'أرغب في الحصول على معلومات حول شروط الضمان الشامل لمدة 15 عاماً واختبارات الضغط الثلاثة.'
            : 'Requesting details on the 15-year comprehensive warranty terms and three-stage pressure testing.'
          : prev.message,
    }));
    setSubmittedRef(null);
    setPreparedSummary('');
    setErrors({});
    setFormErrorBanner(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode, preselectedProduct]);

  const handleModeSwitch = (mode: InquiryMode) => {
    setFormData((prev) => ({ ...prev, mode }));
    setErrors({});
    setFormErrorBanner(null);
    setSubmittedRef(null);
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
          ? 'يرجى مراجعة الحقول الموضحة أدناه قبل الإرسال.'
          : 'Please review and correct the highlighted fields before submitting.'
      );
      return;
    }

    const refId = generateReferenceId(formData.mode);
    const summary = buildQuoteSummaryText(refId, formData, quoteItems, lang);
    setPreparedSummary(summary);
    setSubmittedRef(refId);
    setErrors({});
    setFormErrorBanner(null);
  };

  const handleQuickAddItem = () => {
    const found = CATALOGUE_ITEMS.find((item) => item.code === quickAddCode);
    if (found) {
      onAddToQuote(found, 1);
      setQuickAddCode('');
      setFormData((prev) => ({ ...prev, productSystem: 'catalogue-rfq' }));
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setPreparedSummary('');
    setFormData({
      mode: formData.mode,
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      city: '',
      productSystem: quoteItems.length > 0 ? 'catalogue-rfq' : 'pprc',
      projectType: isAr ? 'مبنى سكني / تجاري' : 'Residential / Commercial Building',
      message: '',
    });
  };

  return (
    <div className="pt-[72px] bg-[#F7F8F5]">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <Reveal className="max-w-3xl mb-14">
          <p className="text-xs font-semibold tracking-wider text-[#064E3B] mb-4">
            {isAr ? 'التواصل وطلبات التسعير' : 'Contact & Quotation Desk'}
          </p>
          <h1 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#101814]">
            {isAr ? 'تواصل مع فريق الأنابيب الخضراء.' : 'Start a Conversation With Our Team.'}
          </h1>
          <p className="mt-5 text-[15.5px] sm:text-lg text-[#435048] leading-relaxed max-w-2xl">
            {isAr
              ? 'أرسل جدول الكميات أو تفاصيل مشروعك للحصول على عرض سعر رسمي ونشرة اعتماد فني، أو تواصل معنا مباشرة عبر قنوات الشركة الرسمية.'
              : 'Request a project quotation, technical submittal, or pressure-testing coordination directly from our Riyadh headquarters.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Interactive Form Column */}
          <div className="lg:col-span-7 bg-[#EEEFE9]/65 border border-[#101814]/12 p-6 sm:p-10">
            <div
              className="flex border-b border-[#101814]/15 mb-8"
              role="tablist"
              aria-label={isAr ? 'نوع الطلب' : 'Inquiry Type'}
            >
              <button
                type="button"
                role="tab"
                aria-selected={formData.mode === 'quote'}
                onClick={() => handleModeSwitch('quote')}
                className={`pb-3.5 pe-6 text-sm font-semibold border-b-2 transition-colors ${
                  formData.mode === 'quote'
                    ? 'border-[#064E3B] text-[#064E3B]'
                    : 'border-transparent text-[#5D6A62] hover:text-[#101814]'
                }`}
              >
                {isAr ? 'طلب عرض سعر (RFQ)' : 'Request a Quote'}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={formData.mode === 'general'}
                onClick={() => handleModeSwitch('general')}
                className={`pb-3.5 px-6 text-sm font-semibold border-b-2 transition-colors ${
                  formData.mode === 'general'
                    ? 'border-[#064E3B] text-[#064E3B]'
                    : 'border-transparent text-[#5D6A62] hover:text-[#101814]'
                }`}
              >
                {isAr ? 'استفسار عام' : 'General Inquiry'}
              </button>
            </div>

            {submittedRef ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-8 h-8 text-[#064E3B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#064E3B] font-tabular mb-1.5">
                      {isAr ? 'الرقم المرجعي:' : 'Prepared Reference ID:'} {submittedRef}
                    </p>
                    <h2 className="text-2xl font-bold text-[#101814]">
                      {isAr
                        ? 'طلبك جاهز للإرسال عبر البريد الرسمي.'
                        : 'Your Request Summary Is Ready to Send.'}
                    </h2>
                    <p className="mt-2 text-sm text-[#435048] leading-relaxed max-w-xl">
                      {isAr
                        ? `تم التحقق من بياناتك وتجهيز ملخص الطلب. يرجى الضغط على "إرسال عبر تطبيق البريد" أو نسخ الملخص وإرساله إلى ${COMPANY_INFO.email}؛ حيث لا يتصل هذا الموقع بخادم بريد آلي لإرسال الطلب تلقائياً.`
                        : `Your details have been validated and formatted into a complete summary. Use "Open in Email App" below or copy the summary and email it to ${COMPANY_INFO.email}—this frontend does not transmit emails automatically via a server.`}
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

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(
                      COMPANY_INFO.email,
                      isAr
                        ? `طلب تسعير / استفسار الأنابيب الخضراء (${submittedRef})`
                        : `Green Pipes ${formData.mode === 'quote' ? 'RFQ' : 'Inquiry'} (${submittedRef})`,
                      preparedSummary
                    )}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#0A5F49] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{isAr ? 'فتح في تطبيق البريد' : 'Open in Email App'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(preparedSummary, 'rfq-summary')}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#101814]/20 bg-[#F7F8F5] text-[#101814] text-sm font-semibold hover:border-[#064E3B] transition-colors"
                  >
                    {copiedKey === 'rfq-summary' ? (
                      <>
                        <Check className="w-4 h-4 text-[#064E3B]" />
                        <span className="text-[#064E3B]">
                          {isAr ? 'تم نسخ الملخص' : 'Summary Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{isAr ? 'نسخ نص الطلب' : 'Copy RFQ Summary'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-xs font-semibold text-[#5D6A62] hover:text-[#101814]"
                  >
                    {isAr ? 'تعديل أو طلب جديد' : 'Start Another Request'}
                  </button>
                </div>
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
                      placeholder={isAr ? 'أحمد العتيبي' : 'e.g. Tariq Al-Mansoor'}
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
                      htmlFor="companyName"
                      className="block text-xs font-semibold text-[#101814] mb-1.5"
                    >
                      {isAr ? 'اسم الشركة / الجهة' : 'Company / Organization'}
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder={isAr ? 'اسم شركة المقاولات أو المكتب الهندسي' : 'Optional'}
                      className="w-full px-3.5 py-3 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814] placeholder:text-[#5D6A62]/70"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-3 bg-[#F7F8F5] border text-sm text-[#101814] placeholder:text-[#5D6A62]/70 ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#101814]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#101814] mb-1.5"
                    >
                      {isAr ? 'رقم الجوال / الهاتف *' : 'Phone Number *'}
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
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
                </div>

                {formData.mode === 'quote' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="productSystem"
                          className="block text-xs font-semibold text-[#101814] mb-1.5"
                        >
                          {isAr ? 'نظام الأنابيب / الفئة المطلوبة *' : 'Piping System / Category *'}
                        </label>
                        <select
                          id="productSystem"
                          name="productSystem"
                          value={formData.productSystem}
                          onChange={(e) => handleFieldChange('productSystem', e.target.value)}
                          className="w-full px-3.5 py-3 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814]"
                        >
                          <option value="catalogue-rfq">
                            {isAr
                              ? 'أصناف محددة من الكتالوج الرقمي'
                              : 'Selected Catalogue Items (Multi-SKU)'}
                          </option>
                          <option value="custom-manifolds">
                            {isAr
                              ? 'تصميم وتصنيع شبكة مخصصة (Manifolds)'
                              : 'Custom Manifolds Design & Fabrication'}
                          </option>
                          {PRODUCT_SYSTEMS.map((product) => (
                            <option key={product.slug} value={product.slug}>
                              {t(product.shortName, lang)}
                            </option>
                          ))}
                          <option value="multiple">
                            {isAr ? 'أكثر من نظام / جدول كميات كامل' : 'Multiple Systems / Full BOQ'}
                          </option>
                        </select>
                        {errors.productSystem && (
                          <p className="mt-1.5 text-xs text-[#B91C1C]">{errors.productSystem}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="city"
                          className="block text-xs font-semibold text-[#101814] mb-1.5"
                        >
                          {isAr ? 'مدينة المشروع' : 'Project City / Region'}
                        </label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          value={formData.city}
                          onChange={(e) => handleFieldChange('city', e.target.value)}
                          placeholder={isAr ? 'الرياض، جدة، الدمام...' : 'e.g. Riyadh, Jeddah, Dammam'}
                          className="w-full px-3.5 py-3 bg-[#F7F8F5] border border-[#101814]/20 text-sm text-[#101814] placeholder:text-[#5D6A62]/70"
                        />
                      </div>
                    </div>

                    {/* Multi-item Catalogue Quote Selection */}
                    <div className="p-4 sm:p-5 bg-[#F7F8F5] border border-[#101814]/15 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-xs font-bold text-[#101814]">
                            {isAr
                              ? `المنتجات المختارة من الكتالوج (${quoteItems.length})`
                              : `Selected Catalogue Items (${quoteItems.length})`}
                          </h3>
                          <p className="text-[11px] text-[#5D6A62]">
                            {isAr
                              ? 'يمكنك إضافة أكثر من صنف وتعديل الكمية قبل تجهيز طلب التسعير.'
                              : 'Add multiple products and adjust quantities before preparing your quotation request.'}
                          </p>
                        </div>
                        <a
                          href={buildHash({ page: 'products' })}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate({ page: 'products' });
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#064E3B] hover:underline whitespace-nowrap"
                        >
                          <span>{isAr ? 'تصفح الكتالوج' : 'Browse Catalogue'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                        </a>
                      </div>

                      {quoteItems.length > 0 && (
                        <div className="border-t border-[#101814]/10 divide-y divide-[#101814]/10">
                          {quoteItems.map(({ item, quantity }) => {
                            const catMeta = getCatalogueCategoryMeta(item.categoryId);
                            return (
                              <div
                                key={item.id}
                                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                              >
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      dir="ltr"
                                      className="font-mono font-bold text-[#064E3B] inline-block"
                                    >
                                      {item.code}
                                    </span>
                                    <span className="font-semibold text-[#101814]">
                                      {t(item.name, lang)}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-[#5D6A62]">
                                    <span dir="ltr" className="inline-block font-medium">
                                      {item.size === '-' ? '—' : item.size}
                                    </span>
                                    {' · '}
                                    {t(catMeta.shortLabel, lang)}
                                    {' · '}
                                    <span
                                      dir={isAr && item.priceUnit === 'MT' ? 'rtl' : 'ltr'}
                                      className="inline-block font-tabular font-semibold"
                                    >
                                      {formatCataloguePrice(item.price, item.priceUnit, lang)}
                                    </span>
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  <label htmlFor={`qty-${item.id}`} className="sr-only">
                                    {isAr ? `الكمية لـ ${item.code}` : `Quantity for ${item.code}`}
                                  </label>
                                  <input
                                    id={`qty-${item.id}`}
                                    type="number"
                                    min={1}
                                    value={quantity}
                                    onChange={(e) =>
                                      onUpdateQuoteQty(
                                        item.id,
                                        Math.max(1, parseInt(e.target.value, 10) || 1)
                                      )
                                    }
                                    className="w-16 h-8 px-2 text-center border border-[#101814]/20 bg-white font-tabular font-semibold"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => onRemoveQuoteItem(item.id)}
                                    aria-label={isAr ? `حذف ${item.code}` : `Remove ${item.code}`}
                                    className="w-8 h-8 flex items-center justify-center border border-[#101814]/15 text-[#5D6A62] hover:text-[#B91C1C] hover:border-[#B91C1C]"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                          <div className="pt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#5D6A62]">
                            <span>{t(CATALOGUE_PRICING_NOTICE, lang)}</span>
                            <button
                              type="button"
                              onClick={onClearQuoteCart}
                              className="text-[#B91C1C] font-semibold hover:underline whitespace-nowrap shrink-0"
                            >
                              {isAr ? 'مسح القائمة' : 'Clear all'}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Quick-add SKU directly inside RFQ */}
                      <div className="pt-2 flex flex-col sm:flex-row gap-2">
                        <label htmlFor="quick-add-sku" className="sr-only">
                          {isAr ? 'إضافة صنف بالرمز' : 'Quick add product by SKU'}
                        </label>
                        <select
                          id="quick-add-sku"
                          value={quickAddCode}
                          onChange={(e) => setQuickAddCode(e.target.value)}
                          className="flex-1 h-9 px-2.5 bg-white border border-[#101814]/20 text-xs text-[#101814]"
                        >
                          <option value="">
                            {isAr
                              ? '+ أضف صنفاً مباشرة من الكتالوج (313 صنف)...'
                              : '+ Quick-add a catalogue SKU (313 items)...'}
                          </option>
                          {CATALOGUE_ITEMS.map((item) => (
                            <option key={item.id} value={item.code}>
                              [{item.code}] {item.name[lang]} — {item.size}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={handleQuickAddItem}
                          disabled={!quickAddCode}
                          className="h-9 px-4 bg-[#101814] text-white text-xs font-semibold inline-flex items-center justify-center gap-1 hover:bg-[#064E3B] disabled:opacity-40 transition-colors whitespace-nowrap"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{isAr ? 'إضافة' : 'Add'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#101814] mb-1.5"
                  >
                    {formData.mode === 'quote'
                      ? isAr
                        ? 'تفاصيل المشروع والكميات المطلوبة *'
                        : 'Project Details & Scope *'
                      : isAr
                      ? 'رسالتك *'
                      : 'Inquiry Message *'}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder={
                      formData.mode === 'quote'
                        ? isAr
                          ? 'اذكر الأقطار المطلوبة، موقع المشروع، والجدول الزمني المتوقع...'
                          : 'Share required piping categories, project timeline, or submittal requests...'
                        : isAr
                        ? 'كيف يمكن لفريق الأنابيب الخضراء مساعدتك؟'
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
                    {formData.mode === 'quote'
                      ? isAr
                        ? 'تجهيز طلب عرض السعر'
                        : 'Prepare Quotation Request'
                      : isAr
                      ? 'تجهيز الاستفسار للإرسال'
                      : 'Prepare Inquiry Message'}
                  </button>
                  <span className="text-xs text-[#5D6A62] flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isAr
                        ? `يفتح عبر البريد الرسمي ${COMPANY_INFO.email} أو للنسخ المباشر`
                        : `Prepares email to ${COMPANY_INFO.email} or copyable summary`}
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
                          onClick={() => handleCopy(phone, phone)}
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
                    {isAr ? 'البريد الإلكتروني للمبيعات' : 'Sales Email'}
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
                      onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                      aria-label={isAr ? 'نسخ البريد الإلكتروني' : 'Copy sales email'}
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
            </div>

            {/* Minimal Architectural Corridor Diagram */}
            <div className="bg-[#101814] text-white p-6 space-y-4">
              <p className="text-xs font-semibold text-[#34D399]">
                {isAr ? 'محور الرياض — الخرج الصناعي' : 'Riyadh — Al-Kharj Industrial Axis'}
              </p>
              <svg
                viewBox="0 0 400 180"
                className="w-full h-auto"
                role="img"
                aria-label={
                  isAr
                    ? 'مخطط توضيحي يربط المقر الرئيسي بالرياض بمصنع الخرج'
                    : 'Schematic corridor connecting Green Pipes Riyadh Head Office and Al-Kharj Industrial Area facility'
                }
              >
                <defs>
                  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="400" height="180" fill="url(#grid)" />
                <path
                  d="M 105 56 C 175 74, 225 106, 295 128"
                  stroke="#10B981"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  fill="none"
                />
                <circle cx="105" cy="56" r="10" fill="#064E3B" stroke="#34D399" strokeWidth="2.5" />
                <circle cx="105" cy="56" r="3" fill="#FFFFFF" />
                <text x="105" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                  {isAr ? 'الرياض — المقر الرئيسي' : 'Riyadh HQ'}
                </text>
                <text x="105" y="84" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5">
                  {isAr ? 'حي الريان · مخرج 13–14' : 'Al-Rayyan · Exit 13–14'}
                </text>

                <circle cx="295" cy="128" r="10" fill="#064E3B" stroke="#34D399" strokeWidth="2.5" />
                <circle cx="295" cy="128" r="3" fill="#10B981" />
                <text x="295" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                  {isAr ? 'الخرج — المصنع' : 'Al-Kharj Plant'}
                </text>
                <text x="295" y="156" textAnchor="middle" fill="rgba(255,255,255,0.65)" fontSize="9.5">
                  {isAr ? 'المنطقة الصناعية · 20,000 م²' : 'Industrial Area · 20,000 m²'}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
