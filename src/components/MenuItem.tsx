import { ChevronRight } from 'lucide-react';
import { MenuItemData } from '../data/menu';

interface MenuItemProps {
  item: MenuItemData;
  layout: 'grid' | 'list';
  showThumbnail?: boolean;
  onSelect: (item: MenuItemData) => void;
}

export function MenuItem({
  item,
  layout,
  showThumbnail = true,
  onSelect,
}: MenuItemProps) {
  if (layout === 'grid') {
    return (
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="menu-item-card royal-card royal-card-hover group flex h-full w-full flex-col overflow-hidden rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
        aria-label={`Voir ${item.name}, ${item.price}`}
      >
        {showThumbnail && item.image && (
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-royal-deep/80">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-royal-dark/80 to-transparent"
              aria-hidden="true"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
          <div>
            <h3 className="font-display text-sm font-semibold leading-snug tracking-[0.03em] text-royal-ivory sm:text-[15px]">
              {item.name}
            </h3>
            {item.description && (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-royal-beige/90">
                {item.description}
              </p>
            )}
          </div>

          <div className="mt-1 flex items-center justify-between gap-2 border-t border-royal-gold/15 pt-2">
            <span className="font-display text-base font-bold text-gold-gradient sm:text-lg">
              {item.price}
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-royal-gold/30 text-royal-gold transition-colors group-hover:border-royal-gold group-hover:bg-royal-gold/15">
              <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    );
  }

  // List layout (optimized for mobile scanning)
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="menu-item-card royal-card royal-card-hover group flex w-full items-center gap-3.5 rounded-lg p-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold sm:gap-4 sm:p-4"
      aria-label={`Voir ${item.name}, ${item.price}`}
    >
      {showThumbnail && item.image && (
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-md border border-royal-gold/25 bg-royal-deep/80 sm:h-24 sm:w-28">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-snug tracking-[0.03em] text-royal-ivory sm:text-base">
            {item.name}
          </h3>
          <span className="shrink-0 font-display text-base font-bold text-gold-gradient sm:text-lg">
            {item.price}
          </span>
        </div>

        {item.description && (
          <p className="mt-1 text-xs leading-relaxed text-royal-beige/90 sm:text-[13px]">
            {item.description}
          </p>
        )}

        <div className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-royal-gold/80 transition-colors group-hover:text-royal-gold-light">
          <span>Voir le détail</span>
          <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  );
}
