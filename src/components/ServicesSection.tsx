import { ArrowUpRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { CORE_SERVICES, type ServiceCategory } from '../data/content';
import { DATABASE_FALLBACK_ICON, SERVICE_ICON_MAP } from '../data/iconMap';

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

export function ServicesSection({ onOpenEnquiry }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleServices =
    activeCategory === 'All'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((service) => service.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="services" className="border-b border-slate-200 bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading & Filter Bar */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-cobalt-600">
              Complete Technology Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              Sixteen core capabilities, from domain launch to enterprise infrastructure.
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

        {/* Interactive Segmented Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="mt-9 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-200/70 p-1.5 w-fit max-w-full"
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
                className={`rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                  isActive
                    ? 'bg-white text-navy-950 shadow-sm'
                    : 'text-slate-600 hover:text-navy-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const isExpanded = Boolean(expandedIds[service.id]);
            const spanWide = activeCategory === 'All' && service.featured;
            const Icon = SERVICE_ICON_MAP[service.id] ?? DATABASE_FALLBACK_ICON;

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 ${
                  spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-cobalt-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-2 text-[12px] text-slate-500">
                      <span className="font-mono font-medium text-cobalt-600 tabular-nums">
                        {service.index}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.category}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-[19px] font-bold leading-[1.28] tracking-[-0.015em] text-navy-950">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.65] text-slate-600">
                    {service.summary}
                  </p>

                  {/* Deliverables (always visible on wide featured cards or expanded) */}
                  <ul
                    className={`mt-5 grid gap-2 text-[13px] text-slate-700 ${
                      spanWide ? 'sm:grid-cols-2' : 'grid-cols-1'
                    } ${!spanWide && !isExpanded ? 'hidden sm:grid' : 'grid'}`}
                  >
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Mobile expand toggle for compact cards */}
                  {!spanWide && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(service.id)}
                      className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-cobalt-600 sm:hidden cursor-pointer"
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

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <span className="text-[12px] font-medium text-slate-500">
                    {service.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(service.title)}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-navy-950 whitespace-nowrap shrink-0 transition-colors hover:text-cobalt-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm"
                  >
                    Enquire
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* High-intent Consultation CTA Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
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
            className="inline-flex items-center justify-center rounded-lg bg-amber-accent px-6 py-3 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
