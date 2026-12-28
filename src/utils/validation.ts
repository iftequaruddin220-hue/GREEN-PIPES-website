import { InquiryFormData, InquiryFormErrors, Language } from '../types/site';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_PATTERN = /\d/g;

export function validateInquiryForm(data: InquiryFormData, lang: Language): InquiryFormErrors {
  const errors: InquiryFormErrors = {};
  const isAr = lang === 'ar';

  if (data.fullName.trim().length < 2) {
    errors.fullName = isAr
      ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
      : 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = isAr
      ? 'يرجى إدخال بريد إلكتروني صحيح.'
      : 'Please enter a valid business or personal email address.';
  }

  const digits = data.phone.match(PHONE_DIGIT_PATTERN)?.length ?? 0;
  if (digits < 8 || digits > 15) {
    errors.phone = isAr
      ? 'يرجى إدخال رقم هاتف صحيح (من 8 إلى 15 رقماً).'
      : 'Please enter a valid phone number (8 to 15 digits).';
  }

  if (data.mode === 'quote' && !data.productSystem.trim()) {
    errors.productSystem = isAr
      ? 'يرجى اختيار نظام الأنابيب المطلوب.'
      : 'Please select a piping system for your quotation request.';
  }

  if (data.message.trim().length < 10) {
    errors.message = isAr
      ? 'يرجى كتابة نبذة عن المشروع أو الاستفسار (10 أحرف على الأقل).'
      : 'Please provide brief project details or inquiry notes (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: InquiryFormErrors): boolean {
  return Object.values(errors).some((value) => Boolean(value));
}

export function generateReferenceId(mode: 'quote' | 'general', timestamp = Date.now()): string {
  const prefix = mode === 'quote' ? 'GP-RFQ' : 'GP-INQ';
  const suffix = String(timestamp).slice(-6);
  return `${prefix}-${suffix}`;
}
