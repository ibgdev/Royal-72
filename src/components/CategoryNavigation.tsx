import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CategoryId, MENU_CATEGORIES } from '../data/menu';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

interface CategoryNavigationProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export function CategoryNavigation({
  activeCategory,
  onSelectCategory,
}: CategoryNavigationProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const activeBtn = buttonRefs.current[activeCategory];
    const container = scrollContainerRef.current;
    const indicator = indicatorRef.current;

    if (!activeBtn || !container || !indicator) return;

    // Scroll active pill into view smoothly inside the horizontal bar
    const btnLeft = activeBtn.offsetLeft;
    const btnWidth = activeBtn.offsetWidth;
    const targetScrollLeft = btnLeft - container.clientWidth / 2 + btnWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });

    // Animate the golden underline indicator
    if (prefersReducedMotion()) {
      gsap.set(indicator, { x: btnLeft, width: btnWidth, opacity: 1 });
    } else {
      gsap.to(indicator, {
        x: btnLeft,
        width: btnWidth,
        opacity: 1,
        duration: 0.35,
        ease: 'power3.out',
      });
    }
  }, [activeCategory]);

  return (
    <div
      id="categories"
      className="sticky top-14 z-30 border-b border-royal-gold/25 bg-royal-dark/95 backdrop-blur-md sm:top-16"
    >
      <div className="mx-auto max-w-5xl">
        <nav
          ref={scrollContainerRef}
          role="tablist"
          aria-label="Catégories du menu"
          className="no-scrollbar relative flex items-center gap-1 overflow-x-auto px-3 py-2 sm:justify-center sm:px-6"
        >
          {/* Animated golden active indicator */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-0 h-[2.5px] rounded-full bg-gold-gradient opacity-0 shadow-[0_0_10px_rgba(245,217,142,0.55)]"
          />

          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`tab-${category.id}`}
                ref={(el) => {
                  buttonRefs.current[category.id] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.id)}
                className={`relative z-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.09em] transition-all sm:px-4 sm:text-[12.5px] ${
                  isActive
                    ? 'bg-royal-gold/15 text-royal-gold-light'
                    : 'text-royal-beige/80 hover:bg-royal-gold/5 hover:text-royal-ivory'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
