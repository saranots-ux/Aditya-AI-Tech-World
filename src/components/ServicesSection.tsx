import { ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { CORE_SERVICES, type ServiceCategory } from '../data/content';
import { DATABASE_FALLBACK_ICON, SERVICE_ICON_MAP } from '../data/iconMap';
import { KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Cloud & Web',
  'Software & Apps',
  'Growth & Design',
  'Enterprise & Security',
];

/**
 * Deliberate 12-column bento spans so rows balance cleanly across 16 services when viewing "All".
 * Pattern sums to 12 on every row: (4+8), (4+4+4)... balanced explicitly by index.
 */
const BENTO_LAYOUT: Record<number, { span: string; tone: 'light' | 'navy' | 'cobalt' }> = {
  0: { span: 'lg:col-span-4', tone: 'light' },
  1: { span: 'lg:col-span-8', tone: 'navy' },
  2: { span: 'lg:col-span-5', tone: 'light' },
  3: { span: 'lg:col-span-7', tone: 'light' },
  4: { span: 'lg:col-span-8', tone: 'cobalt' },
  5: { span: 'lg:col-span-4', tone: 'light' },
  6: { span: 'lg:col-span-4', tone: 'light' },
  7: { span: 'lg:col-span-4', tone: 'light' },
  8: { span: 'lg:col-span-4', tone: 'light' },
  9: { span: 'lg:col-span-6', tone: 'light' },
  10: { span: 'lg:col-span-6', tone: 'navy' },
  11: { span: 'lg:col-span-4', tone: 'light' },
  12: { span: 'lg:col-span-8', tone: 'light' },
  13: { span: 'lg:col-span-4', tone: 'light' },
  14: { span: 'lg:col-span-4', tone: 'light' },
  15: { span: 'lg:col-span-4', tone: 'light' },
};

export function ServicesSection({ onOpenEnquiry }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const isAll = activeCategory === 'All';
  const visibleServices = isAll
    ? CORE_SERVICES
    : CORE_SERVICES.filter((service) => service.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="services"
      className="ambient-light-mesh border-b border-slate-200/80 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading & Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-cobalt-600">
              Complete Technology Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950">
              <KineticLine>Sixteen core capabilities,</KineticLine>{' '}
              <KineticLine delayMs={90}>built to scale together.</KineticLine>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">
              We plan, design, develop, deploy, and maintain dependable technology that helps teams
              operate efficiently across every stage of growth.
            </p>
          </div>

          <p className="font-mono text-[12px] text-slate-500 tabular-nums shrink-0">
            Showing {visibleServices.length} of {CORE_SERVICES.length} services
          </p>
        </div>

        {/* Interactive Glass Segmented Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="glass-surface-soft mt-9 flex flex-wrap items-center gap-1.5 rounded-xl border p-1.5 w-fit max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`btn-tactile rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                  isActive
                    ? 'bg-white text-navy-950 shadow-sm'
                    : 'text-slate-600 hover:text-navy-950 hover:bg-white/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {visibleServices.map((service, idx) => {
            const isExpanded = Boolean(expandedIds[service.id]);
            const layout = isAll ? BENTO_LAYOUT[idx] : { span: 'lg:col-span-6', tone: 'light' as const };
            const isDark = layout.tone === 'navy' || layout.tone === 'cobalt';
            const isWide = isAll && (layout.span === 'lg:col-span-8' || layout.span === 'lg:col-span-7' || layout.span === 'lg:col-span-6');
            const Icon = SERVICE_ICON_MAP[service.id] ?? DATABASE_FALLBACK_ICON;

            const surfaceClass =
              layout.tone === 'navy'
                ? 'bento-card-dark glass-dark-solid text-white hover:border-blue-400/35'
                : layout.tone === 'cobalt'
                  ? 'bento-card-dark border-blue-400/40 bg-gradient-to-br from-cobalt-600 to-cobalt-700 text-white shadow-[0_16px_38px_-14px_rgba(21,94,239,0.5)] hover:border-blue-300/70'
                  : 'glass-surface text-navy-950 hover:border-cobalt-600/30';

            return (
              <article
                key={service.id}
                onPointerMove={handleSpotlightMove}
                className={`bento-card group flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${layout.span} ${surfaceClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3 ${
                        layout.tone === 'navy'
                          ? 'bg-white/10 text-blue-300'
                          : layout.tone === 'cobalt'
                            ? 'bg-white/18 text-white'
                            : 'bg-white text-cobalt-600 shadow-sm ring-1 ring-slate-200/70'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div
                      className={`flex items-center gap-2 text-[12px] ${
                        isDark ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <span
                        className={`font-mono font-medium tabular-nums ${
                          layout.tone === 'cobalt'
                            ? 'text-blue-100'
                            : layout.tone === 'navy'
                              ? 'text-blue-300'
                              : 'text-cobalt-600'
                        }`}
                      >
                        {service.index}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.category}</span>
                    </div>
                  </div>

                  <h3
                    className={`mt-4 font-display font-bold leading-[1.24] tracking-[-0.02em] ${
                      isWide ? 'text-[22px]' : 'text-[19px]'
                    } ${isDark ? 'text-white' : 'text-navy-950'}`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-[14px] leading-[1.65] ${
                      layout.tone === 'cobalt'
                        ? 'text-blue-50'
                        : layout.tone === 'navy'
                          ? 'text-slate-300'
                          : 'text-slate-600'
                    }`}
                  >
                    {service.summary}
                  </p>

                  <ul
                    className={`mt-5 grid gap-2 text-[13px] ${
                      isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
                    } ${!isWide && !isExpanded ? 'hidden sm:grid' : 'grid'} ${
                      layout.tone === 'cobalt'
                        ? 'text-white/95'
                        : layout.tone === 'navy'
                          ? 'text-slate-200'
                          : 'text-slate-700'
                    }`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isDark ? 'text-blue-200' : 'text-cobalt-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {!isWide && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(service.id)}
                      className={`mt-4 inline-flex items-center gap-1 text-[12px] font-semibold sm:hidden cursor-pointer ${
                        isDark ? 'text-blue-200' : 'text-cobalt-600'
                      }`}
                    >
                      {isExpanded ? 'Hide deliverables' : 'View deliverables'}
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>

                <div
                  className={`mt-6 flex items-center justify-between gap-4 border-t pt-4 ${
                    isDark ? 'border-white/15' : 'border-slate-100'
                  }`}
                >
                  <span
                    className={`text-[12px] font-medium ${
                      isDark ? 'text-blue-100/90' : 'text-slate-500'
                    }`}
                  >
                    {service.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service.title)}
                    className={`group/cta inline-flex items-center gap-1 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm ${
                      isDark
                        ? 'text-white hover:text-blue-200'
                        : 'text-navy-950 hover:text-cobalt-600'
                    }`}
                  >
                    <span>Enquire</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* High-intent Consultation CTA Row */}
        <ScrollReveal className="mt-10">
          <div
            onPointerMove={handleSpotlightMove}
            className="bento-card bento-card-dark glass-dark-solid flex flex-col items-start justify-between gap-6 rounded-2xl border p-8 text-white sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[24px]">
                Have a project in mind?
              </h3>
              <p className="mt-1.5 max-w-xl text-[15px] text-slate-300">
                Share your business objectives and our engineering team will recommend a practical
                technology roadmap and scope estimate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenEnquiry('Custom Project Roadmap')}
              className="btn-tactile inline-flex items-center justify-center rounded-lg bg-amber-accent px-6 py-3 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_-8px_rgba(224,122,22,0.55)] hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              Discuss Your Project
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
