import { Flame, PlusCircle, Sparkles } from 'lucide-react';
import { MenuCategory, MenuItemData } from '../data/menu';
import { MenuItem } from './MenuItem';
import { RoyalOrnament } from './RoyalOrnament';

interface MenuSectionProps {
  category: MenuCategory;
  onSelectItem: (item: MenuItemData) => void;
}

export function MenuSection({ category, onSelectItem }: MenuSectionProps) {
  const showIndividualThumbnails = !category.heroImage;

  return (
    <section
      id={category.id}
      aria-labelledby={`heading-${category.id}`}
      className="py-8 sm:py-11"
    >
      {/* Category Header */}
      <div className="menu-section-header mb-6 text-center sm:mb-8">
        <RoyalOrnament className="mb-2.5" />
        <h2
          id={`heading-${category.id}`}
          className="font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold-gradient sm:text-3xl"
        >
          {category.label}
        </h2>
        {category.subtitle && (
          <p className="mt-1.5 font-serif text-base italic text-royal-beige/90 sm:text-lg">
            {category.subtitle}
          </p>
        )}
      </div>

      {/* Special Tacos Composition Layout */}
      {category.layout === 'tacos' ? (
        <div className="space-y-5">
          {category.heroImage && (
            <div className="menu-hero-media royal-frame mx-auto max-w-2xl overflow-hidden rounded-lg border border-royal-gold/30 bg-royal-deep shadow-royal">
              <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                <img
                  src={category.heroImage}
                  alt="Tacos ROYAL 72"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-[1.06] object-cover object-[72%_center]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal-dark/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}

          {/* 1 / 2 / 3 viandes pricing cards */}
          <div className="menu-items-group grid grid-cols-3 gap-2.5 sm:gap-4">
            {category.items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem(item)}
                className="menu-item-card royal-card royal-card-hover flex flex-col items-center justify-center rounded-lg px-2 py-4 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold sm:px-4 sm:py-6"
                aria-label={`Tacos ${item.name}, ${item.price}`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-royal-beige sm:text-xs">
                  {item.name}
                </span>
                <span className="mt-1.5 font-display text-2xl font-bold text-gold-gradient sm:text-3xl">
                  {item.price}
                </span>
              </button>
            ))}
          </div>

          {/* Available meats & supplement */}
          <div className="royal-card rounded-lg p-4 sm:p-5">
            {category.meats && (
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-royal-gold-light">
                  <Flame className="h-3.5 w-3.5 text-royal-gold" />
                  <span>Viandes au choix</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.meats.map((meat) => (
                    <span
                      key={meat}
                      className="rounded-full border border-royal-gold/30 bg-royal-bg/90 px-3 py-1 text-xs font-medium text-royal-ivory"
                    >
                      {meat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {category.supplement && (
              <div className="mt-4 flex items-center gap-2.5 border-t border-royal-gold/20 pt-3.5 text-xs font-medium text-royal-gold-light sm:text-sm">
                <Sparkles className="h-4 w-4 shrink-0 text-royal-gold" />
                <span>
                  <strong className="font-semibold text-royal-ivory">Supplément :</strong>{' '}
                  {category.supplement}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Optional shared category showcase image (Pitta, Salades, Boissons) */}
          {category.heroImage && (
            <div className="menu-hero-media royal-frame mx-auto max-w-xl overflow-hidden rounded-lg border border-royal-gold/30 bg-royal-deep shadow-royal">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={category.heroImage}
                  alt={category.label}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal-dark/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}

          {/* Items container */}
          <div
            className={
              category.layout === 'grid'
                ? 'menu-items-group grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4'
                : 'menu-items-group grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4'
            }
          >
            {category.items.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                layout={category.layout === 'grid' ? 'grid' : 'list'}
                showThumbnail={showIndividualThumbnails}
                onSelect={onSelectItem}
              />
            ))}
          </div>

          {/* Optional note (e.g. Burgers: Frites +1,50€) */}
          {category.note && (
            <div className="mx-auto flex max-w-md items-center justify-center gap-2.5 rounded-full border border-royal-gold/45 bg-gradient-to-r from-royal-bg via-royal-gold/15 to-royal-bg px-5 py-2.5 text-center shadow-gold-sm">
              <PlusCircle className="h-4 w-4 shrink-0 text-royal-gold-light" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-royal-ivory sm:text-sm">
                {category.note.title} :{' '}
                <span className="text-royal-gold-light">{category.note.text}</span>
              </span>
            </div>
          )}
        </div>
      )}

      {/* Subtle gold divider below section */}
      <div className="royal-divider mt-10 sm:mt-12" aria-hidden="true" />
    </section>
  );
}
