import React from 'react';
import { X, Heart, Plus, Trash2 } from 'lucide-react';
import { Dish } from '../../types/menu';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  dishes: Dish[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
  onOpenDetails: (dish: Dish) => void;
  primaryColor?: string;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  dishes,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails,
  primaryColor = '#F59E0B'
}) => {
  if (!isOpen) return null;

  const favoriteDishes = dishes.filter((d) => favorites.includes(d.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] max-h-[85vh] bg-[#17181F] text-zinc-100 rounded-t-[32px] sm:rounded-[32px] p-5 shadow-2xl flex flex-col justify-between border border-white/10 no-scrollbar"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-red-500 text-red-500" />
            <h3 className="text-base font-extrabold text-white font-heading">
              Tus Platillos Favoritos ({favoriteDishes.length})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors btn-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Favorite Items */}
        <div className="flex-1 overflow-y-auto py-3 space-y-3 no-scrollbar my-2 max-h-[60vh]">
          {favoriteDishes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-zinc-400">
              <Heart className="w-12 h-12 text-zinc-600 mb-2" />
              <p className="text-sm font-bold text-white">No tienes favoritos guardados</p>
              <p className="text-xs text-zinc-500 max-w-[220px] mt-1">
                Toca el corazón en cualquier platillo de la vitrina o catálogo para guardarlo aquí.
              </p>
            </div>
          ) : (
            favoriteDishes.map((dish) => (
              <div
                key={dish.id}
                onClick={() => onOpenDetails(dish)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/15 transition-all cursor-pointer btn-press"
              >
                {/* Image */}
                <div className="w-14 h-14 rounded-xl bg-white/10 p-1 flex items-center justify-center shrink-0">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-white truncate font-heading">
                    {dish.name}
                  </h4>
                  <p className="text-[10px] text-zinc-400 line-clamp-1 mt-0.5">
                    {dish.description}
                  </p>
                  <div className="text-xs font-black text-amber-400 mt-1 font-heading">
                    S/ {dish.price.toFixed(2)}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onAddToCart(dish, 1)}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-black font-bold shadow-md transition-transform active:scale-95"
                    style={{ backgroundColor: primaryColor }}
                    title="Agregar al pedido"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </button>

                  <button
                    onClick={() => onToggleFavorite(dish.id)}
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-red-400 transition-colors"
                    title="Quitar de favoritos"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Continuar Explorando
          </button>
        </div>
      </div>
    </div>
  );
};
