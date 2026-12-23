import { MapPin, Phone, Truck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';

export function DeliveryBanner() {
  return (
    <section id="livraison" className="py-6 sm:py-8">
      <div className="reveal-block royal-frame overflow-hidden rounded-xl border border-royal-gold/45 bg-gradient-to-br from-[#5B0D13] via-royal-bg to-royal-dark p-6 text-center shadow-royal sm:p-8">
        <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-royal-gold/50 bg-royal-gold/15 text-royal-gold-light shadow-gold-sm">
          <Truck className="h-6 w-6" />
        </div>

        <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.12em] text-gold-gradient sm:text-3xl">
          LIVRAISON OFFERTE
        </h2>

        <p className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-royal-ivory/95 sm:text-base">
          <MapPin className="h-4 w-4 text-royal-gold" />
          <span>{RESTAURANT_INFO.serviceArea}</span>
        </p>

        <div className="mt-5">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-6 py-3 text-base font-bold tracking-wider text-royal-deep shadow-gold transition-transform hover:brightness-105 active:scale-[0.97]"
          >
            <Phone className="h-4 w-4" />
            <span>{RESTAURANT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
