import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES, PORTFOLIO_TRACKS } from '../data/content';
import { DATABASE_FALLBACK_ICON, INDUSTRY_ICON_MAP } from '../data/iconMap';
import { KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';
import { SmartImage } from './SmartImage';

interface IndustriesWorkSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

const PORTFOLIO_IMAGES: Record<string, { src: string; alt: string }> = {
  '01': {
    src: '/src/assets/images/portfolio_web_commerce_1798464702645.jpg',
    alt: 'Responsive corporate website and e-commerce design displayed on desktop monitor and laptop',
  },
  '02': {
    src: '/src/assets/images/portfolio_ai_automation_1798464702696.jpg',
    alt: 'AI analytics and automated workflow platform displayed on an ultrawide executive screen',
  },
  '03': {
    src: '/src/assets/images/portfolio_apps_saas_1798464705402.jpg',
    alt: 'Mobile app and SaaS platform dashboard displayed on a modern smartphone and tablet',
  },
};

export function IndustriesWorkSection({ onOpenEnquiry }: IndustriesWorkSectionProps) {
  const [featuredTrack, ...secondaryTracks] = PORTFOLIO_TRACKS;
  const featuredImg = PORTFOLIO_IMAGES[featuredTrack.index];

  return (
    <section
      id="industries"
      className="ambient-white-mesh border-b border-slate-200/80 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Industries Architectural Index */}
        <ScrollReveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-semibold text-cobalt-600">Industries Supported</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              <KineticLine>Flexible solutions across</KineticLine>{' '}
              <KineticLine delayMs={80}>ten sectors.</KineticLine>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">
              We adapt engineering, automation, and digital growth strategies to the compliance,
              workflow, and customer expectations of each industry.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-y-0">
              {INDUSTRIES.map((industry, idx) => {
                const Icon = INDUSTRY_ICON_MAP[industry] ?? DATABASE_FALLBACK_ICON;
                return (
                  <div
                    key={industry}
                    className="group flex items-center justify-between gap-4 border-b border-slate-200/80 py-4 transition-colors duration-150 hover:bg-blue-50/40 sm:px-4 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-cobalt-600 shadow-sm ring-1 ring-slate-200/70 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[15px] font-medium text-navy-950">{industry}</span>
                    </div>
                    <span className="font-mono text-[12px] font-medium text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Portfolio & Case Studies Asymmetric Bento Grid */}
        <div id="portfolio" className="mt-20 border-t border-slate-200/80 pt-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-cobalt-600">Selected Practice Areas</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950">
                <KineticLine>Portfolio &amp; Case Studies</KineticLine>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-slate-600">
                Explore the three primary delivery tracks where we showcase client websites, AI
                implementations, mobile applications, and custom SaaS platforms.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Request Portfolio & Case Study Deck')}
              className="group/cta inline-flex items-center gap-1.5 text-[14px] font-semibold text-cobalt-600 whitespace-nowrap shrink-0 transition-colors hover:text-cobalt-700 cursor-pointer"
            >
              <span>Request capability deck</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Featured Wide Bento Card */}
            <article
              onPointerMove={handleSpotlightMove}
              className="bento-card glass-surface-soft group flex flex-col overflow-hidden rounded-2xl border hover:border-cobalt-600/30 lg:col-span-7"
            >
              {featuredImg && (
                <SmartImage
                  src={featuredImg.src}
                  alt={featuredImg.alt}
                  wrapperClassName="aspect-[16/10] w-full border-b border-slate-200"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  fallbackLabel={featuredTrack.title}
                />
              )}

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between gap-3 text-[12px] text-slate-500">
                    <span className="font-mono font-semibold text-cobalt-600 tabular-nums">
                      {featuredTrack.index}.
                    </span>
                    <span>{featuredTrack.scope}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[24px] font-bold tracking-[-0.02em] text-navy-950">
                    {featuredTrack.title}
                  </h3>
                  <p className="mt-2.5 max-w-[58ch] text-[14.5px] leading-[1.65] text-slate-600">
                    {featuredTrack.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-200 pt-4 text-[13px] text-slate-700 sm:grid-cols-3">
                    {featuredTrack.examples.map((example) => (
                      <li key={example}>{example}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`Case Studies: ${featuredTrack.title}`)}
                    className="group/cta inline-flex items-center gap-1 text-[13.5px] font-semibold text-navy-950 transition-colors hover:text-cobalt-600 cursor-pointer"
                  >
                    <span>Discuss similar project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>

            {/* Stacked Secondary Bento Column */}
            <div className="grid grid-cols-1 gap-4 lg:col-span-5">
              {secondaryTracks.map((track) => {
                const image = PORTFOLIO_IMAGES[track.index];
                return (
                  <article
                    key={track.index}
                    onPointerMove={handleSpotlightMove}
                    className="bento-card glass-surface group grid grid-cols-1 overflow-hidden rounded-2xl border hover:border-cobalt-600/30 sm:grid-cols-5 lg:grid-cols-1"
                  >
                    {image && (
                      <SmartImage
                        src={image.src}
                        alt={image.alt}
                        wrapperClassName="aspect-[16/9] w-full border-b border-slate-200 sm:col-span-2 sm:aspect-auto sm:border-b-0 sm:border-r lg:col-span-1 lg:aspect-[16/7] lg:border-b lg:border-r-0"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        fallbackLabel={track.title}
                      />
                    )}
                    <div className="flex flex-col justify-between p-6 sm:col-span-3 lg:col-span-1">
                      <div>
                        <div className="flex items-center justify-between gap-3 text-[12px] text-slate-500">
                          <span className="font-mono font-semibold text-cobalt-600 tabular-nums">
                            {track.index}.
                          </span>
                          <span className="truncate">{track.scope}</span>
                        </div>
                        <h3 className="mt-2 font-display text-[19px] font-bold tracking-[-0.015em] text-navy-950">
                          {track.title}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-600">
                          {track.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(`Case Studies: ${track.title}`)}
                          className="group/cta inline-flex items-center gap-1 text-[13px] font-semibold text-navy-950 transition-colors hover:text-cobalt-600 cursor-pointer"
                        >
                          <span>Discuss similar project</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
