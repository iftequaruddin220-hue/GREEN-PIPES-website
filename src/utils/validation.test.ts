import test from 'node:test';
import assert from 'node:assert/strict';
import { generateReferenceId, hasFormErrors, validateInquiryForm } from './validation';

test('validateInquiryForm catches missing required fields in English', () => {
  const errors = validateInquiryForm(
    {
      mode: 'quote',
      fullName: 'A',
      companyName: '',
      email: 'invalid-email',
      phone: '123',
      city: '',
      productSystem: '',
      projectType: '',
      message: 'short',
    },
    'en'
  );
  assert.equal(hasFormErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.productSystem);
  assert.ok(errors.message);
});

test('validateInquiryForm passes valid quote submission', () => {
  const errors = validateInquiryForm(
    {
      mode: 'quote',
      fullName: 'Tariq Al-Mansoor',
      companyName: 'Riyadh Contracting',
      email: 'tariq@company.sa',
      phone: '+966 55 123 4567',
      city: 'Riyadh',
      productSystem: 'pprc',
      projectType: 'Commercial',
      message: 'Requesting quotation for residential tower PPR piping package.',
    },
    'en'
  );
  assert.equal(hasFormErrors(errors), false);
});

test('validateInquiryForm localizes errors in Arabic and allows general mode without product', () => {
  const errors = validateInquiryForm(
    {
      mode: 'general',
      fullName: 'محمد الحربي',
      companyName: '',
      email: 'bad',
      phone: '+966 11 249 4654',
      city: 'الرياض',
      productSystem: '',
      projectType: '',
      message: 'استفسار عن مواعيد التوريد الرسمية لمشروع جديد.',
    },
    'ar'
  );
  assert.equal(errors.productSystem, undefined);
  assert.match(errors.email ?? '', /بريد إلكتروني/);
});

test('generateReferenceId formats quote and general prefixes cleanly', () => {
  assert.equal(generateReferenceId('quote', 173500123456), 'GP-RFQ-123456');
  assert.equal(generateReferenceId('general', 173500654321), 'GP-INQ-654321');
});
