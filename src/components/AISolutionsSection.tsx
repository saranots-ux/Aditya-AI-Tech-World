import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { AI_DELIVERY_STAGES, AI_SOLUTIONS, type AICategory } from '../data/content';
import { AI_ICON_MAP, DATABASE_FALLBACK_ICON } from '../data/iconMap';
import { KineticDrift, KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';
import { SmartImage } from './SmartImage';

interface AISolutionsSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

const AI_CATEGORIES: AICategory[] = [
  'All',
  'Conversational & Agents',
  'Analytics & Vision',
  'GenAI & Enterprise',
];

/**
 * Balanced 12-column bento rhythm for all 16 AI solutions when viewing "All".
 */
const AI_BENTO_LAYOUT: Record<number, { span: string; tone: 'light' | 'navy' | 'cobalt' }> = {
  0: { span: 'lg:col-span-6', tone: 'navy' },
  1: { span: 'lg:col-span-3', tone: 'light' },
  2: { span: 'lg:col-span-3', tone: 'light' },
  3: { span: 'lg:col-span-4', tone: 'light' },
  4: { span: 'lg:col-span-4', tone: 'light' },
  5: { span: 'lg:col-span-4', tone: 'light' },
  6: { span: 'lg:col-span-3', tone: 'light' },
  7: { span: 'lg:col-span-3', tone: 'light' },
  8: { span: 'lg:col-span-3', tone: 'light' },
  9: { span: 'lg:col-span-3', tone: 'light' },
  10: { span: 'lg:col-span-4', tone: 'light' },
  11: { span: 'lg:col-span-8', tone: 'light' },
  12: { span: 'lg:col-span-7', tone: 'cobalt' },
  13: { span: 'lg:col-span-5', tone: 'light' },
  14: { span: 'lg:col-span-6', tone: 'navy' },
  15: { span: 'lg:col-span-6', tone: 'light' },
};

export function AISolutionsSection({ onOpenEnquiry }: AISolutionsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<AICategory>('All');

  const isAll = activeCategory === 'All';
  const filteredSolutions = isAll
    ? AI_SOLUTIONS
    : AI_SOLUTIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="ai" className="ambient-white-mesh border-b border-slate-200/80 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-cobalt-600">
              {SITE_CONFIG.aiDivisionName} Division
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950">
              <KineticLine>AI services and automation</KineticLine>{' '}
              <KineticLine delayMs={90}>with human oversight.</KineticLine>
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">
              Apply artificial intelligence to customer engagement, operations, internal knowledge
              retrieval, and decision support. Every implementation defines clear security controls,
              review checkpoints, and measurable business goals.
            </p>
          </div>

          <p className="font-mono text-[12px] text-slate-500 tabular-nums shrink-0">
            Showing {filteredSolutions.length} of {AI_SOLUTIONS.length} solutions
          </p>
        </div>

        {/* Glass Segmented Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter AI solutions by domain"
          className="glass-surface-soft mt-9 flex flex-wrap items-center gap-1.5 rounded-xl border p-1.5 w-fit max-w-full"
        >
          {AI_CATEGORIES.map((category) => {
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

        {/* Asymmetric 12-Column AI Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {filteredSolutions.map((solution, idx) => {
            const Icon = AI_ICON_MAP[solution.id] ?? DATABASE_FALLBACK_ICON;
            const layout = isAll ? AI_BENTO_LAYOUT[idx] : { span: 'lg:col-span-4', tone: 'light' as const };
            const isDark = layout.tone === 'navy' || layout.tone === 'cobalt';
            const isWide = isAll && (layout.span === 'lg:col-span-6' || layout.span === 'lg:col-span-7' || layout.span === 'lg:col-span-8');

            const surfaceClass =
              layout.tone === 'navy'
                ? 'bento-card-dark glass-dark-solid text-white hover:border-blue-400/35'
                : layout.tone === 'cobalt'
                  ? 'bento-card-dark border-blue-400/40 bg-gradient-to-br from-cobalt-600 to-cobalt-700 text-white shadow-[0_16px_38px_-14px_rgba(21,94,239,0.5)] hover:border-blue-300/70'
                  : 'glass-surface-soft text-navy-950 hover:border-cobalt-600/30 hover:bg-white/85';

            return (
              <article
                key={solution.id}
                onPointerMove={handleSpotlightMove}
                className={`bento-card group flex flex-col justify-between rounded-2xl border p-6 ${layout.span} ${surfaceClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${
                        layout.tone === 'navy'
                          ? 'bg-white/10 text-blue-300'
                          : layout.tone === 'cobalt'
                            ? 'bg-white/18 text-white'
                            : 'bg-white text-cobalt-600 shadow-sm ring-1 ring-slate-200/70'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums ${
                        isDark ? 'text-blue-200' : 'text-slate-400'
                      }`}
                    >
                      {solution.index}.
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-display font-bold leading-[1.28] tracking-[-0.015em] ${
                      isWide ? 'text-[20px]' : 'text-[17px]'
                    } ${isDark ? 'text-white' : 'text-navy-950'}`}
                  >
                    {solution.title}
                  </h3>

                  <p
                    className={`mt-2 text-[13.5px] leading-[1.6] ${
                      layout.tone === 'cobalt'
                        ? 'text-blue-50'
                        : layout.tone === 'navy'
                          ? 'text-slate-300'
                          : 'text-slate-600'
                    }`}
                  >
                    {solution.summary}
                  </p>

                  <ul
                    className={`mt-4 grid gap-1.5 text-[12.5px] leading-[1.5] ${
                      isWide ? 'sm:grid-cols-2' : 'grid-cols-1'
                    } ${
                      layout.tone === 'cobalt'
                        ? 'text-white/95'
                        : layout.tone === 'navy'
                          ? 'text-slate-200'
                          : 'text-slate-600'
                    }`}
                  >
                    {solution.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                            isDark ? 'bg-blue-200' : 'bg-slate-400'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 pt-3 border-t ${
                    isDark ? 'border-white/15' : 'border-slate-200/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`AI Solution: ${solution.title}`)}
                    className={`group/cta inline-flex items-center gap-1 text-[12.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm ${
                      isDark
                        ? 'text-white hover:text-blue-200'
                        : 'text-navy-950 hover:text-cobalt-600'
                    }`}
                  >
                    <span>Scope this solution</span>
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

        {/* 4-Stage AI Delivery Process Band with Frosted Dark Glass Cards */}
        <ScrollReveal className="mt-12">
          <div className="relative overflow-hidden rounded-2xl bg-navy-950 text-white shadow-[0_24px_60px_-24px_rgba(6,18,36,0.45)]">
            <div aria-hidden="true" className="absolute inset-0">
              <SmartImage
                src="/src/assets/images/ai_quantum_architecture_1798464703100.jpg"
                alt="Enterprise AI and cloud server infrastructure corridor"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover opacity-35"
                fallbackLabel="ADITYA AI TECH WORLD Infrastructure"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/82 to-navy-950/65" />
            </div>

            <div className="relative p-8 sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-[12.5px] font-medium text-blue-300">Delivery Methodology</p>
                  <KineticDrift direction="left" strength={10}>
                    <h3 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-white sm:text-[28px]">
                      How we deliver an AI project
                    </h3>
                  </KineticDrift>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-200">
                    We focus on solving a clearly defined business problem rather than adding AI for
                    its own sake. Each engagement progresses through four transparent stages with
                    agreed evaluation criteria.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('AI Project Discovery Call')}
                  className="btn-tactile inline-flex items-center justify-center rounded-lg bg-cobalt-600 px-5 py-3 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_-8px_rgba(21,94,239,0.6)] hover:bg-cobalt-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Discuss an AI Project
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {AI_DELIVERY_STAGES.map((stage) => (
                  <div
                    key={stage.index}
                    onPointerMove={handleSpotlightMove}
                    className="bento-card bento-card-dark rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md"
                  >
                    <p className="font-mono text-[12px] font-medium text-blue-300 tabular-nums">
                      {stage.index}.
                    </p>
                    <h4 className="mt-2 font-display text-[17px] font-bold text-white">
                      {stage.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-[1.6] text-slate-200/90">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
