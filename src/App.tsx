import { useState, useEffect, useMemo } from 'react';
import { RESTAURANTS } from './data/restaurants';
import { Dish, CartItem, RestaurantTenant } from './types/menu';
import { Header } from './components/layout/Header';
import { CategoryPills } from './components/layout/CategoryPills';
import { DishSlider } from './components/showcase/DishSlider';
import { DishGrid } from './components/grid/DishGrid';
import { BottomDock } from './components/layout/BottomDock';
import { DishDetailModal } from './components/modals/DishDetailModal';
import { RestaurantInfoModal } from './components/modals/RestaurantInfoModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { FavoritesDrawer } from './components/modals/FavoritesDrawer';
import { DemoControlBar } from './components/admin/DemoControlBar';

export function App() {
  // 1. Multi-tenant state
  const [currentTenantId, setCurrentTenantId] = useState<string>('brasa-bun');
  const currentTenant: RestaurantTenant = useMemo(() => {
    return RESTAURANTS.find((r) => r.id === currentTenantId) || RESTAURANTS[0];
  }, [currentTenantId]);

  // 2. Navigation and Filter state
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'showcase' | 'grid'>('showcase');
  const [tableNumber, setTableNumber] = useState<string>('04');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [isDesktopFrame, setIsDesktopFrame] = useState<boolean>(true);

  // 3. Modals and Drawers
  const [selectedDetailDish, setSelectedDetailDish] = useState<Dish | null>(null);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState<boolean>(false);

  // 4. Cart and Favorites (State with LocalStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(`fibee_cart_${currentTenantId}`);
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem(`fibee_favs_${currentTenantId}`);
    return saved ? JSON.parse(saved) : ['bb-1']; // default favorite double smash
  });

  // Apply dynamic theme CSS variables whenever tenant changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary', currentTenant.theme.primaryColor);
    root.style.setProperty('--primary-glow', currentTenant.theme.primaryGlow);
    root.style.setProperty('--bg-dark', currentTenant.theme.bgDark);
    root.style.setProperty('--bg-card-light', currentTenant.theme.cardBg);
    root.style.setProperty('--accent', currentTenant.theme.accentColor);
    document.title = `${currentTenant.name} · Menú Digital Interactivo`;
    setSelectedCategoryId('all');
  }, [currentTenant]);

  // Save cart & favs
  useEffect(() => {
    localStorage.setItem(`fibee_cart_${currentTenantId}`, JSON.stringify(cart));
  }, [cart, currentTenantId]);

  useEffect(() => {
    localStorage.setItem(`fibee_favs_${currentTenantId}`, JSON.stringify(favorites));
  }, [favorites, currentTenantId]);

  // Filtered dishes
  const filteredDishes = useMemo(() => {
    let list = currentTenant.dishes;

    if (selectedCategoryId !== 'all') {
      list = list.filter((d) => d.category === selectedCategoryId);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.ingredients?.some((ing) => ing.toLowerCase().includes(q))
      );
    }

    return list;
  }, [currentTenant, selectedCategoryId, searchQuery]);

  // Cart operations
  const handleAddToCart = (dish: Dish, quantity: number, notes?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id
            ? { ...item, quantity: item.quantity + quantity, notes: notes || item.notes }
            : item
        );
      }
      return [...prev, { dish, quantity, notes }];
    });
  };

  const handleUpdateQuantity = (dishId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.dish.id === dishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (dishId: string) => {
    setCart((prev) => prev.filter((item) => item.dish.id !== dishId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Favorites operations
  const handleToggleFavorite = (dishId: string) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  };

  // Tab dock handler
  const handleTabChange = (tab: 'home' | 'menu' | 'cart' | 'favorites' | 'info') => {
    if (tab === 'home') {
      setViewMode('showcase');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'menu') {
      setViewMode('grid');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'cart') {
      setIsCartOpen(true);
    } else if (tab === 'favorites') {
      setIsFavoritesOpen(true);
    } else if (tab === 'info') {
      setIsInfoOpen(true);
    }
  };

  const currentCategoryName =
    selectedCategoryId === 'all'
      ? 'Todos los platillos'
      : currentTenant.categories.find((c) => c.id === selectedCategoryId)?.name || 'Platillos';

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-zinc-100 flex flex-col items-center">
      {/* Top Demo Bar */}
      <DemoControlBar
        tenants={RESTAURANTS}
        currentTenantId={currentTenantId}
        onSelectTenant={(id) => setCurrentTenantId(id)}
        viewMode={viewMode}
        onToggleViewMode={(mode) => setViewMode(mode)}
        isDesktopFrame={isDesktopFrame}
        onToggleDesktopFrame={() => setIsDesktopFrame(!isDesktopFrame)}
      />

      {/* Main Web App Wrapper */}
      <main
        className={`w-full transition-all duration-300 ${
          isDesktopFrame
            ? 'max-w-[440px] my-0 sm:my-4 sm:rounded-[36px] sm:border sm:border-white/10 sm:shadow-2xl overflow-hidden'
            : 'max-w-4xl'
        }`}
        style={{
          backgroundColor: currentTenant.theme.bgDark,
          minHeight: '100vh'
        }}
      >
        {/* Header */}
        <Header
          tenant={currentTenant}
          tableNumber={tableNumber}
          onOpenInfo={() => setIsInfoOpen(true)}
          onToggleSearch={() => setIsSearching(!isSearching)}
          isSearching={isSearching}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* Category Pills Bar */}
        <CategoryPills
          categories={currentTenant.categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(id) => {
            setSelectedCategoryId(id);
            setSearchQuery('');
          }}
          primaryColor={currentTenant.theme.primaryColor}
        />

        {/* Main Content: Showcase vs Grid */}
        <div className="pb-28 pt-2">
          {viewMode === 'showcase' && !searchQuery ? (
            <DishSlider
              dishes={filteredDishes}
              primaryColor={currentTenant.theme.primaryColor}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onOpenDetails={(dish) => setSelectedDetailDish(dish)}
              onSwitchToGrid={() => setViewMode('grid')}
            />
          ) : (
            <DishGrid
              dishes={filteredDishes}
              categoryTitle={currentCategoryName}
              primaryColor={currentTenant.theme.primaryColor}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onOpenDetails={(dish) => setSelectedDetailDish(dish)}
              onSwitchToShowcase={() => setViewMode('showcase')}
            />
          )}
        </div>

        {/* Floating Bottom Dock */}
        <BottomDock
          activeTab={viewMode === 'showcase' ? 'home' : 'menu'}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          favoritesCount={favorites.length}
          onTabChange={handleTabChange}
          primaryColor={currentTenant.theme.primaryColor}
        />
      </main>

      {/* Modals & Drawers */}
      <DishDetailModal
        dish={selectedDetailDish}
        isOpen={!!selectedDetailDish}
        onClose={() => setSelectedDetailDish(null)}
        primaryColor={currentTenant.theme.primaryColor}
        isFavorite={selectedDetailDish ? favorites.includes(selectedDetailDish.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <RestaurantInfoModal
        tenant={currentTenant}
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        tableNumber={tableNumber}
        onChangeTable={setTableNumber}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        tenant={currentTenant}
        tableNumber={tableNumber}
        onChangeTable={setTableNumber}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        primaryColor={currentTenant.theme.primaryColor}
      />

      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        dishes={currentTenant.dishes}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        onOpenDetails={(dish) => setSelectedDetailDish(dish)}
        primaryColor={currentTenant.theme.primaryColor}
      />
    </div>
  );
}
export default App;
