import { ArrowRight, Building2, Cpu, Globe2, Layers, Move3d } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Hero3DScene } from './Hero3DScene';
import { KineticMarquee, KineticWordCycle } from './KineticText';
import { handleSpotlightMove } from './MotionPrimitives';

interface HeroProps {
  onOpenEnquiry: (subject?: string) => void;
}

const CYCLING_DOMAINS = [
  'AI automation.',
  'cloud systems.',
  'custom software.',
  'digital growth.',
] as const;

const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Cloud Infrastructure',
  'Custom Software',
  'Mobile Applications',
  'CRM & ERP Platforms',
  'Generative AI & RAG',
  'Cybersecurity',
  'Digital Marketing',
  'Data Analytics & BI',
  'DevOps & MLOps',
] as const;

const CAPABILITY_TILES = [
  {
    value: '16',
    label: 'Core Technology Services',
    meta: 'Cloud · Software · Growth',
    icon: Layers,
    accent: false,
  },
  {
    value: '16',
    label: 'AI & Automation Solutions',
    meta: 'ADITYA AI TECH WORLD',
    icon: Cpu,
    accent: true,
  },
  {
    value: '06',
    label: 'Ready AI Platforms',
    meta: 'Subscription-ready tools',
    icon: Building2,
    accent: false,
  },
  {
    value: '10',
    label: 'Industries Supported',
    meta: 'India & Global Markets',
    icon: Globe2,
    accent: false,
  },
] as const;

export function Hero({ onOpenEnquiry }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_76%_34%,rgba(21,94,239,0.22),transparent_68%),radial-gradient(ellipse_48%_42%_at_18%_22%,rgba(224,122,22,0.09),transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-12 pt-9 sm:px-8 sm:pb-14 sm:pt-11 lg:pb-16 lg:pt-12">
        {/* Editorial 3D Hero Bento Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Primary Proposition Bento Tile */}
          <div
            onPointerMove={handleSpotlightMove}
            className="bento-card bento-card-dark glass-dark-solid flex flex-col justify-between rounded-2xl border p-7 sm:p-10 lg:col-span-7"
          >
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.01em] text-slate-300">
                <span>{SITE_CONFIG.location}</span>
                <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
                <span>Global Delivery</span>
                <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
                <span>{SITE_CONFIG.aiDivisionName}</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.15rem,4.2vw,3.55rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="animate-kinetic-rise inline-block">
                    Engineering tomorrow with
                  </span>
                </span>
                <br />
                <KineticWordCycle
                  words={CYCLING_DOMAINS}
                  className="text-blue-400"
                />
              </h1>

              <p className="mt-6 max-w-[56ch] text-[15.5px] leading-[1.68] text-slate-300 sm:text-[16.5px]">
                ADITYA AI TECH WORLD plans, builds, and supports practical artificial intelligence,
                cloud infrastructure, custom software, and digital growth systems for ambitious
                businesses worldwide.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#services"
                className="btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(21,94,239,0.55)] hover:bg-cobalt-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                Explore Our Services
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={() => onOpenEnquiry('Free Technology Consultation')}
                className="btn-tactile inline-flex items-center justify-center rounded-lg border border-slate-500/70 bg-white/[0.04] px-6 py-3.5 text-[14px] font-semibold text-slate-100 whitespace-nowrap shrink-0 hover:border-slate-300 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                Schedule Consultation
              </button>
            </div>
          </div>

          {/* Interactive 3D Hero Centerpiece Bento Tile (zero backdrop-blur over WebGL) */}
          <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-white/12 bg-navy-950 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.75)] lg:col-span-5 lg:min-h-[420px]">
            <Hero3DScene className="absolute inset-0" />

            {/* Solid rgba bottom caption strip — never uses backdrop-filter over active WebGL */}
            <div className="pointer-events-none relative mt-auto flex items-end justify-between gap-4 bg-[linear-gradient(to_top,rgba(6,18,36,0.92)_0%,rgba(6,18,36,0.58)_62%,rgba(6,18,36,0)_100%)] px-6 pb-5 pt-14">
              <div>
                <p className="text-[12px] font-medium text-blue-300">{SITE_CONFIG.tagline}</p>
                <p className="mt-0.5 text-[15px] font-semibold text-white">
                  Intelligent Systems Core
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[rgba(11,27,53,0.82)] px-2.5 py-1 text-[11px] font-medium text-slate-300 whitespace-nowrap">
                <Move3d className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                Drag to orbit
              </span>
            </div>
          </div>

          {/* 4-Tile Bento Capability Strip */}
          {CAPABILITY_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.label}
                onPointerMove={handleSpotlightMove}
                className={`bento-card bento-card-dark group flex items-start justify-between gap-4 rounded-2xl border p-5 lg:col-span-3 ${
                  tile.accent
                    ? 'border-blue-400/40 bg-gradient-to-br from-cobalt-600 to-cobalt-700 text-white shadow-[0_14px_34px_-12px_rgba(21,94,239,0.55)]'
                    : 'glass-dark-solid text-white hover:border-blue-400/35'
                }`}
              >
                <div>
                  <p className="font-mono text-[28px] font-semibold leading-none tracking-[-0.02em] tabular-nums">
                    {tile.value}
                  </p>
                  <p className="mt-2 text-[13.5px] font-semibold text-white">{tile.label}</p>
                  <p
                    className={`mt-0.5 text-[12px] ${
                      tile.accent ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {tile.meta}
                  </p>
                </div>
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${
                    tile.accent ? 'bg-white/18 text-white' : 'bg-white/[0.06] text-blue-300'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Structural Kinetic Typography Marquee */}
      <KineticMarquee items={MARQUEE_ITEMS} />
    </section>
  );
}

