import { Check, Mail, MapPin, MessageSquare } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { isWhatsAppConfigured, SITE_CONFIG } from '../config/siteConfig';
import { REFERRAL_SERVICE_OPTIONS } from '../data/content';
import { ScrollReveal } from './MotionPrimitives';

interface ContactFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  budget: string;
  description: string;
}

const INITIAL_STATE: ContactFormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  country: 'India',
  service: '',
  budget: '',
  description: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.description.trim()) {
      setError('Please enter your name, email address, and a brief project description.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    const refId = `AATW-ENQ-${Date.now().toString().slice(-6)}`;

    try {
      const existing = JSON.parse(localStorage.getItem('aatw_enquiries') || '[]');
      localStorage.setItem(
        'aatw_enquiries',
        JSON.stringify(
          [{ refId, submittedAt: new Date().toISOString(), ...form }, ...existing].slice(0, 15),
        ),
      );
    } catch {
      // Ignore storage quota issues
    }

    setSubmittedRef(refId);
    setForm(INITIAL_STATE);
  };

  return (
    <section id="contact" className="ambient-light-mesh py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <ScrollReveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-cobalt-600">Contact Us</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              Start a conversation with our team.
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-[1.68] text-slate-600">
              Share your project goals, technical challenges, or AI product enquiries. We scope each
              engagement clearly before work begins.
            </p>

            <div className="mt-9 space-y-6 border-t border-slate-200 pt-7">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-semibold text-slate-500">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-0.5 block text-[15px] font-medium text-navy-950 hover:text-cobalt-600"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageSquare
                  className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[12.5px] font-semibold text-slate-500">WhatsApp Business</p>
                  <p className="mt-0.5 text-[15px] font-medium text-navy-950">
                    {isWhatsAppConfigured()
                      ? `+${SITE_CONFIG.whatsappNumber}`
                      : 'Configure your official business number'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-600" aria-hidden="true" />
                <div>
                  <p className="text-[12.5px] font-semibold text-slate-500">Headquarters</p>
                  <p className="mt-0.5 text-[15px] font-medium text-navy-950">
                    {SITE_CONFIG.location}
                  </p>
                  <p className="text-[13px] text-slate-500">{SITE_CONFIG.marketScope}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-surface rounded-2xl border p-6 sm:p-9">
              <h3 className="font-display text-[20px] font-bold tracking-[-0.015em] text-navy-950">
                Project Enquiry
              </h3>
              <p className="mt-1 text-[14px] text-slate-600">
                Tell us what you are planning to build and we will respond with next steps.
              </p>

              {submittedRef ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-[17px] font-bold text-emerald-950">
                        Enquiry recorded — {submittedRef}
                      </p>
                      <p className="mt-1 text-[14px] text-emerald-900/90">
                        Thank you for reaching out to {SITE_CONFIG.companyName}. Your project brief
                        has been saved locally in this preview. Connect a backend mail or CRM
                        endpoint when deploying to production.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="mt-4 text-[13px] font-semibold text-emerald-900 underline cursor-pointer"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cName" className="block text-[13px] font-semibold text-slate-800">
                        Full name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cName"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cCompany" className="block text-[13px] font-semibold text-slate-800">
                        Company / organization
                      </label>
                      <input
                        id="cCompany"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                        placeholder="Company name"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cEmail" className="block text-[13px] font-semibold text-slate-800">
                        Work email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="cEmail"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cPhone" className="block text-[13px] font-semibold text-slate-800">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="cPhone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cCountry" className="block text-[13px] font-semibold text-slate-800">
                        Country
                      </label>
                      <input
                        id="cCountry"
                        type="text"
                        value={form.country}
                        onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
                        placeholder="India"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="cBudget" className="block text-[13px] font-semibold text-slate-800">
                        Estimated budget
                      </label>
                      <select
                        id="cBudget"
                        value={form.budget}
                        onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      >
                        <option value="">Select range</option>
                        <option>Under ₹50,000</option>
                        <option>₹50,000 – ₹2,00,000</option>
                        <option>₹2,00,000 – ₹5,00,000</option>
                        <option>₹5,00,000+ / Enterprise</option>
                        <option>International / USD Scope</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="cService" className="block text-[13px] font-semibold text-slate-800">
                        Service or AI product
                      </label>
                      <select
                        id="cService"
                        value={form.service}
                        onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      >
                        <option value="">Select an area</option>
                        {REFERRAL_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                        <option value="AI Subscription Platform">AI Subscription Platform</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="cDesc" className="block text-[13px] font-semibold text-slate-800">
                        Project brief <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="cDesc"
                        rows={4}
                        required
                        value={form.description}
                        onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                        placeholder="Describe your objectives, desired features, and target timeline"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[14px] text-slate-900 outline-none focus:border-cobalt-600 focus:ring-2 focus:ring-cobalt-600/15"
                      />
                    </div>
                  </div>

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
                    className="btn-tactile mt-6 w-full rounded-lg bg-cobalt-600 px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(21,94,239,0.5)] hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 cursor-pointer"
                  >
                    Submit Project Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
