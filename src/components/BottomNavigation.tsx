import { LayoutGrid, Phone, UtensilsCrossed } from 'lucide-react';

interface BottomNavigationProps {
  onMenuClick: () => void;
  onCategoriesClick: () => void;
  onContactClick: () => void;
}

export function BottomNavigation({
  onMenuClick,
  onCategoriesClick,
  onContactClick,
}: BottomNavigationProps) {
  return (
    <nav
      aria-label="Navigation rapide mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-royal-gold/30 bg-royal-dark/96 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal-ivory/90 transition-colors active:text-royal-gold-light"
        >
          <UtensilsCrossed className="h-5 w-5 text-royal-gold" />
          <span>Menu</span>
        </button>

        <button
          type="button"
          onClick={onCategoriesClick}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal-ivory/90 transition-colors active:text-royal-gold-light"
        >
          <LayoutGrid className="h-5 w-5 text-royal-gold" />
          <span>Catégories</span>
        </button>

        <button
          type="button"
          onClick={onContactClick}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-royal-gold-light transition-colors active:text-royal-ivory"
        >
          <Phone className="h-5 w-5 text-royal-gold-light" />
          <span>Contact</span>
        </button>
      </div>
    </nav>
  );
}
