import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Phone, Sparkles, X } from 'lucide-react';
import { MenuItemData, RESTAURANT_INFO } from '../data/menu';
import { prefersReducedMotion } from '../hooks/useGSAPAnimations';

interface FoodModalProps {
  item: MenuItemData | null;
  onClose: () => void;
}

export function FoodModal({ item, onClose }: FoodModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const overlay = overlayRef.current;
    const sheet = sheetRef.current;

    if (!overlay || !sheet || prefersReducedMotion()) {
      isClosingRef.current = false;
      onClose();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        isClosingRef.current = false;
        onClose();
      },
    });

    tl.to(sheet, {
      y: 40,
      opacity: 0,
      scale: 0.97,
      duration: 0.22,
      ease: 'power2.in',
    }).to(
      overlay,
      {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      },
      '-=0.14'
    );
  }, [onClose]);

  useEffect(() => {
    if (!item) return;
    isClosingRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);

    // Entrance animation
    const overlay = overlayRef.current;
    const sheet = sheetRef.current;
    if (overlay && sheet && !prefersReducedMotion()) {
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: 'power2.out' }
      );
      gsap.fromTo(
        sheet,
        { y: 64, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out' }
      );
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, handleClose]);

  if (!item) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dish-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={handleClose}
    >
      <div
        ref={sheetRef}
        className="royal-frame relative w-full max-w-md overflow-hidden rounded-t-2xl border border-royal-gold/40 bg-gradient-to-b from-royal-bg to-royal-dark shadow-2xl sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile drag handle indicator */}
        <div
          className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-royal-gold/40 sm:hidden"
          aria-hidden="true"
        />

        {/* Close button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold/45 bg-royal-dark/85 text-royal-ivory backdrop-blur-md transition-colors hover:border-royal-gold-light hover:bg-royal-gold hover:text-royal-deep"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Dish image */}
        {item.image && (
          <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden bg-royal-deep sm:mt-0">
            <img
              src={item.image}
              alt={item.name}
              className={`h-full w-full object-cover ${
                item.categoryId === 'tacos' ? 'scale-[1.06] object-[72%_center]' : ''
              }`}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-royal-bg via-royal-bg/50 to-transparent"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Content */}
        <div className="safe-bottom px-5 pb-6 pt-3 sm:px-6 sm:pb-6 sm:pt-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full border border-royal-gold/35 bg-royal-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-gold-light">
                {item.categoryLabel}
              </span>
              <h3
                id="modal-dish-title"
                className="mt-2 font-display text-xl font-bold leading-tight text-royal-ivory sm:text-2xl"
              >
                {item.name}
              </h3>
            </div>
            <span className="shrink-0 font-display text-2xl font-bold text-gold-gradient sm:text-3xl">
              {item.price}
            </span>
          </div>

          {item.description && (
            <p className="mt-3 text-sm leading-relaxed text-royal-beige">
              {item.description}
            </p>
          )}

          {item.extraNote && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-royal-gold/25 bg-royal-dark/70 px-3 py-2 text-xs font-medium text-royal-gold-light">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-royal-gold" />
              <span>{item.extraNote}</span>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-gold-gradient px-5 py-3 text-sm font-bold uppercase tracking-[0.1em] text-royal-deep shadow-gold transition-transform active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              <span>Commander • {RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={handleClose}
              className="inline-flex min-h-[42px] w-full items-center justify-center rounded-full border border-royal-gold/30 bg-transparent px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-royal-beige transition-colors hover:border-royal-gold/60 hover:text-royal-ivory"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
