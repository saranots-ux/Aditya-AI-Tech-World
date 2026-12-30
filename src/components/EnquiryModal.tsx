import { Check, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

interface EnquiryModalProps {
  open: boolean;
  subject: string;
  onClose: () => void;
}

export function EnquiryModal({ open, subject, onClose }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmittedRef(null);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const refId = `AATW-QTE-${Date.now().toString().slice(-6)}`;

    try {
      const existing = JSON.parse(localStorage.getItem('aatw_enquiries') || '[]');
      localStorage.setItem(
        'aatw_enquiries',
        JSON.stringify(
          [
            {
              refId,
              submittedAt: new Date().toISOString(),
              subject,
              name: name.trim(),
              email: email.trim(),
              phone: phone.trim(),
              message: message.trim(),
            },
            ...existing,
          ].slice(0, 15),
        ),
      );
    } catch {
      // Ignore storage quota issues
    }

    setSubmittedRef(refId);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_28px_70px_-20px_rgba(6,18,36,0.45)] backdrop-blur-xl sm:p-8">
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-[12px] font-semibold text-cobalt-600">{SITE_CONFIG.companyName}</p>
        <h3
          id="enquiry-modal-title"
          className="mt-1 pr-8 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-navy-950"
        >
          Request a Quote or Demo
        </h3>
        <p className="mt-1.5 text-[13.5px] text-slate-600">
          Topic: <span className="font-semibold text-navy-950">{subject}</span>
        </p>

        {submittedRef ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <div className="flex items-start gap-3">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <div>
                <p className="font-semibold text-emerald-950">
                  Request logged ({submittedRef})
                </p>
                <p className="mt-1 text-[13.5px] text-emerald-900">
                  Your request has been saved for follow-up. Close this dialog to continue browsing
                  our capabilities.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 rounded-lg bg-navy-950 px-4 py-2 text-[13px] font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="mName" className="block text-[13px] font-semibold text-slate-800">
                Full name <span className="text-red-600">*</span>
              </label>
              <input
                id="mName"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mEmail" className="block text-[13px] font-semibold text-slate-800">
                  Work email <span className="text-red-600">*</span>
                </label>
                <input
                  id="mEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                />
              </div>

              <div>
                <label htmlFor="mPhone" className="block text-[13px] font-semibold text-slate-800">
                  Phone / WhatsApp
                </label>
                <input
                  id="mPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mMsg" className="block text-[13px] font-semibold text-slate-800">
                Brief notes
              </label>
              <textarea
                id="mMsg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share team size, timeline, or key goals"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
              />
            </div>

            {error && (
              <p role="alert" className="text-[13px] font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-cobalt-600 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-cobalt-700 cursor-pointer"
            >
              Send Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
