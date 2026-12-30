import { type ReactNode, useEffect, useRef, useState } from 'react';

interface KineticLineProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Masked vertical kinetic line reveal using GPU-composited transform & opacity.
 * Triggered cleanly via IntersectionObserver with immediate visibility fallback.
 */
export function KineticLine({ children, delayMs = 0, className = '' }: KineticLineProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`inline-block overflow-hidden align-bottom ${className}`}>
      <span
        style={{
          transitionDelay: `${delayMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`inline-block transition-[transform,opacity] duration-700 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-[105%] opacity-0'
        }`}
      >
        {children}
      </span>
    </span>
  );
}

interface KineticWordCycleProps {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
}

/**
 * Smooth vertical rolling word switcher for hero kinetic display headlines.
 */
export function KineticWordCycle({
  words,
  intervalMs = 2800,
  className = '',
}: KineticWordCycleProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      if (reduced) return;
    }

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span className={`inline-flex overflow-hidden align-baseline ${className}`}>
      <span key={words[index]} className="animate-kinetic-word inline-block">
        {words[index]}
      </span>
    </span>
  );
}

interface KineticMarqueeProps {
  items: readonly string[];
}

/**
 * Clean single-row infinite kinetic typography band showcasing real core domains.
 * Pauses smoothly on hover and respects prefers-reduced-motion.
 */
export function KineticMarquee({ items }: KineticMarqueeProps) {
  return (
    <div
      aria-label="Core technology capabilities"
      className="kinetic-marquee-wrapper overflow-hidden border-y border-slate-200 bg-white py-4"
    >
      <div className="animate-kinetic-marquee flex items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center gap-8 pr-8"
          >
            {items.map((item) => (
              <span key={`${dupIndex}-${item}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="font-display text-[15px] font-semibold tracking-[-0.015em] text-navy-950 transition-colors hover:text-cobalt-600 sm:text-[16px]">
                  {item}
                </span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cobalt-600/40" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface KineticDriftProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  strength?: number;
  className?: string;
}

/**
 * Subtle scroll-linked horizontal kinetic drift using passive scroll + rAF.
 * Pure GPU transform only; respects prefers-reduced-motion.
 */
export function KineticDrift({
  children,
  direction = 'left',
  strength = 18,
  className = '',
}: KineticDriftProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

    let rafId = 0;

    const update = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewH = window.innerHeight || 900;
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - viewH * 0.5) / viewH));
      const next = progress * strength * (direction === 'left' ? 1 : -1);
      setOffset(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [direction, strength]);

  return (
    <div ref={ref} className={`overflow-x-clip ${className}`}>
      <div
        style={{
          transform: `translate3d(${offset.toFixed(2)}px, 0, 0)`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
