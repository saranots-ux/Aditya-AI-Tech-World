import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { ScrollProgressBar } from './MotionPrimitives';

interface NavbarProps {
  onOpenEnquiry: (subject?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'AI Solutions', href: '#ai' },
  { label: 'Products', href: '#products' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Partner', href: '#refer' },
] as const;

export function Navbar({ onOpenEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 h-[72px] w-full border-b transition-all duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-[0_8px_28px_-14px_rgba(6,18,36,0.16)]'
          : 'border-slate-200/75 bg-white/92'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single clean text wordmark */}
        <a
          href="#home"
          className="font-display text-[17px] font-bold tracking-[-0.02em] text-navy-950 whitespace-nowrap shrink-0 transition-colors hover:text-cobalt-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 rounded-sm"
        >
          {SITE_CONFIG.companyName}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-cobalt-600 transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquiry('General Project Consultation')}
            className="btn-tactile hidden md:inline-flex items-center justify-center rounded-lg bg-cobalt-600 px-4 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_6px_18px_-6px_rgba(21,94,239,0.5)] hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked progress hairline */}
      <ScrollProgressBar />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white/98 px-5 pb-6 pt-3 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-slate-100">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-medium text-slate-700 transition-colors hover:text-cobalt-600"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[15px] font-medium text-slate-700 transition-colors hover:text-cobalt-600"
            >
              Contact Us
            </a>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnquiry('General Project Consultation');
            }}
            className="btn-tactile mt-4 w-full rounded-lg bg-cobalt-600 px-5 py-3 text-[14px] font-semibold text-white hover:bg-cobalt-700 cursor-pointer"
          >
            Request Quote
          </button>
        </div>
      )}
    </header>
  );
}

