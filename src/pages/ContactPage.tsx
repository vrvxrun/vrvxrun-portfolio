import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import type { ContactSubmission } from '../types/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { safeReadStorage, safeRemoveStorage, safeWriteStorage } from '../hooks/useLocalStorage';
import { usePreferences } from '../hooks/usePreferences';

interface FormState {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
}

const INQUIRY_TYPES = [
  'Employment Opportunity',
  'Product Collaboration',
  'Data / Finance Systems',
  'UI / Brand Design Project',
  'General Inquiry',
];

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
};

const STORAGE_KEY = 'vv_contact_submissions';

export const ContactPage: React.FC = () => {
  useDocumentTitle(
    'Contact — Varun Verma | Start a Conversation',
    'Get in touch with Varun Verma for employment opportunities, digital product collaborations, AI workflows, and analytical systems.'
  );

  const { effectiveProfile, setAdminOpen, showToast } = usePreferences();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    kind: 'idle' | 'success-remote' | 'success-local' | 'error';
    text: string;
    latest?: ContactSubmission;
  }>({ kind: 'idle', text: '' });
  const [savedMessages, setSavedMessages] = useState<ContactSubmission[]>(() =>
    safeReadStorage<ContactSubmission[]>(STORAGE_KEY, [])
  );

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '';

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a brief subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please include at least 15 characters in your message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setStatus({ kind: 'idle', text: '' });

    const entry: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      inquiryType: form.inquiryType,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
      deliveryMode: endpoint ? 'remote' : 'local',
    };

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(entry),
        });
        if (!res.ok) {
          throw new Error(`Endpoint responded with status ${res.status}`);
        }
        setStatus({
          kind: 'success-remote',
          text: 'Your inquiry was submitted successfully to the configured contact endpoint.',
          latest: entry,
        });
        showToast('Inquiry submitted', 'success');
      } else {
        const nextList = [entry, ...savedMessages];
        safeWriteStorage(STORAGE_KEY, nextList);
        setSavedMessages(nextList);
        setStatus({
          kind: 'success-local',
          text: 'No remote email endpoint (VITE_CONTACT_ENDPOINT) is configured yet, so your message was saved locally in this browser as a preview — no email was sent.',
          latest: entry,
        });
        showToast('Saved locally (no email endpoint configured)', 'warning');
      }
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus({
        kind: 'error',
        text: `Submission failed: ${(err as Error)?.message || 'Unable to reach contact endpoint.'}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const clearSaved = () => {
    safeRemoveStorage(STORAGE_KEY);
    setSavedMessages([]);
    showToast('Cleared locally saved message previews', 'info');
  };

  const socialChannels = [
    {
      label: 'Email',
      value: effectiveProfile.email,
      href: effectiveProfile.email ? `mailto:${effectiveProfile.email}` : '',
      placeholder: 'Configure verified email',
    },
    {
      label: 'LinkedIn',
      value: effectiveProfile.linkedinUrl,
      href: effectiveProfile.linkedinUrl,
      placeholder: 'Add LinkedIn profile URL',
    },
    {
      label: 'GitHub',
      value: effectiveProfile.githubUrl,
      href: effectiveProfile.githubUrl,
      placeholder: 'Add GitHub profile URL',
    },
    {
      label: 'Instagram',
      value: effectiveProfile.instagramUrl,
      href: effectiveProfile.instagramUrl,
      placeholder: 'Add Instagram profile URL',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-16">
      <div className="mb-12">
        <p className="font-mono-meta text-xs mb-3" style={{ color: 'var(--accent)' }}>
          Page 07 / Studio Correspondence
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-semibold leading-[0.98] tracking-tight mb-5 max-w-4xl">
          Let’s build something structured &amp; memorable.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          Reach out for software roles, AI automation ideas, financial reporting systems, or thoughtful product design collaborations.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Editable Channels & Location */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="surface-card p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono-meta text-[10px] mb-2" style={{ color: 'var(--muted)' }}>
                Location &amp; Base
              </p>
              <p className="font-display text-xl font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                {PROFILE_DATA.location}
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                {PROFILE_DATA.availabilityNote}
              </p>
            </div>

            <div className="pt-5 border-t hairline-border">
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                  Direct Channels (Editable)
                </p>
                <button
                  type="button"
                  onClick={() => setAdminOpen(true)}
                  className="inline-flex items-center gap-1 font-mono-meta text-[9px] px-2 py-1 border hairline-border cursor-pointer hover:opacity-80"
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  Edit
                </button>
              </div>

              <ul className="divide-y hairline-border">
                {socialChannels.map((ch) => (
                  <li key={ch.label} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono-meta text-[10px]" style={{ color: 'var(--muted)' }}>
                        {ch.label}
                      </p>
                      {ch.href ? (
                        <a
                          href={ch.href}
                          target={ch.label === 'Email' ? undefined : '_blank'}
                          rel={ch.label === 'Email' ? undefined : 'noopener noreferrer'}
                          className="text-sm font-medium inline-flex items-center gap-1 hover:underline break-all"
                        >
                          {ch.value}
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAdminOpen(true)}
                          className="text-xs cursor-pointer hover:underline"
                          style={{ color: 'var(--muted)' }}
                        >
                          {ch.placeholder}
                        </button>
                      )}
                    </div>
                    <Mail className="w-4 h-4 shrink-0 opacity-30" />
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="p-4 border hairline-border text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--surface-2)', color: 'var(--muted)' }}
            >
              <p className="font-mono-meta text-[9px] mb-1" style={{ color: 'var(--text)' }}>
                Delivery Mode
              </p>
              {endpoint ? (
                <span>Connected to live endpoint via <code>VITE_CONTACT_ENDPOINT</code>.</span>
              ) : (
                <span>
                  Local preview fallback active. Set <code>VITE_CONTACT_ENDPOINT</code> in{' '}
                  <code>.env</code> to connect Formspree, Resend, or a custom API endpoint.
                </span>
              )}
            </div>
          </div>

          {/* Local saved messages preview */}
          {savedMessages.length > 0 && (
            <div className="surface-panel p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono-meta text-[10px]" style={{ color: 'var(--accent)' }}>
                  Saved Locally ({savedMessages.length})
                </p>
                <button
                  type="button"
                  onClick={clearSaved}
                  className="inline-flex items-center gap-1 font-mono-meta text-[9px] cursor-pointer hover:underline"
                  style={{ color: 'var(--muted)' }}
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {savedMessages.map((m) => (
                  <div
                    key={m.id}
                    className="p-3 border hairline-border text-xs"
                    style={{ backgroundColor: 'var(--surface)' }}
                  >
                    <p className="font-semibold">{m.subject}</p>
                    <p className="font-mono text-[10px] mb-1" style={{ color: 'var(--muted)' }}>
                      {m.name} · {m.email} · {m.inquiryType}
                    </p>
                    <p className="leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {m.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Right: Validated Form */}
        <section className="lg:col-span-7 surface-card p-6 sm:p-8 lg:p-10">
          <h2 className="font-display text-2xl font-semibold mb-2">Send an inquiry</h2>
          <p className="text-sm mb-7" style={{ color: 'var(--muted)' }}>
            All fields marked with * are required.
          </p>

          {status.kind !== 'idle' && (
            <div
              role="status"
              aria-live="polite"
              className="mb-6 p-4 border flex items-start gap-3 text-sm"
              style={{
                borderColor:
                  status.kind === 'error'
                    ? '#DC2626'
                    : status.kind === 'success-local'
                    ? 'var(--accent)'
                    : 'var(--secondary)',
                backgroundColor: 'var(--surface-2)',
              }}
            >
              {status.kind === 'error' ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              ) : (
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{
                    color: status.kind === 'success-local' ? 'var(--accent)' : 'var(--secondary)',
                  }}
                />
              )}
              <div>
                <p className="leading-relaxed">{status.text}</p>
                {status.latest && status.kind === 'success-local' && (
                  <p className="font-mono text-[11px] mt-2" style={{ color: 'var(--muted)' }}>
                    Preview: “{status.latest.subject}” from {status.latest.name} ({status.latest.email})
                  </p>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="c-name" className="block font-mono-meta text-[10px] mb-1.5">
                  Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'c-name-err' : undefined}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent"
                  style={{ borderColor: errors.name ? '#DC2626' : 'var(--border-strong)' }}
                />
                {errors.name && (
                  <p id="c-name-err" className="text-xs mt-1 text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="c-email" className="block font-mono-meta text-[10px] mb-1.5">
                  Email *
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'c-email-err' : undefined}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent"
                  style={{ borderColor: errors.email ? '#DC2626' : 'var(--border-strong)' }}
                />
                {errors.email && (
                  <p id="c-email-err" className="text-xs mt-1 text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="c-subject" className="block font-mono-meta text-[10px] mb-1.5">
                  Subject *
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'c-subject-err' : undefined}
                  placeholder="Brief topic of your message"
                  className="w-full px-3.5 py-2.5 text-sm border bg-transparent"
                  style={{ borderColor: errors.subject ? '#DC2626' : 'var(--border-strong)' }}
                />
                {errors.subject && (
                  <p id="c-subject-err" className="text-xs mt-1 text-red-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="c-type" className="block font-mono-meta text-[10px] mb-1.5">
                  Inquiry Type *
                </label>
                <select
                  id="c-type"
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--text)',
                  }}
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="c-message" className="block font-mono-meta text-[10px] mb-1.5">
                Message *
              </label>
              <textarea
                id="c-message"
                rows={6}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'c-message-err' : undefined}
                placeholder="Share context about the role, project, system, or collaboration idea…"
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent resize-y"
                style={{ borderColor: errors.message ? '#DC2626' : 'var(--border-strong)' }}
              />
              {errors.message && (
                <p id="c-message-err" className="text-xs mt-1 text-red-600">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium cursor-pointer disabled:opacity-60 transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {endpoint ? 'Send Inquiry' : 'Save Message Preview'}
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
