import { SITE_CONFIG } from '../config/siteConfig';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-10 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-[19px] font-bold tracking-[-0.02em] text-white"
            >
              {SITE_CONFIG.companyName}
            </a>
            <p className="mt-1.5 text-[12px] font-medium text-slate-400">
              {SITE_CONFIG.aiDivisionName} · {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.65] text-slate-400">
              Complete technology, artificial intelligence, software engineering, cloud
              infrastructure, and digital growth services for businesses across India and
              international markets.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[13px] font-semibold text-white">Capabilities</h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-400">
              <li><a href="#about" className="transition-colors hover:text-white">About Us</a></li>
              <li><a href="#services" className="transition-colors hover:text-white">Services</a></li>
              <li><a href="#ai" className="transition-colors hover:text-white">AI Solutions</a></li>
              <li><a href="#products" className="transition-colors hover:text-white">Products</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-400">
              <li><a href="#industries" className="transition-colors hover:text-white">Industries</a></li>
              <li><a href="#portfolio" className="transition-colors hover:text-white">Portfolio</a></li>
              <li><a href="#refer" className="transition-colors hover:text-white">Refer &amp; Earn 20%</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-slate-400">
              <li><a href="#contact" className="transition-colors hover:text-white">Enquiry Form</a></li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="transition-colors hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="text-slate-400">Chennai, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[12.5px] text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
