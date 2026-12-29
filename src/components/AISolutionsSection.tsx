import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { AI_DELIVERY_STAGES, AI_SOLUTIONS, type AICategory } from '../data/content';
import { AI_ICON_MAP, DATABASE_FALLBACK_ICON } from '../data/iconMap';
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

export function AISolutionsSection({ onOpenEnquiry }: AISolutionsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<AICategory>('All');

  const filteredSolutions =
    activeCategory === 'All'
      ? AI_SOLUTIONS
      : AI_SOLUTIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="ai" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-cobalt-600">
              {SITE_CONFIG.aiDivisionName} Division
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
              AI services and automation built with human oversight.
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

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter AI solutions by domain"
          className="mt-9 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5 w-fit max-w-full"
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

        {/* AI Solutions Hairline Grid */}
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
          {filteredSolutions.map((solution) => {
            const Icon = AI_ICON_MAP[solution.id] ?? DATABASE_FALLBACK_ICON;
            return (
              <article
                key={solution.id}
                className="flex flex-col justify-between bg-white p-6 transition-colors duration-150 hover:bg-slate-50/80"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-cobalt-600">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[12px] font-medium text-slate-400 tabular-nums">
                      {solution.index}.
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-navy-950">
                    {solution.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-600">
                    {solution.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-[12.5px] leading-[1.5] text-slate-600">
                    {solution.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`AI Solution: ${solution.title}`)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-navy-950 whitespace-nowrap transition-colors hover:text-cobalt-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm"
                  >
                    Scope this solution
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 4-Stage AI Delivery Process Band with Editorial Data Center Photography */}
        <div className="relative mt-12 overflow-hidden rounded-2xl bg-navy-950 text-white">
          <div aria-hidden="true" className="absolute inset-0">
            <SmartImage
              src="/src/assets/images/ai_quantum_architecture_1798464703100.jpg"
              alt="Enterprise AI and cloud server infrastructure corridor"
              wrapperClassName="h-full w-full"
              className="h-full w-full object-cover opacity-30"
              fallbackLabel="ADITYA AI TECH WORLD Infrastructure"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/75" />
          </div>

          <div className="relative p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[12.5px] font-medium text-blue-300">Delivery Methodology</p>
                <h3 className="mt-2 font-display text-[22px] font-bold tracking-[-0.02em] text-white sm:text-[26px]">
                  How we deliver an AI project
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-slate-200">
                  We focus on solving a clearly defined business problem rather than adding AI for
                  its own sake. Each engagement progresses through four transparent stages with
                  agreed evaluation criteria.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenEnquiry('AI Project Discovery Call')}
                className="inline-flex items-center justify-center rounded-lg bg-cobalt-600 px-5 py-3 text-[13.5px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-cobalt-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Discuss an AI Project
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AI_DELIVERY_STAGES.map((stage) => (
                <div
                  key={stage.index}
                  className="rounded-xl border border-white/15 bg-navy-950/70 p-5 backdrop-blur-sm"
                >
                  <p className="font-mono text-[12px] font-medium text-blue-300 tabular-nums">
                    {stage.index}.
                  </p>
                  <h4 className="mt-2 font-display text-[17px] font-bold text-white">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.6] text-slate-300">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
