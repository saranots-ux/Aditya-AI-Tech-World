import { Compass, Cpu, Headphones, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SmartImage } from './SmartImage';

const PRINCIPLES = [
  { label: 'AI-first engineering', icon: Cpu },
  { label: 'Customer-focused delivery', icon: Compass },
  { label: 'Scalable architecture', icon: Layers },
  { label: 'Ongoing technical support', icon: Headphones },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[13px] font-semibold text-cobalt-600">
              About {SITE_CONFIG.companyName}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              Practical technology built for measurable business progress.
            </h2>
            <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-slate-600 sm:text-[16px]">
              ADITYA AI TECH WORLD is a global AI, technology, and digital solutions company helping
              organizations modernize through artificial intelligence, software engineering, cloud
              infrastructure, and digital marketing. Through our dedicated{' '}
              <span className="font-semibold text-navy-950">{SITE_CONFIG.aiDivisionName}</span>, we
              serve startups, small businesses, and established enterprises across India and
              international markets.
            </p>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-slate-600 sm:text-[16px]">
              From a company&apos;s first corporate website and cloud server setup to custom ERP
              platforms and multi-agent AI workflows, we pair disciplined architecture with long-term
              post-launch support.
            </p>

            {/* Icon + Principle Grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-cobalt-600">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[14px] font-medium text-navy-950">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <SmartImage
              src="/src/assets/images/about_engineering_team_1798464702994.jpg"
              alt="ADITYA AI TECH WORLD engineering and strategy team collaborating in their modern Chennai office"
              wrapperClassName="aspect-[4/3] w-full rounded-2xl border border-slate-200"
              className="h-full w-full object-cover"
              fallbackLabel="ADITYA AI TECH WORLD Engineering Team"
            />

            <div className="grid grid-cols-1 gap-5 rounded-2xl bg-navy-900 p-7 text-white sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-[11.5px] font-medium text-blue-300">Our Mission</p>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-200">
                  Empower businesses through intelligent technology and practical digital systems.
                </p>
              </div>
              <div className="sm:border-l sm:border-white/10 sm:pl-6">
                <p className="text-[11.5px] font-medium text-blue-300">Our Vision</p>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-slate-200">
                  Become a trusted international partner for engineering rigor and outcomes.
                </p>
              </div>
              <div className="sm:border-l sm:border-white/10 sm:pl-6">
                <p className="text-[11.5px] font-medium text-blue-300">Our Promise</p>
                <p className="mt-1.5 font-display text-[17px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  Innovate.
                  <br />
                  Build. Grow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
