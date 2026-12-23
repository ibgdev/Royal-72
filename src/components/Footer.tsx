import logoImg from '../assets/logo.webp';
import { RESTAURANT_INFO } from '../data/menu';
import { RoyalOrnament } from './RoyalOrnament';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-royal-gold/25 bg-royal-deep/90 pb-24 pt-10 text-center md:pb-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <img
          src={logoImg}
          alt="Logo ROYAL 72"
          width={76}
          height={78}
          loading="lazy"
          className="mx-auto h-16 w-auto object-contain opacity-95 drop-shadow-[0_4px_14px_rgba(214,173,85,0.25)]"
        />

        <p className="mt-2 font-display text-lg font-bold tracking-[0.16em] text-gold-gradient">
          {RESTAURANT_INFO.name}
        </p>

        <RoyalOrnament className="my-4" />

        <div className="flex flex-col items-center gap-1.5 text-sm text-royal-beige">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="font-semibold tracking-wider text-royal-gold-light hover:underline"
          >
            {RESTAURANT_INFO.phoneDisplay}
          </a>
          <p>{RESTAURANT_INFO.hoursFull}</p>
          <p>
            {RESTAURANT_INFO.serviceArea} • {RESTAURANT_INFO.deliveryLabel}
          </p>
        </div>

        <p className="mt-6 text-[11px] tracking-wide text-royal-beige/60">
          © {year} {RESTAURANT_INFO.name} — Le Mans. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
