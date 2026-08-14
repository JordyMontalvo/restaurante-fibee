import React, { useState } from 'react';
import { SlidersHorizontal, Sparkles, LayoutGrid, Eye } from 'lucide-react';
import { Dish } from '../../types/menu';
import { DishGridCard } from './DishGridCard';

interface DishGridProps {
  dishes: Dish[];
  categoryTitle: string;
  primaryColor?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
  onOpenDetails: (dish: Dish) => void;
  onSwitchToShowcase: () => void;
}

export const DishGrid: React.FC<DishGridProps> = ({
  dishes,
  categoryTitle,
  primaryColor = '#F59E0B',
  favorites,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails,
  onSwitchToShowcase
}) => {
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'popular'>('default');
  const [showFilters, setShowFilters] = useState(false);

  // Sorting
  const sortedDishes = [...dishes].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'popular') return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    return 0;
  });

  return (
    <section className="w-full px-4 py-4" aria-label="Catálogo completo de platillos">
      {/* Title & Filter Bar */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-extrabold text-white uppercase tracking-wider font-heading">
            {categoryTitle}
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-zinc-400 text-[10px] font-bold">
            {sortedDishes.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Switch to 3D Showcase */}
          <button
            onClick={onSwitchToShowcase}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors btn-press"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Ver Vitrina 3D</span>
            <span className="sm:hidden">Vitrina</span>
          </button>

          {/* Filter Dropdown trigger */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full border transition-all btn-press ${
              showFilters
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'text-zinc-400 bg-white/5 hover:bg-white/10 border-white/10'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filtros</span>
          </button>
        </div>
      </div>

      {/* Filter Options Bar (Expandable) */}
      {showFilters && (
        <div className="flex items-center gap-2 p-2 mb-4 overflow-x-auto rounded-2xl bg-white/5 border border-white/10 no-scrollbar">
          <span className="text-[11px] text-zinc-400 font-medium pl-1 shrink-0">Ordenar:</span>
          <button
            onClick={() => setSortBy('default')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
              sortBy === 'default' ? 'bg-amber-500 text-black font-bold' : 'text-zinc-300 bg-white/5'
            }`}
          >
            Recomendados
          </button>
          <button
            onClick={() => setSortBy('popular')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
              sortBy === 'popular' ? 'bg-amber-500 text-black font-bold' : 'text-zinc-300 bg-white/5'
            }`}
          >
            🔥 Más pedidos
          </button>
          <button
            onClick={() => setSortBy('price-asc')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
              sortBy === 'price-asc' ? 'bg-amber-500 text-black font-bold' : 'text-zinc-300 bg-white/5'
            }`}
          >
            Precio: Menor a Mayor
          </button>
          <button
            onClick={() => setSortBy('price-desc')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-all ${
              sortBy === 'price-desc' ? 'bg-amber-500 text-black font-bold' : 'text-zinc-300 bg-white/5'
            }`}
          >
            Precio: Mayor a Menor
          </button>
        </div>
      )}

      {/* Grid: 2 columns on mobile, 3 on tablet, 4 on desktop */}
      {sortedDishes.length > 0 ? (
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {sortedDishes.map((dish) => (
            <DishGridCard
              key={dish.id}
              dish={dish}
              primaryColor={primaryColor}
              isFavorite={favorites.includes(dish.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center text-zinc-400">
          <Sparkles className="w-10 h-10 mx-auto mb-2 text-zinc-600" />
          <p className="text-sm font-semibold text-zinc-300">No se encontraron platillos</p>
          <p className="text-xs text-zinc-500 mt-0.5">Intenta con otro término o categoría</p>
        </div>
      )}
    </section>
  );
};
