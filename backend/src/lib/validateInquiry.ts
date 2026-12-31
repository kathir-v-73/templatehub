export interface InquiryInput {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; value: InquiryInput }
  | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

/** Validates the public contact form. Returns trimmed values or field errors. */
export function validateInquiry(body: unknown): ValidationResult {
  const data = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = str(data.name);
  const email = str(data.email);
  const company = str(data.company);
  const message = str(data.message);

  if (name.length < 2 || name.length > 100) errors.name = 'Name must be 2–100 characters';
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = 'A valid email is required';
  if (company.length > 120) errors.company = 'Company must be at most 120 characters';
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be 10–2000 characters';
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, value: { name, email, company: company || undefined, message } };
}
