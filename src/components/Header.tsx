import { Phone } from 'lucide-react';
import logoImg from '../assets/logo.webp';
import { RESTAURANT_INFO } from '../data/menu';

interface HeaderProps {
  onLogoClick: () => void;
}

export function Header({ onLogoClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-royal-gold/20 bg-royal-dark/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold rounded-md"
          aria-label="Retour en haut - ROYAL 72"
        >
          <img
            src={logoImg}
            alt="Logo ROYAL 72"
            width={40}
            height={40}
            className="h-10 w-10 object-contain drop-shadow-[0_2px_8px_rgba(214,173,85,0.28)]"
          />
          <div className="leading-none">
            <span className="block font-display text-sm font-bold tracking-[0.14em] text-gold-gradient sm:text-base">
              {RESTAURANT_INFO.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-royal-beige/80">
              {RESTAURANT_INFO.city}
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigation principale">
          <a
            href="#menu"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-ivory/85 transition-colors hover:text-royal-gold-light"
          >
            Menu
          </a>
          <a
            href="#livraison"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-ivory/85 transition-colors hover:text-royal-gold-light"
          >
            Livraison
          </a>
          <a
            href="#contact"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-royal-ivory/85 transition-colors hover:text-royal-gold-light"
          >
            Contact
          </a>
        </nav>

        <a
          href={RESTAURANT_INFO.phoneHref}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-royal-gold/50 bg-royal-bg/90 px-3.5 py-1.5 text-xs font-semibold text-royal-gold-light shadow-gold-sm transition-all hover:border-royal-gold-light hover:bg-royal-gold hover:text-royal-deep active:scale-95"
          aria-label={`Appeler le ${RESTAURANT_INFO.phoneDisplay}`}
        >
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline">{RESTAURANT_INFO.phoneDisplay}</span>
          <span className="sm:hidden">Appeler</span>
        </a>
      </div>
    </header>
  );
}
