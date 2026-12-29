import { ArrowRight, Building2, Cpu, Globe2, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SmartImage } from './SmartImage';

interface HeroProps {
  onOpenEnquiry: (subject?: string) => void;
}

const CAPABILITY_SUMMARY = [
  { value: '16', label: 'Core Technology Services', meta: 'Cloud · Software · Growth', icon: Layers },
  { value: '16', label: 'AI & Automation Solutions', meta: 'ADITYA AI TECH WORLD', icon: Cpu },
  { value: '06', label: 'Ready AI Platforms', meta: 'Subscription-ready tools', icon: Building2 },
  { value: '10', label: 'Industries Supported', meta: 'India & Global Markets', icon: Globe2 },
] as const;

export function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 text-white"
    >
      {/* Subtle architectural hairline backdrop */}
      <div aria-hidden="true" className="architectural-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-18 lg:pb-20 lg:pt-22">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-5 text-[13px] font-medium tracking-[0.01em] text-slate-300">
              <span>{SITE_CONFIG.location}</span>
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              <span>Global Delivery</span>
              <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              <span>AI Division: {SITE_CONFIG.aiDivisionName}</span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Your complete technology and digital growth partner.
            </h1>

            <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.68] text-slate-300 sm:text-[17px]">
              From cloud infrastructure and custom software engineering to enterprise AI automation
              and digital marketing, ADITYA AI TECH WORLD plans, builds, and supports practical
              technology for startups, growing businesses, and international enterprises.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Free Technology Consultation')}
                className="inline-flex items-center justify-center rounded-lg border border-slate-600/80 bg-transparent px-6 py-3.5 text-[14px] font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-300 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                Schedule Free Consultation
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Corporate Photography Frame */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-white/15 bg-navy-900">
              <SmartImage
                src="/src/assets/images/hero_enterprise_tech_1798464701098.jpg"
                alt="Modern glass-walled international technology headquarters of ADITYA AI TECH WORLD at dusk"
                loading="eager"
                wrapperClassName="h-full min-h-[300px] w-full"
                className="h-full w-full object-cover"
                fallbackLabel="ADITYA AI TECH WORLD Global Engineering Hub"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[12px] font-medium text-blue-300">
                    {SITE_CONFIG.tagline}
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-white">
                    Cloud, Software, AI &amp; Digital Engineering
                  </p>
                </div>
                <span className="hidden font-mono text-[12px] text-slate-300 tabular-nums sm:inline">
                  EST. CHENNAI
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column capability strip directly below the hero split */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-9 lg:grid-cols-4">
          {CAPABILITY_SUMMARY.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-3.5">
                <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-navy-900 text-blue-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] text-white tabular-nums sm:text-[30px]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-slate-100">{item.label}</p>
                  <p className="mt-0.5 text-[12px] text-slate-400">{item.meta}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
