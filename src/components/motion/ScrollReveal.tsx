'use client';

import React, { useEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
}

export function ScrollReveal({
  children,
  className = '',
  y = 18,
  delay = 0,
  duration = 0.65,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();

        import('gsap').then(({ default: gsap }) => {
          if (cancelled || !ref.current) return;
          const ctx = gsap.context(() => {
            gsap.fromTo(
              el,
              { y },
              {
                y: 0,
                duration,
                delay,
                ease: 'power3.out',
                clearProps: 'transform',
              }
            );
          }, el);
          revertFn = () => ctx.revert();
        });
      },
      { rootMargin: '60px 0px', threshold: 0.05 }
    );

    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      revertFn?.();
    };
  }, [y, delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
