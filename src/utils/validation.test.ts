import test from 'node:test';
import assert from 'node:assert/strict';
import { generateReferenceId, hasFormErrors, validateInquiryForm } from './validation';

test('validateInquiryForm catches missing required fields in English', () => {
  const errors = validateInquiryForm(
    {
      fullName: 'A',
      email: 'invalid-email',
      phone: '123',
      message: 'short',
    },
    'en'
  );
  assert.equal(hasFormErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.message);
});

test('validateInquiryForm passes valid general enquiry submission with and without optional phone', () => {
  const withPhone = validateInquiryForm(
    {
      fullName: 'Tariq Al-Mansoor',
      email: 'tariq@company.sa',
      phone: '+966 55 123 4567',
      message: 'General enquiry regarding product documentation and factory location.',
    },
    'en'
  );
  assert.equal(hasFormErrors(withPhone), false);

  const withoutPhone = validateInquiryForm(
    {
      fullName: 'Tariq Al-Mansoor',
      email: 'tariq@company.sa',
      phone: '',
      message: 'General enquiry regarding product documentation and factory location.',
    },
    'en'
  );
  assert.equal(hasFormErrors(withoutPhone), false);
});

test('validateInquiryForm localizes errors in Arabic and rejects invalid non-empty phone', () => {
  const errors = validateInquiryForm(
    {
      fullName: 'محمد الحربي',
      email: 'bad',
      phone: '12',
      message: 'استفسار عام عن أوقات العمل وموقع المقر الرئيسي.',
    },
    'ar'
  );
  assert.match(errors.email ?? '', /بريد إلكتروني/);
  assert.ok(errors.phone);
});

test('generateReferenceId formats general enquiry reference cleanly', () => {
  assert.equal(generateReferenceId(173500654321), 'GP-INQ-654321');
});
