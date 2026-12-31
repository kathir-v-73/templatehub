import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiry } from './validateInquiry.js';

test('accepts a well-formed enquiry and trims values', () => {
  const r = validateInquiry({ name: '  Asha  ', email: 'asha@example.com', message: '  Please call me back soon.  ' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.value.name, 'Asha');
    assert.equal(r.value.message, 'Please call me back soon.');
    assert.equal(r.value.company, undefined);
  }
});

test('rejects bad email and short message with field errors', () => {
  const r = validateInquiry({ name: 'Asha', email: 'not-an-email', message: 'short' });
  assert.equal(r.ok, false);
  if (!r.ok) {
    assert.ok(r.errors.email);
    assert.ok(r.errors.message);
    assert.equal(r.errors.name, undefined);
  }
});

test('treats a non-object body as all fields missing', () => {
  const r = validateInquiry('nonsense');
  assert.equal(r.ok, false);
  if (!r.ok) assert.ok(r.errors.name && r.errors.email && r.errors.message);
});
