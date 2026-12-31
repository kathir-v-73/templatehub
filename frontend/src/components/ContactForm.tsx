import React, { useState } from 'react';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:4000/api';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success'; reference: string }
  | { kind: 'error'; message: string; fields?: Record<string, string> };

const inputClass =
  'w-full rounded-xl border border-[#1B1934]/15 dark:border-white/15 bg-[#F6F3EC] dark:bg-[#0F0D22] px-3 py-2.5 text-sm text-[#1B1934] dark:text-[#F6F3EC] focus:outline-none focus:ring-2 focus:ring-[#FF5F2E]';

export const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get('name') ?? ''),
      email: String(form.get('email') ?? ''),
      company: String(form.get('company') ?? ''),
      message: String(form.get('message') ?? ''),
    };

    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(`${API_BASE}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201) {
        e.currentTarget.reset();
        setStatus({ kind: 'success', reference: data.reference });
      } else if (res.status === 422) {
        setStatus({ kind: 'error', message: 'Please correct the highlighted fields.', fields: data.details });
      } else {
        setStatus({ kind: 'error', message: data.error ?? 'Something went wrong. Please try again.' });
      }
    } catch {
      setStatus({ kind: 'error', message: 'Could not reach the server. Please try again later.' });
    }
  };

  const fieldError = (name: string) =>
    status.kind === 'error' && status.fields?.[name] ? (
      <p className="mt-1 text-xs text-red-600">{status.fields[name]}</p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block text-sm font-semibold text-[#1B1934] dark:text-[#F6F3EC]">
          Name
          <input name="name" className={`${inputClass} mt-1`} autoComplete="name" required />
          {fieldError('name')}
        </label>
        <label className="block text-sm font-semibold text-[#1B1934] dark:text-[#F6F3EC]">
          Work email
          <input name="email" type="email" className={`${inputClass} mt-1`} autoComplete="email" required />
          {fieldError('email')}
        </label>
      </div>
      <label className="block text-sm font-semibold text-[#1B1934] dark:text-[#F6F3EC]">
        Company <span className="font-normal text-[#5F5C72] dark:text-[#C9C6D8]">(optional)</span>
        <input name="company" className={`${inputClass} mt-1`} autoComplete="organization" />
        {fieldError('company')}
      </label>
      <label className="block text-sm font-semibold text-[#1B1934] dark:text-[#F6F3EC]">
        How can we help?
        <textarea name="message" rows={4} className={`${inputClass} mt-1`} required />
        {fieldError('message')}
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="px-5 py-3 rounded-xl bg-[#FF5F2E] text-white font-bold text-sm hover:opacity-90 disabled:opacity-60"
        >
          {status.kind === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
        {status.kind === 'success' && (
          <p role="status" className="text-sm text-green-700 dark:text-green-400">
            Thank you. Your reference is <strong>{status.reference}</strong>.
          </p>
        )}
        {status.kind === 'error' && (
          <p role="alert" className="text-sm text-red-600">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
};
