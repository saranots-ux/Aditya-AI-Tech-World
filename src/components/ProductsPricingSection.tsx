import { ArrowUpRight, Check } from 'lucide-react';
import { AI_PRODUCTS } from '../data/content';
import { DATABASE_FALLBACK_ICON, PRODUCT_ICON_MAP } from '../data/iconMap';
import { KineticLine } from './KineticText';
import { handleSpotlightMove, ScrollReveal } from './MotionPrimitives';

interface ProductsPricingSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

const PRODUCT_BENTO: Record<number, { span: string; tone: 'navy' | 'light' | 'horizontal' }> = {
  0: { span: 'lg:col-span-7', tone: 'navy' },
  1: { span: 'lg:col-span-5', tone: 'light' },
  2: { span: 'lg:col-span-4', tone: 'light' },
  3: { span: 'lg:col-span-4', tone: 'light' },
  4: { span: 'lg:col-span-4', tone: 'light' },
  5: { span: 'lg:col-span-12', tone: 'horizontal' },
};

export function ProductsPricingSection({ onOpenEnquiry }: ProductsPricingSectionProps) {
  return (
    <section
      id="products"
      className="ambient-light-mesh border-b border-slate-200/80 py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* AI Products Heading */}
        <ScrollReveal className="max-w-2xl">
          <p className="text-[13px] font-semibold text-cobalt-600">Digital Products</p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-navy-950">
            <KineticLine>AI products and</KineticLine>{' '}
            <KineticLine delayMs={90}>subscription platforms.</KineticLine>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">
            Ready-to-configure AI tools tailored to your workflows, team permissions, and
            third-party integrations.
          </p>
        </ScrollReveal>

        {/* 12-Column Asymmetric Bento Products Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {AI_PRODUCTS.map((product, idx) => {
            const Icon = PRODUCT_ICON_MAP[product.id] ?? DATABASE_FALLBACK_ICON;
            const layout = PRODUCT_BENTO[idx] ?? { span: 'lg:col-span-4', tone: 'light' };
            const isNavy = layout.tone === 'navy';
            const isHorizontal = layout.tone === 'horizontal';

            if (isHorizontal) {
              return (
                <article
                  key={product.id}
                  onPointerMove={handleSpotlightMove}
                  className="bento-card glass-surface group rounded-2xl border p-7 hover:border-cobalt-600/30 md:col-span-2 lg:col-span-12"
                >
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="flex items-start gap-4 lg:col-span-5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cobalt-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12px] text-slate-500">
                          <span className="font-mono font-medium text-cobalt-600 tabular-nums">
                            {product.index}.
                          </span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span>{product.category}</span>
                        </p>
                        <h3 className="mt-1 font-display text-[22px] font-bold tracking-[-0.02em] text-navy-950">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-600">
                          {product.summary}
                        </p>
                      </div>
                    </div>

                    <ul className="grid grid-cols-1 gap-2.5 text-[13px] text-slate-700 sm:grid-cols-3 lg:col-span-5">
                      {product.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt-600"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex lg:col-span-2 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => onOpenEnquiry(`Product Demo: ${product.name}`)}
                        className="btn-tactile group/cta inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy-950 px-5 py-3 text-[13px] font-semibold text-white whitespace-nowrap hover:bg-cobalt-600 cursor-pointer"
                      >
                        <span>Request demo</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={product.id}
                onPointerMove={handleSpotlightMove}
                className={`bento-card group flex flex-col justify-between rounded-2xl border p-7 ${layout.span} ${
                  isNavy
                    ? 'bento-card-dark glass-dark-solid text-white hover:border-blue-400/35'
                    : 'glass-surface text-navy-950 hover:border-cobalt-600/30'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${
                        isNavy ? 'bg-cobalt-600 text-white shadow-sm' : 'bg-navy-950 text-white shadow-sm'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div
                      className={`text-right text-[12px] ${
                        isNavy ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <span
                        className={`font-mono font-medium tabular-nums ${
                          isNavy ? 'text-blue-300' : 'text-cobalt-600'
                        }`}
                      >
                        {product.index}.
                      </span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{product.category}</span>
                    </div>
                  </div>

                  <h3
                    className={`mt-5 font-display font-bold tracking-[-0.02em] ${
                      isNavy ? 'text-[24px] text-white' : 'text-[20px] text-navy-950'
                    }`}
                  >
                    {product.name}
                  </h3>

                  <p
                    className={`mt-2 text-[14px] leading-[1.65] ${
                      isNavy ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {product.summary}
                  </p>

                  <ul
                    className={`mt-5 space-y-2 text-[13px] ${
                      isNavy ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isNavy ? 'text-blue-300' : 'text-cobalt-600'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 border-t pt-4 ${
                    isNavy ? 'border-white/15' : 'border-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`Product Demo: ${product.name}`)}
                    className={`group/cta inline-flex items-center gap-1 text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm ${
                      isNavy ? 'text-white hover:text-blue-300' : 'text-navy-950 hover:text-cobalt-600'
                    }`}
                  >
                    <span>Request demo</span>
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
      </div>
    </section>
  );
}
