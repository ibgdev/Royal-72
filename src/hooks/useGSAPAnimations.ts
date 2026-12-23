import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Hero entrance timeline scoped to containerRef using gsap.context()
 */
export function useHeroAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-ornament',
        { opacity: 0, scaleX: 0.4 },
        { opacity: 1, scaleX: 1, duration: 0.7, stagger: 0.08 }
      )
        .fromTo(
          '.hero-logo',
          { opacity: 0, scale: 0.88, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.75 },
          '-=0.45'
        )
        .fromTo(
          '.hero-title',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.42'
        )
        .fromTo(
          '.hero-meta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08 },
          '-=0.36'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 14, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.55 },
          '-=0.28'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        );

      // Gentle infinite float on scroll chevron
      gsap.to('.hero-scroll-chevron', {
        y: 5,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}

/**
 * ScrollTrigger reveal animations for menu sections & cards
 */
export function useMenuScrollAnimations(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Delivery & Contact blocks
      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}
