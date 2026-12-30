import { Check, Copy, ExternalLink, Handshake, MessageCircle } from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import {
  buildWhatsAppHref,
  isWhatsAppConfigured,
  SITE_CONFIG,
} from '../config/siteConfig';
import { REFERRAL_SERVICE_OPTIONS } from '../data/content';
import { KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';

interface ReferralFormState {
  refName: string;
  refMobile: string;
  refEmail: string;
  refCity: string;
  custName: string;
  custMobile: string;
  service: string;
  details: string;
  agree: boolean;
}

interface SavedReferral {
  referenceId: string;
  submittedAt: string;
  message: string;
  service: string;
  custName: string;
}

const INITIAL_FORM: ReferralFormState = {
  refName: '',
  refMobile: '',
  refEmail: '',
  refCity: '',
  custName: '',
  custMobile: '',
  service: '',
  details: '',
  agree: false,
};

const ESTIMATE_PRESETS = [25000, 75000, 150000, 500000] as const;

export function ReferralSection() {
  const [form, setForm] = useState<ReferralFormState>(INITIAL_FORM);
  const [estimateValue, setEstimateValue] = useState<number>(75000);
  const [error, setError] = useState<string>('');
  const [receipt, setReceipt] = useState<SavedReferral | null>(null);
  const [copied, setCopied] = useState(false);

  const estimatedCommission = useMemo(
    () => Math.round((estimateValue * SITE_CONFIG.commissionRate) / 100),
    [estimateValue],
  );

  const whatsappReady = isWhatsAppConfigured();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!form.refName.trim() || !form.refMobile.trim()) {
      setError('Please enter your full name and mobile or WhatsApp number.');
      return;
    }

    const phoneDigits = (value: string) => value.replace(/\D/g, '').length;
    if (phoneDigits(form.refMobile) < 8) {
      setError('Please enter a valid referrer phone number.');
      return;
    }

    if (form.refEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.refEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.custName.trim() || !form.custMobile.trim()) {
      setError('Please enter the referred customer name and mobile number.');
      return;
    }

    if (phoneDigits(form.custMobile) < 8) {
      setError('Please enter a valid referred customer phone number.');
      return;
    }

    if (!form.service) {
      setError('Please select the service the customer is interested in.');
      return;
    }

    if (!form.agree) {
      setError('Please confirm permission and accept the referral terms and privacy policy.');
      return;
    }

    const referenceId = `AATW-REF-${Date.now().toString().slice(-6)}`;
    const message = [
      `${SITE_CONFIG.companyName.toUpperCase()} — NEW REFERRAL REGISTRATION`,
      `Reference ID: ${referenceId}`,
      '',
      'REFERRER DETAILS',
      `Name: ${form.refName.trim()}`,
      `Mobile: ${form.refMobile.trim()}`,
      `Email: ${form.refEmail.trim() || 'Not provided'}`,
      `City: ${form.refCity.trim() || 'Not provided'}`,
      '',
      'REFERRED CUSTOMER',
      `Customer name: ${form.custName.trim()}`,
      `Customer mobile: ${form.custMobile.trim()}`,
      `Interested service: ${form.service}`,
      `Additional details: ${form.details.trim() || 'None'}`,
      '',
      `Referral commission: ${SITE_CONFIG.commissionRate}% on eligible completed service purchases.`,
      'Consent: Accepted',
    ].join('\n');

    const record: SavedReferral = {
      referenceId,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      message,
      service: form.service,
      custName: form.custName.trim(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('aatw_referrals') || '[]');
      localStorage.setItem('aatw_referrals', JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota issues
    }

    setReceipt(record);
    setCopied(false);
    setForm(INITIAL_FORM);
  };

  const handleCopyMessage = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="refer" className="ambient-white-mesh border-b border-slate-200/80 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Partner Banner + Commission Estimator */}
        <ScrollReveal>
          <div
            onPointerMove={handleSpotlightMove}
            className="bento-card bento-card-dark glass-dark-solid grid grid-cols-1 gap-8 rounded-2xl border p-8 text-white lg:grid-cols-12 lg:items-center sm:p-10"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[12.5px] font-medium text-amber-400">
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Partner Program</span>
              </div>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.5vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                <KineticLine>Refer &amp; earn</KineticLine>{' '}
                <KineticLine delayMs={90} className="text-amber-400">
                  {SITE_CONFIG.commissionRate}% commission.
                </KineticLine>
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-slate-300">
                Introduce a business to {SITE_CONFIG.companyName} or {SITE_CONFIG.aiDivisionName} and
                earn {SITE_CONFIG.commissionRate}% on eligible completed service purchases. Register
                your referral below and share the summary directly with our partner desk.
              </p>
              <a
                href="#refForm"
                className="btn-tactile mt-6 inline-flex items-center justify-center rounded-lg bg-amber-accent px-5 py-3 text-[14px] font-semibold text-white whitespace-nowrap shadow-[0_8px_22px_-8px_rgba(224,122,22,0.55)] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Register a Referral
              </a>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-md lg:col-span-5">
              <p className="text-[12px] font-medium text-slate-300">
                Illustrative Commission Estimator
              </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {ESTIMATE_PRESETS.map((amount) => {
                const active = estimateValue === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setEstimateValue(amount)}
                    className={`rounded-md px-3 py-1.5 font-mono text-[12px] tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-cobalt-600 text-white'
                        : 'border border-white/15 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    ₹{amount.toLocaleString('en-IN')}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
              <span className="text-[13px] text-slate-300">Estimated partner payout</span>
              <span className="font-mono text-[26px] font-semibold text-white tabular-nums">
                ₹{estimatedCommission.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="mt-2 text-[11.5px] leading-[1.5] text-slate-400">
              Based on {SITE_CONFIG.commissionRate}% of eligible pre-GST service value upon receipt
              of full payment.
            </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Referral Registration Form */}
        <ScrollReveal delayMs={80}>
          <div
            id="refForm"
            className="glass-surface mx-auto mt-10 max-w-4xl rounded-2xl border p-6 sm:p-10"
          >
          <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-navy-950">
            Referral Partner Registration
          </h3>
          <p className="mt-1.5 text-[14.5px] text-slate-600">
            Provide your contact details along with the prospective customer&apos;s enquiry brief.
          </p>

          {receipt ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
              <div className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[17px] font-bold text-emerald-950">
                    Referral registered — {receipt.referenceId}
                  </p>
                  <p className="mt-1 text-[13.5px] text-emerald-900/90">
                    Saved locally on {receipt.submittedAt} for {receipt.custName} ({receipt.service}
                    ).
                  </p>

                  <pre className="mt-4 overflow-x-auto rounded-lg border border-emerald-200 bg-white p-4 font-mono text-[12px] leading-[1.55] text-slate-800 whitespace-pre-wrap">
                    {receipt.message}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Summary Copied' : 'Copy WhatsApp Summary'}
                    </button>

                    {whatsappReady ? (
                      <a
                        href={buildWhatsAppHref(receipt.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-800"
                      >
                        Send via WhatsApp
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-[12.5px] text-emerald-900">
                        Configure your official WhatsApp number in{' '}
                        <span className="font-mono">src/config/siteConfig.ts</span> to enable direct
                        WhatsApp handoff.
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-lg px-3 py-2 text-[13px] font-semibold text-emerald-900 hover:underline cursor-pointer"
                    >
                      Register another referral
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="refName" className="block text-[13px] font-semibold text-slate-800">
                    Your full name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="refName"
                    type="text"
                    required
                    value={form.refName}
                    onChange={(e) => setForm((prev) => ({ ...prev, refName: e.target.value }))}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="refMobile" className="block text-[13px] font-semibold text-slate-800">
                    Your mobile / WhatsApp <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="refMobile"
                    type="tel"
                    required
                    value={form.refMobile}
                    onChange={(e) => setForm((prev) => ({ ...prev, refMobile: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="refEmail" className="block text-[13px] font-semibold text-slate-800">
                    Your email
                  </label>
                  <input
                    id="refEmail"
                    type="email"
                    value={form.refEmail}
                    onChange={(e) => setForm((prev) => ({ ...prev, refEmail: e.target.value }))}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="refCity" className="block text-[13px] font-semibold text-slate-800">
                    Your city
                  </label>
                  <input
                    id="refCity"
                    type="text"
                    value={form.refCity}
                    onChange={(e) => setForm((prev) => ({ ...prev, refCity: e.target.value }))}
                    placeholder="Chennai"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="custName" className="block text-[13px] font-semibold text-slate-800">
                    Referred customer name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="custName"
                    type="text"
                    required
                    value={form.custName}
                    onChange={(e) => setForm((prev) => ({ ...prev, custName: e.target.value }))}
                    placeholder="Customer or contact name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div>
                  <label htmlFor="custMobile" className="block text-[13px] font-semibold text-slate-800">
                    Customer mobile <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="custMobile"
                    type="tel"
                    required
                    value={form.custMobile}
                    onChange={(e) => setForm((prev) => ({ ...prev, custMobile: e.target.value }))}
                    placeholder="Customer phone number"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="refService" className="block text-[13px] font-semibold text-slate-800">
                    Interested service <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="refService"
                    required
                    value={form.service}
                    onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  >
                    <option value="">Select a service</option>
                    {REFERRAL_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="refDetails" className="block text-[13px] font-semibold text-slate-800">
                    Additional details
                  </label>
                  <textarea
                    id="refDetails"
                    rows={3}
                    value={form.details}
                    onChange={(e) => setForm((prev) => ({ ...prev, details: e.target.value }))}
                    placeholder="Briefly describe the customer's requirement or timeline"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none transition-colors focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                  />
                </div>
              </div>

              <label className="mt-5 flex items-start gap-3 text-[13px] leading-[1.55] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={(e) => setForm((prev) => ({ ...prev, agree: e.target.checked }))}
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-cobalt-600"
                />
                <span>
                  I confirm that the details provided are accurate, I have permission to share the
                  customer&apos;s contact details, and I agree to the referral terms and privacy
                  policy.
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-800"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="btn-tactile mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(4,120,87,0.45)] hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Submit Referral &amp; Prepare WhatsApp Summary
              </button>

              <p className="mt-4 text-[12px] leading-[1.6] text-slate-500">
                Commission is subject to eligibility, successful customer conversion, and receipt of
                full payment. GST, refunds, cancellations, and separately charged third-party costs
                are excluded. Full referral terms and payout conditions apply before partner
                enrolment.
              </p>
            </form>
          )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
