import React, { useState } from 'react';
import { Heart, Plus, Check, Flame } from 'lucide-react';
import { Dish } from '../../types/menu';
import confetti from 'canvas-confetti';

interface DishGridCardProps {
  dish: Dish;
  primaryColor?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number) => void;
  onOpenDetails: (dish: Dish) => void;
}

export const DishGridCard: React.FC<DishGridCardProps> = ({
  dish,
  primaryColor = '#F59E0B',
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(dish, 1);
    setJustAdded(true);

    try {
      confetti({
        particleCount: 15,
        spread: 45,
        origin: { y: 0.85 },
        colors: [primaryColor, '#FFD700']
      });
    } catch {
      // ignore
    }

    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div
      onClick={() => onOpenDetails(dish)}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#FAF5ED] p-3 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer btn-press border border-black/5"
    >
      {/* Top Image & Favorite */}
      <div className="relative w-full aspect-square flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-black/[0.03] to-black/[0.08]">
        {/* Favorite Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(dish.id);
          }}
          className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full flex items-center justify-center bg-white/80 hover:bg-white text-zinc-600 shadow-sm transition-all btn-press"
          aria-label="Guardar favorito"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-zinc-400'
            }`}
          />
        </button>

        {/* Badge */}
        {dish.badge && (
          <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-950 font-bold text-[9px] border border-amber-500/30 flex items-center gap-0.5 shadow-sm">
            <Flame className="w-2.5 h-2.5 text-amber-700 fill-amber-700" />
            <span>{dish.badge}</span>
          </div>
        )}

        {/* Dish Image with hover micro-zoom */}
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-contain p-2 group-hover:scale-108 transition-transform duration-300 filter drop-shadow-md"
          loading="lazy"
        />
      </div>

      {/* Info Section */}
      <div className="mt-2.5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-extrabold text-zinc-900 tracking-tight font-heading line-clamp-1">
            {dish.name}
          </h4>
          <p className="mt-0.5 text-[11px] text-zinc-600 line-clamp-2 leading-snug">
            {dish.description}
          </p>
        </div>

        {/* Price & Quick Add Button */}
        <div className="flex items-center justify-between mt-3 pt-1.5 border-t border-zinc-200/60">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[10px] font-bold text-zinc-700">S/</span>
            <span className="text-base font-black text-zinc-950 font-heading">
              {dish.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all duration-200 btn-press ${
              justAdded
                ? 'bg-emerald-500 text-white'
                : 'text-zinc-950 hover:scale-110 active:scale-95'
            }`}
            style={{
              backgroundColor: justAdded ? '#10B981' : primaryColor
            }}
            aria-label={`Agregar ${dish.name}`}
          >
            {justAdded ? (
              <Check className="w-4 h-4 stroke-[3]" />
            ) : (
              <Plus className="w-4 h-4 stroke-[3]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
