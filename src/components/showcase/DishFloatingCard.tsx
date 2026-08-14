import React, { useState } from 'react';
import { Heart, ShoppingBag, Plus, Minus, Flame, Sparkles, Clock } from 'lucide-react';
import { Dish } from '../../types/menu';
import confetti from 'canvas-confetti';

interface DishFloatingCardProps {
  dish: Dish;
  primaryColor?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number, notes?: string) => void;
  onOpenDetails: (dish: Dish) => void;
}

export const DishFloatingCard: React.FC<DishFloatingCardProps> = ({
  dish,
  primaryColor = '#F59E0B',
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddedAnim, setIsAddedAnim] = useState(false);

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((q) => Math.min(20, q + 1));
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(dish, quantity);
    setIsAddedAnim(true);

    // Trigger subtle confetti burst from bottom
    try {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.8 },
        colors: [primaryColor, '#FFD700', '#FF6B6B']
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsAddedAnim(false);
      setQuantity(1);
    }, 1200);
  };

  return (
    <div className="relative w-full max-w-[360px] mx-auto select-none transition-all duration-300">
      {/* Main Ivory Card */}
      <div 
        className="relative overflow-hidden rounded-[32px] p-5 shadow-2xl flex flex-col justify-between"
        style={{
          backgroundColor: '#FAF5ED', // Warm cream ivory as in reference screenshot
          minHeight: '490px',
          boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)'
        }}
      >
        {/* Top bar: Badge & Favorite button */}
        <div className="flex items-center justify-between z-20 relative">
          {/* Badge */}
          {dish.badge ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-600/20 text-amber-900 font-bold text-xs shadow-sm">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-600 animate-pulse" />
              <span>{dish.badge}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-200/80 text-zinc-700 font-semibold text-xs">
              <Sparkles className="w-3 h-3 text-amber-600" />
              <span>Sugerencia</span>
            </div>
          )}

          {/* Favorite Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(dish.id);
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/80 hover:bg-white shadow-md transition-all duration-200 btn-press text-zinc-600 hover:text-red-500"
            aria-label="Marcar como favorito"
          >
            <Heart
              className={`w-5 h-5 transition-transform duration-200 ${
                isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'text-zinc-500'
              }`}
            />
          </button>
        </div>

        {/* Central Floating Dish Stage */}
        <div 
          className="relative my-1 cursor-pointer flex flex-col items-center justify-center"
          onClick={() => onOpenDetails(dish)}
          title="Toca para ver detalles e ingredientes"
        >
          {/* Floating Image */}
          <div className="relative z-10 w-[240px] h-[200px] flex items-center justify-center animate-float">
            <img
              src={dish.image}
              alt={dish.name}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:scale-105"
              loading="eager"
            />
          </div>

          {/* Ambient Ground Shadow */}
          <div className="w-[180px] h-[16px] bg-black/30 rounded-[100%] filter blur-md -mt-3 animate-shadow pointer-events-none" />
        </div>

        {/* Dish Information */}
        <div className="z-20 mt-1" onClick={() => onOpenDetails(dish)}>
          <h3 className="text-2xl font-black tracking-tight text-zinc-900 font-heading">
            {dish.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 line-clamp-2">
            {dish.description}
          </p>

          {/* Meta tags: prep time / calories */}
          <div className="flex items-center gap-3 mt-2 text-[11px] text-zinc-500">
            {dish.prepTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-400" />
                {dish.prepTime}
              </span>
            )}
            {dish.calories && <span>• {dish.calories}</span>}
            {dish.spicyLevel ? (
              <span className="text-red-500 font-medium">
                • {'🌶️'.repeat(dish.spicyLevel)}
              </span>
            ) : null}
          </div>
        </div>

        {/* Price and Stepper Row */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-200/80 z-20">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-bold text-zinc-800">S/</span>
            <span className="text-2xl font-black tracking-tight text-zinc-900 font-heading">
              {dish.price.toFixed(2)}
            </span>
          </div>

          {/* Stepper [-] 1 [+] */}
          <div className="flex items-center bg-zinc-200/90 rounded-full p-1 shadow-inner">
            <button
              onClick={handleDecrement}
              className="w-7 h-7 rounded-full flex items-center justify-center bg-transparent hover:bg-white/80 text-zinc-700 transition-colors btn-press"
              aria-label="Disminuir cantidad"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-extrabold text-zinc-800">
              {quantity}
            </span>
            <button
              onClick={handleIncrement}
              className="w-7 h-7 rounded-full flex items-center justify-center bg-amber-500 text-black font-bold transition-all shadow-sm btn-press"
              style={{ backgroundColor: primaryColor }}
              aria-label="Aumentar cantidad"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Primary Action Button: "Agregar al pedido" */}
        <button
          onClick={handleAddToCart}
          className={`w-full mt-3 py-3.5 px-4 rounded-2xl font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg transition-all duration-300 btn-press z-20 ${
            isAddedAnim
              ? 'bg-emerald-500 text-white shadow-emerald-500/30'
              : 'text-zinc-950 shadow-amber-500/25 hover:brightness-105'
          }`}
          style={{
            backgroundColor: isAddedAnim ? '#10B981' : primaryColor
          }}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>
            {isAddedAnim
              ? `¡Agregado (${quantity})!`
              : `Agregar al pedido · S/ ${(dish.price * quantity).toFixed(2)}`}
          </span>
        </button>
      </div>
    </div>
  );
};
