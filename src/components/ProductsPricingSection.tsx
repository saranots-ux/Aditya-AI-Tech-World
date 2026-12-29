import { ArrowUpRight, Check } from 'lucide-react';
import { AI_PRODUCTS } from '../data/content';
import { DATABASE_FALLBACK_ICON, PRODUCT_ICON_MAP } from '../data/iconMap';

interface ProductsPricingSectionProps {
  onOpenEnquiry: (subject?: string) => void;
}

export function ProductsPricingSection({ onOpenEnquiry }: ProductsPricingSectionProps) {

  return (
    <section id="products" className="border-b border-slate-200 bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        {/* AI Products Heading */}
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-cobalt-600">Digital Products</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-navy-950">
            AI products and subscription platforms.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">
            Ready-to-configure AI tools offered on monthly or annual subscriptions. Every platform
            can be tailored to your workflows, team permissions, and third-party integrations.
          </p>
        </div>

        {/* 6 Products Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {AI_PRODUCTS.map((product) => {
            const Icon = PRODUCT_ICON_MAP[product.id] ?? DATABASE_FALLBACK_ICON;
            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="text-right text-[12px] text-slate-500">
                      <span className="font-mono font-medium text-cobalt-600 tabular-nums">
                        {product.index}.
                      </span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{product.category}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-[20px] font-bold tracking-[-0.015em] text-navy-950">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.65] text-slate-600">
                    {product.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-[13px] text-slate-700">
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
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry(`Product Demo: ${product.name}`)}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-navy-950 whitespace-nowrap transition-colors hover:text-cobalt-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-600 rounded-sm"
                  >
                    Request demo
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
