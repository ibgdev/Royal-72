import { useRef } from 'react';
import { ChevronDown, Clock, Truck } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { RESTAURANT_INFO } from '../data/menu';
import { useHeroAnimations } from '../hooks/useGSAPAnimations';
import { RoyalOrnament } from './RoyalOrnament';

interface HeroProps {
  onDiscoverClick: () => void;
}

export function Hero({ onDiscoverClick }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  useHeroAnimations(heroRef);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-[calc(100svh-3.5rem-4rem-env(safe-area-inset-bottom))] flex-col justify-center overflow-hidden border-b border-royal-gold/20 bg-gradient-to-b from-royal-bg via-[#38070B] to-royal-dark sm:min-h-[calc(100svh-4rem-4rem-env(safe-area-inset-bottom))] md:min-h-[calc(100svh-4rem)]"
    >
      {/* Ambient radial lighting inspired by original flyer */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 28%, rgba(214, 173, 85, 0.16) 0%, rgba(120, 20, 24, 0.25) 36%, transparent 72%)',
        }}
      />

      {/* Subtle floating gold ember particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="ember-dot absolute left-[12%] top-[24%] h-1.5 w-1.5 rounded-full bg-royal-gold-light/60" />
        <span
          className="ember-dot absolute right-[14%] top-[20%] h-1 w-1 rounded-full bg-royal-gold/70"
          style={{ animationDelay: '1.6s' }}
        />
        <span
          className="ember-dot absolute left-[22%] bottom-[22%] h-1 w-1 rounded-full bg-royal-gold-light/45"
          style={{ animationDelay: '3s' }}
        />
        <span
          className="ember-dot absolute right-[20%] bottom-[28%] h-1.5 w-1.5 rounded-full bg-royal-gold/55"
          style={{ animationDelay: '2.2s' }}
        />
      </div>

      {/* Subtle double inner gold border frame */}
      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-4 sm:px-6 sm:py-8">
        <div className="royal-frame flex flex-1 flex-col items-center justify-center rounded-sm border border-royal-gold/25 bg-royal-dark/35 px-5 py-7 text-center backdrop-blur-[2px] sm:flex-initial sm:px-10 sm:py-12">
          <div className="hero-ornament mb-3 w-full">
            <RoyalOrnament />
          </div>

          <img
            src={logoImg}
            alt="ROYAL 72"
            width={168}
            height={172}
            className="hero-logo h-32 w-auto object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)] sm:h-40 md:h-44"
          />

          <div className="hero-title mt-2">
            <h1 className="font-display text-2xl font-bold tracking-[0.14em] text-gold-gradient sm:text-3xl md:text-4xl">
              {RESTAURANT_INFO.name}
            </h1>
            <p className="mt-1 font-serif text-lg italic text-royal-gold-light/90 sm:text-xl">
              Bienvenue à notre menu
            </p>
          </div>

          <p className="hero-meta mt-3 max-w-md text-sm leading-relaxed text-royal-beige sm:text-[15px]">
            {RESTAURANT_INFO.tagline}
          </p>

          {/* Hours & Delivery badges */}
          <div className="hero-meta mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-royal-gold/40 bg-royal-bg/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-royal-ivory">
              <Clock className="h-3.5 w-3.5 text-royal-gold" />
              <span>7J/7, de 18h à 23h</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-royal-gold/40 bg-royal-gold/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-royal-gold-light">
              <Truck className="h-3.5 w-3.5 text-royal-gold-light" />
              <span>{RESTAURANT_INFO.deliveryLabel}</span>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onDiscoverClick}
            className="hero-cta mt-6 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-7 py-3 text-sm font-bold uppercase tracking-[0.12em] text-royal-deep shadow-gold transition-transform duration-200 hover:brightness-105 active:scale-[0.97]"
          >
            <span>Découvrir notre menu</span>
            <ChevronDown className="h-4 w-4" />
          </button>

          {/* Subtle scroll indicator */}
          <div
            className="hero-scroll mt-5 flex flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.22em] text-royal-beige/70"
            aria-hidden="true"
          >
            <span>Défiler</span>
            <ChevronDown className="hero-scroll-chevron h-3.5 w-3.5 text-royal-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
