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
      : 'Please enter a valid email address.';
  }

  if (data.phone.trim().length > 0) {
    const digits = data.phone.match(PHONE_DIGIT_PATTERN)?.length ?? 0;
    if (digits < 8 || digits > 15) {
      errors.phone = isAr
        ? 'يرجى إدخال رقم هاتف صحيح (من 8 إلى 15 رقماً).'
        : 'Please enter a valid phone number (8 to 15 digits).';
    }
  }

  if (data.message.trim().length < 10) {
    errors.message = isAr
      ? 'يرجى كتابة رسالتك أو استفسارك العام (10 أحرف على الأقل).'
      : 'Please enter your general enquiry message (at least 10 characters).';
  }

  return errors;
}

export function hasFormErrors(errors: InquiryFormErrors): boolean {
  return Object.values(errors).some((value) => Boolean(value));
}

export function generateReferenceId(timestamp = Date.now()): string {
  const suffix = String(timestamp).slice(-6);
  return `GP-INQ-${suffix}`;
}
