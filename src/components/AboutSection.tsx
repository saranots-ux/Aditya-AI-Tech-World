import { Compass, Cpu, Headphones, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';
import { SmartImage } from './SmartImage';

const PRINCIPLES = [
  { label: 'AI-first engineering', icon: Cpu },
  { label: 'Customer-focused delivery', icon: Compass },
  { label: 'Scalable architecture', icon: Layers },
  { label: 'Ongoing technical support', icon: Headphones },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="ambient-white-mesh border-b border-slate-200/80 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[13px] font-semibold text-cobalt-600">
              About {SITE_CONFIG.companyName}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              <KineticLine>Practical technology built for</KineticLine>{' '}
              <KineticLine delayMs={90}>measurable business progress.</KineticLine>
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

            {/* Frosted Glass Icon + Principle Grid */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-7 sm:grid-cols-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    onPointerMove={handleSpotlightMove}
                    className="bento-card glass-surface-soft group flex items-center gap-3 rounded-xl border px-3.5 py-3"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-cobalt-600 shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[14px] font-medium text-navy-950">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={110} className="flex flex-col gap-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-white/80 bg-white shadow-[0_12px_32px_-16px_rgba(6,18,36,0.16)] sm:col-span-8">
                <SmartImage
                  src="/src/assets/images/about_engineering_team_1798464702994.jpg"
                  alt="ADITYA AI TECH WORLD engineering and strategy team collaborating in their modern Chennai office"
                  wrapperClassName="aspect-[4/3] w-full"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                  fallbackLabel="ADITYA AI TECH WORLD Engineering Team"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/80 bg-navy-950 shadow-[0_12px_32px_-16px_rgba(6,18,36,0.2)] sm:col-span-4">
                <SmartImage
                  src="/src/assets/images/hero_enterprise_tech_1798464701098.jpg"
                  alt="Modern glass-walled international technology headquarters of ADITYA AI TECH WORLD at dusk"
                  wrapperClassName="aspect-[4/3] h-full w-full sm:aspect-auto"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.05]"
                  fallbackLabel="Global Engineering Hub"
                />
              </div>
            </div>

            <div
              onPointerMove={handleSpotlightMove}
              className="bento-card bento-card-dark glass-dark-solid grid grid-cols-1 gap-5 rounded-2xl border p-7 text-white sm:grid-cols-3 sm:gap-6"
            >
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
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

