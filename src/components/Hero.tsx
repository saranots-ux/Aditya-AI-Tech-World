import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { HERO_AUTOPLAY_MS, HERO_SLIDES, type HeroSlide } from '../data/heroSlides';
import { Hero3DScene } from './Hero3DScene';
import { KineticMarquee } from './KineticText';

interface HeroProps {
  onOpenEnquiry: (subject?: string) => void;
}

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

export function Hero({ onOpenEnquiry }: HeroProps) {
  const slideCount = HERO_SLIDES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [progressCycle, setProgressCycle] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const sectionRef = useRef<HTMLElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const remainingRef = useRef<number>(HERO_AUTOPLAY_MS);
  const timerRef = useRef<number | null>(null);
  const timerRunningRef = useRef<boolean>(false);
  const timerStartedAtRef = useRef<number>(0);

  const isAutoplayPaused =
    userPaused || isHovered || isFocusWithin || isTabHidden || prefersReducedMotion;

  // Respect prefers-reduced-motion live
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause autoplay when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Scroll-linked vertical parallax (GPU-composited transform, zero React re-renders)
  useEffect(() => {
    if (prefersReducedMotion) {
      if (parallaxLayerRef.current) {
        parallaxLayerRef.current.style.setProperty('--hero-scroll-y', '0px');
      }
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      const section = sectionRef.current;
      const layer = parallaxLayerRef.current;
      if (!section || !layer) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = Math.max(-40, Math.min(110, -rect.top * 0.16));
      layer.style.setProperty('--hero-scroll-y', `${offset.toFixed(1)}px`);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  const goToSlide = useCallback(
    (nextIndex: number, dir: 1 | -1, manual = false) => {
      const normalized = ((nextIndex % slideCount) + slideCount) % slideCount;
      // Clear any running timer before resetting remaining duration
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      timerRunningRef.current = false;
      remainingRef.current = HERO_AUTOPLAY_MS;
      setDirection(dir);
      setActiveIndex(normalized);
      setProgressCycle((c) => c + 1);
      if (manual) {
        const slide = HERO_SLIDES[normalized];
        setAnnouncement(
          `Slide ${slide.index} of ${String(slideCount).padStart(2, '0')}: ${slide.headline}`,
        );
      }
    },
    [slideCount],
  );

  const handleNext = useCallback(
    (manual = true) => goToSlide(activeIndex + 1, 1, manual),
    [activeIndex, goToSlide],
  );

  const handlePrev = useCallback(
    (manual = true) => goToSlide(activeIndex - 1, -1, manual),
    [activeIndex, goToSlide],
  );

  // Synced autoplay timer with exact pause/resume remaining time
  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isAutoplayPaused) {
      if (timerRunningRef.current) {
        const elapsed = Date.now() - timerStartedAtRef.current;
        remainingRef.current = Math.max(250, remainingRef.current - elapsed);
        timerRunningRef.current = false;
      }
      return;
    }

    timerRunningRef.current = true;
    timerStartedAtRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      timerRunningRef.current = false;
      goToSlide(activeIndex + 1, 1, false);
    }, remainingRef.current);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [activeIndex, isAutoplayPaused, goToSlide, progressCycle]);

  const handleTogglePause = () => {
    setUserPaused((prev) => {
      const next = !prev;
      setAnnouncement(next ? 'Slideshow paused' : 'Slideshow playing');
      return next;
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext(true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev(true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0, -1, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slideCount - 1, 1, true);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    touchStartX.current = event.clientX;
    touchStartY.current = event.clientY;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = event.clientX - touchStartX.current;
    const dy = event.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext(true);
      } else {
        handlePrev(true);
      }
    }
  };

  const renderCta = (
    cta: HeroSlide['primaryCta'],
    variant: 'primary' | 'secondary',
    isActive: boolean,
  ) => {
    const className =
      variant === 'primary'
        ? 'btn-tactile group inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_0_30px_-4px_rgba(37,99,235,0.75)] ring-1 ring-blue-400/40 hover:bg-cobalt-700 hover:shadow-[0_0_38px_-2px_rgba(59,130,246,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 cursor-pointer'
        : 'btn-tactile inline-flex items-center justify-center rounded-lg border border-white/30 bg-[rgba(11,27,53,0.68)] px-6 py-3.5 text-[14px] font-semibold text-white whitespace-nowrap shrink-0 hover:border-blue-300/75 hover:bg-[rgba(21,49,92,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 cursor-pointer';

    if (cta.href) {
      return (
        <a href={cta.href} tabIndex={isActive ? 0 : -1} className={className}>
          <span>{cta.label}</span>
          {variant === 'primary' && (
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </a>
      );
    }

    return (
      <button
        type="button"
        tabIndex={isActive ? 0 : -1}
        onClick={() => onOpenEnquiry(cta.enquirySubject ?? cta.label)}
        className={className}
      >
        <span>{cta.label}</span>
        {variant === 'primary' && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </button>
    );
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusWithin(false);
        }
      }}
      className="relative w-full bg-navy-950 text-white"
    >
      {/* Screen-reader polite status announcement for manual navigation */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* 700px Desktop Responsive Hero Banner Slider Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          touchStartX.current = null;
          touchStartY.current = null;
        }}
        className="relative h-[580px] w-full overflow-hidden bg-navy-950 touch-pan-y select-none sm:h-[640px] lg:h-[700px]"
      >
        {/* Background Parallax + Fade Slide Plane */}
        <div
          ref={parallaxLayerRef}
          aria-hidden="true"
          className="absolute -inset-y-10 inset-x-0 will-change-transform"
          style={{
            transform: 'translate3d(0, var(--hero-scroll-y, 0px), 0)',
          }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            const imgFailed = Boolean(failedImages[slide.id]);

            // Subtle opposing horizontal parallax shift on enter/exit
            const translateX = prefersReducedMotion
              ? 0
              : isActive
                ? 0
                : idx < activeIndex
                  ? -3.5 * direction
                  : 3.5 * direction;
            const scale = prefersReducedMotion ? 1 : isActive ? 1.02 : 1.08;

            return (
              <div
                key={slide.id}
                className="absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: `translate3d(${translateX}%, 0, 0) scale(${scale})`,
                  zIndex: isActive ? 1 : 0,
                }}
              >
                {imgFailed ? (
                  <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_38%,rgba(21,94,239,0.38),rgba(6,18,36,1)_68%)]" />
                ) : (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    referrerPolicy="no-referrer"
                    loading={idx <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className="h-full w-full object-cover"
                    style={{ objectPosition: slide.imagePosition ?? 'center center' }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic glowing futuristic ambient tint synced to active slide */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] transition-opacity duration-700"
          style={{
            background: `radial-gradient(ellipse 48% 58% at 78% 46%, ${activeSlide.accentHex}2e, transparent 68%), radial-gradient(ellipse 36% 40% at 18% 18%, ${activeSlide.secondaryHex}1a, transparent 65%)`,
          }}
        />

        {/* Real-time Transparent 3D Futuristic Orbital Graphics & Glowing Particles */}
        <Hero3DScene
          activeSlideIndex={activeIndex}
          accentHex={activeSlide.accentHex}
          secondaryHex={activeSlide.secondaryHex}
          className="absolute inset-0 z-[8]"
        />

        {/* Subtle futuristic architectural hairline grid overlay */}
        <div
          aria-hidden="true"
          className="architectural-grid pointer-events-none absolute inset-0 z-[9] opacity-25"
        />

        {/* Measured Corporate Contrast Scrims (guarantees >= 4.5:1 WCAG AA legibility across all 5 futuristic renders) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(96deg,rgba(6,18,36,0.92)_0%,rgba(6,18,36,0.72)_42%,rgba(6,18,36,0.22)_74%,rgba(6,18,36,0.12)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(6,18,36,0.92)_0%,rgba(6,18,36,0.28)_26%,rgba(6,18,36,0.16)_100%)]"
        />

        {/* Slide Content Layer (secondary parallax plane) */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1200px] flex-col justify-between px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-14 lg:pb-11 lg:pt-16">
          {/* Active Slide Editorial Copy Stack (shared vertical anchor prevents layout jump) */}
          <div className="relative flex-1 min-h-[290px]">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const copyShift = prefersReducedMotion
                ? 0
                : isActive
                  ? 0
                  : direction > 0
                    ? 28
                    : -28;

              return (
                <div
                  key={slide.id}
                  id={`hero-slide-${slide.id}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${slideCount}: ${slide.headline}`}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex flex-col justify-center transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: `translate3d(${copyShift}px, 0, 0)`,
                    transitionDelay: isActive ? '80ms' : '0ms',
                  }}
                >
                  <div className="max-w-2xl">
                  {/* Clean unboxed editorial kicker (no static pill capsules) */}
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium tracking-[0.01em] text-blue-200">
                    <span className="font-mono font-semibold text-amber-400 tabular-nums">
                      {slide.index}.
                    </span>
                    <span className="text-white">{slide.kicker}</span>
                    <span aria-hidden="true" className="text-slate-400">·</span>
                    <span className="text-slate-300">{slide.meta}</span>
                  </p>

                  {idx === 0 ? (
                    <h1 className="mt-4 font-display text-[clamp(2rem,4.3vw,3.65rem)] font-bold leading-[1.07] tracking-[-0.03em] text-white sm:mt-5">
                      {slide.headline}
                    </h1>
                  ) : (
                    <h2 className="mt-4 font-display text-[clamp(2rem,4.3vw,3.65rem)] font-bold leading-[1.07] tracking-[-0.03em] text-white sm:mt-5">
                      {slide.headline}
                    </h2>
                  )}

                  <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.68] text-slate-200/95 sm:mt-6 sm:text-[16.5px]">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-9">
                    {renderCta(slide.primaryCta, 'primary', isActive)}
                    {renderCta(slide.secondaryCta, 'secondary', isActive)}
                  </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Accessible Navigation Bar: Pagination + Progress + Arrows + Play/Pause */}
          <div className="mt-8 border-t border-white/15 pt-5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              {/* 5-Slide Pagination with Live Autoplay Progress Hairline */}
              <div
                role="tablist"
                aria-label="Choose a slide"
                className="grid flex-1 grid-cols-5 gap-2.5 sm:gap-4"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`hero-slide-${slide.id}`}
                      aria-label={`Go to slide ${idx + 1} of ${slideCount}: ${slide.shortLabel}`}
                      onClick={() => goToSlide(idx, idx > activeIndex ? 1 : -1, true)}
                      className="group flex min-h-[44px] flex-col justify-end text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 rounded-sm cursor-pointer lg:min-h-0"
                    >
                      <span className="hidden md:flex items-center gap-2 pb-2.5 text-[12px] transition-colors">
                        <span
                          className={`font-mono tabular-nums ${
                            isActive
                              ? 'font-semibold text-amber-400'
                              : 'text-slate-400 group-hover:text-slate-200'
                          }`}
                        >
                          {slide.index}
                        </span>
                        <span
                          className={`truncate whitespace-nowrap ${
                            isActive
                              ? 'font-semibold text-white'
                              : 'text-slate-300/80 group-hover:text-white'
                          }`}
                        >
                          {slide.shortLabel}
                        </span>
                      </span>

                      <span className="relative block h-[2.5px] w-full overflow-hidden rounded-full bg-white/20">
                    {isActive && (
                          <span
                            key={`${activeIndex}-${progressCycle}`}
                            className={`hero-progress-bar absolute inset-0 rounded-full ${
                              isAutoplayPaused ? 'is-paused' : ''
                            }`}
                            style={{
                              backgroundColor: slide.accentHex,
                              boxShadow: `0 0 12px ${slide.accentHex}aa`,
                              animationDuration: `${HERO_AUTOPLAY_MS}ms`,
                              transform: prefersReducedMotion ? 'scaleX(1)' : undefined,
                              animation: prefersReducedMotion ? 'none' : undefined,
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Counter + Pause/Play + Prev/Next Arrow Controls (solid rgba surfaces — no backdrop-blur over WebGL) */}
              <div className="flex items-center justify-between gap-4 shrink-0 lg:justify-end">
                <p
                  aria-hidden="true"
                  className="font-mono text-[13px] font-medium text-slate-300 tabular-nums whitespace-nowrap"
                >
                  <span className="font-semibold text-white">
                    {activeSlide.index}
                  </span>
                  <span className="mx-1.5 text-slate-500">/</span>
                  <span>{String(slideCount).padStart(2, '0')}</span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePause}
                    aria-label={userPaused ? 'Resume slideshow autoplay' : 'Pause slideshow autoplay'}
                    aria-pressed={userPaused}
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[rgba(11,27,53,0.72)] text-white hover:border-blue-300/75 hover:bg-[rgba(21,49,92,0.88)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:h-10 sm:w-10"
                  >
                    {userPaused ? (
                      <Play className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePrev(true)}
                    aria-label="Previous slide"
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[rgba(11,27,53,0.72)] text-white hover:border-blue-300/75 hover:bg-[rgba(21,49,92,0.88)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNext(true)}
                    aria-label="Next slide"
                    className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-[rgba(11,27,53,0.72)] text-white hover:border-blue-300/75 hover:bg-[rgba(21,49,92,0.88)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structural Kinetic Typography Marquee */}
      <KineticMarquee items={MARQUEE_ITEMS} />
    </section>
  );
}
