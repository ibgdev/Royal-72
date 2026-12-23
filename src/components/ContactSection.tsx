import { Clock, MapPin, Phone, Truck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';
import { RoyalOrnament } from './RoyalOrnament';

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="heading-contact" className="py-8 sm:py-10">
      <div className="reveal-block royal-card royal-frame rounded-xl p-6 text-center sm:p-8">
        <RoyalOrnament className="mb-3" />
        <h2
          id="heading-contact"
          className="font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold-gradient sm:text-3xl"
        >
          Commander & Contact
        </h2>
        <p className="mt-2 font-serif text-base italic text-royal-beige sm:text-lg">
          Appelez-nous directement pour passer votre commande
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-lg border border-royal-gold/25 bg-royal-dark/65 p-3.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal-gold" />
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-beige/80">
                Horaires
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-royal-ivory">
                {RESTAURANT_INFO.hoursFull}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-royal-gold/25 bg-royal-dark/65 p-3.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-gold" />
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-beige/80">
                Zone desservie
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-royal-ivory">
                {RESTAURANT_INFO.serviceArea}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-royal-gold/25 bg-royal-dark/65 p-3.5">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-royal-gold" />
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-beige/80">
                Livraison
              </span>
              <span className="mt-0.5 block text-sm font-semibold text-royal-gold-light">
                {RESTAURANT_INFO.deliveryLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[52px] w-full max-w-sm items-center justify-center gap-3 rounded-full bg-gold-gradient px-7 py-3.5 text-base font-bold tracking-wider text-royal-deep shadow-gold transition-transform hover:brightness-105 active:scale-[0.97]"
          >
            <Phone className="h-5 w-5" />
            <span>Appeler le {RESTAURANT_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
