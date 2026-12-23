import { useCallback, useRef, useState } from 'react';
import { BottomNavigation } from './components/BottomNavigation';
import { CategoryNavigation } from './components/CategoryNavigation';
import { ContactSection } from './components/ContactSection';
import { DeliveryBanner } from './components/DeliveryBanner';
import { FoodModal } from './components/FoodModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { CategoryId, MENU_CATEGORIES, MenuItemData } from './data/menu';
import { prefersReducedMotion, useMenuScrollAnimations } from './hooks/useGSAPAnimations';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('riz-crousty');
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useMenuScrollAnimations(mainRef);

  const currentCategory =
    MENU_CATEGORIES.find((category) => category.id === activeCategory) ?? MENU_CATEGORIES[0];

  const scrollToCategories = useCallback(() => {
    const nav = document.getElementById('categories');
    if (!nav) return;
    const headerHeight = window.innerWidth >= 640 ? 64 : 56;
    const navTop = nav.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({
      top: Math.max(0, navTop),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const handleSelectCategory = useCallback(
    (id: CategoryId) => {
      setActiveCategory(id);
      const nav = document.getElementById('categories');
      if (nav) {
        const headerHeight = window.innerWidth >= 640 ? 64 : 56;
        const rect = nav.getBoundingClientRect();
        // Only scroll if user is scrolled below the menu start or above the category bar
        if (Math.abs(rect.top - headerHeight) > 8) {
          const targetTop = Math.max(0, rect.top + window.scrollY - headerHeight);
          window.scrollTo({
            top: targetTop,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          });
        }
      }
    },
    []
  );

  const handleLogoClick = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, []);

  const handleDiscoverClick = useCallback(() => {
    scrollToCategories();
  }, [scrollToCategories]);

  const handleCategoriesClick = useCallback(() => {
    scrollToCategories();
  }, [scrollToCategories]);

  const handleContactClick = useCallback(() => {
    const target = document.getElementById('contact');
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  return (
    <div className="relative z-10 min-h-screen text-royal-ivory">
      <Header onLogoClick={handleLogoClick} />

      <Hero onDiscoverClick={handleDiscoverClick} />

      <CategoryNavigation
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <main ref={mainRef} id="menu" className="mx-auto max-w-5xl px-4 sm:px-6">
        <div
          key={currentCategory.id}
          role="tabpanel"
          aria-labelledby={`tab-${currentCategory.id}`}
          className="category-panel-enter min-h-[420px]"
        >
          <MenuSection category={currentCategory} onSelectItem={setSelectedItem} />
        </div>

        <DeliveryBanner />
        <ContactSection />
      </main>

      <Footer />

      <BottomNavigation
        onMenuClick={handleDiscoverClick}
        onCategoriesClick={handleCategoriesClick}
        onContactClick={handleContactClick}
      />

      <FoodModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

export default App;
