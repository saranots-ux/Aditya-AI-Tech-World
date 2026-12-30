import { X } from 'lucide-react';
import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  doc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/65 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_28px_70px_-20px_rgba(6,18,36,0.45)] backdrop-blur-xl sm:p-8">
        <button
          type="button"
          aria-label="Close document"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h3
          id="legal-modal-title"
          className="pr-8 font-display text-[22px] font-bold tracking-[-0.02em] text-navy-950"
        >
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h3>
        <p className="mt-1 text-[13px] text-slate-500">
          {SITE_CONFIG.companyName} · {SITE_CONFIG.aiDivisionName}
        </p>

        <div className="mt-5 space-y-4 text-[14px] leading-[1.68] text-slate-700">
          {isPrivacy ? (
            <>
              <p>
                Information submitted through enquiry or referral forms on this website is used
                solely to respond to service requests, prepare project proposals, and coordinate
                approved partner referrals.
              </p>
              <p>
                When submitting a referral, partners confirm they have obtained permission from the
                prospective customer before sharing contact details.
              </p>
              <p>
                Replace this notice with your organization&apos;s formal legal privacy policy prior
                to connecting production backend services or processing payments.
              </p>
            </>
          ) : (
            <>
              <p>
                All subscription figures and commission examples displayed on this website are
                illustrative planning estimates and do not constitute a binding commercial offer.
              </p>
              <p>
                Final pricing, project milestones, fair-use AI limits, GST, third-party cloud or
                telephony charges, cancellation terms, and support SLAs are governed by the executed
                service agreement.
              </p>
              <p>
                Referral commissions of {SITE_CONFIG.commissionRate}% apply strictly to eligible
                completed service purchases following receipt of full payment, excluding taxes,
                refunds, cancellations, and pass-through third-party costs.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-lg bg-navy-950 px-5 py-2.5 text-[13px] font-semibold text-white cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
