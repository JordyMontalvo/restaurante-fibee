import React, { useState } from 'react';
import { X, Heart, Plus, Minus, ShoppingBag, Clock, Flame, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { Dish } from '../../types/menu';
import confetti from 'canvas-confetti';

interface DishDetailModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  primaryColor?: string;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number, notes?: string) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  dish,
  isOpen,
  onClose,
  primaryColor = '#F59E0B',
  isFavorite,
  onToggleFavorite,
  onAddToCart
}) => {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [isAdded, setIsAdded] = useState(false);

  if (!isOpen || !dish) return null;

  const handleAdd = () => {
    onAddToCart(dish, quantity, notes);
    setIsAdded(true);

    try {
      confetti({
        particleCount: 30,
        spread: 70,
        origin: { y: 0.7 },
        colors: [primaryColor, '#FFD700', '#10B981']
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsAdded(false);
      setQuantity(1);
      setNotes('');
      onClose();
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] max-h-[90vh] overflow-y-auto bg-[#FAF5ED] text-zinc-900 rounded-t-[36px] sm:rounded-[36px] p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-300 no-scrollbar"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between sticky top-0 z-30 pb-2 bg-[#FAF5ED]/90 backdrop-blur-sm">
          {dish.badge ? (
            <span className="px-3 py-1 text-xs font-bold text-amber-900 bg-amber-500/20 border border-amber-500/30 rounded-full flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-600" />
              {dish.badge}
            </span>
          ) : (
            <span className="px-3 py-1 text-xs font-semibold text-zinc-700 bg-zinc-200 rounded-full">
              Detalle del Platillo
            </span>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(dish.id)}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white shadow-sm hover:bg-zinc-100 text-zinc-600 transition-colors btn-press"
              aria-label="Guardar favorito"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-zinc-500'
                }`}
              />
            </button>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white shadow-sm hover:bg-zinc-100 text-zinc-700 transition-colors btn-press"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Floating Dish Image Presentation */}
        <div className="relative flex flex-col items-center justify-center my-4 py-2">
          <div className="w-[240px] h-[190px] flex items-center justify-center animate-float">
            <img
              src={dish.image}
              alt={dish.name}
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.22)]"
            />
          </div>
          <div className="w-[180px] h-[14px] bg-black/25 rounded-[100%] filter blur-md -mt-2 animate-shadow pointer-events-none" />
        </div>

        {/* Title, Category & Price */}
        <div className="mt-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-2xl font-black text-zinc-900 font-heading">
              {dish.name}
            </h3>
            <div className="text-xl font-black text-zinc-950 font-heading shrink-0">
              S/ {dish.price.toFixed(2)}
            </div>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-zinc-600">
            {dish.description}
          </p>
        </div>

        {/* Meta badges: time, calories, spice */}
        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-zinc-600">
          {dish.prepTime && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-200/80 text-[11px] font-medium">
              <Clock className="w-3 h-3 text-zinc-500" />
              {dish.prepTime}
            </span>
          )}
          {dish.calories && (
            <span className="px-2.5 py-1 rounded-full bg-zinc-200/80 text-[11px] font-medium">
              🔥 {dish.calories}
            </span>
          )}
          {dish.spicyLevel ? (
            <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-[11px] font-medium">
              Picante: {'🌶️'.repeat(dish.spicyLevel)}
            </span>
          ) : null}
        </div>

        {/* Ingredients Chips */}
        {dish.ingredients && dish.ingredients.length > 0 && (
          <div className="mt-4 pt-3 border-t border-zinc-200/70">
            <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Ingredientes Principales</span>
            </h4>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {dish.ingredients.map((ing, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 text-[11px] font-medium bg-white text-zinc-800 rounded-lg shadow-sm border border-zinc-200/60"
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Allergens Alert */}
        {dish.allergens && dish.allergens.length > 0 && (
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-amber-900 bg-amber-100/80 px-3 py-1.5 rounded-xl border border-amber-200">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              <strong>Alérgenos:</strong> {dish.allergens.join(', ')}
            </span>
          </div>
        )}

        {/* Kitchen Notes Input */}
        <div className="mt-4">
          <label className="block text-xs font-bold text-zinc-700 mb-1">
            Instrucciones especiales para cocina (opcional):
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej. Sin cebolla, término medio, salsa aparte..."
            className="w-full px-3.5 py-2 text-xs text-zinc-900 bg-white rounded-xl border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Quantity Stepper & Final Action Button */}
        <div className="flex items-center gap-3 mt-5 pt-3 border-t border-zinc-200 sticky bottom-0 bg-[#FAF5ED] pb-1">
          {/* Stepper */}
          <div className="flex items-center bg-zinc-200 rounded-full p-1 shadow-inner shrink-0">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-transparent hover:bg-white text-zinc-800 transition-colors btn-press"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center text-sm font-extrabold text-zinc-900">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-black shadow-sm btn-press"
              style={{ backgroundColor: primaryColor }}
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Primary CTA */}
          <button
            onClick={handleAdd}
            className={`flex-1 py-3 px-4 rounded-2xl font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-lg transition-all duration-200 btn-press ${
              isAdded
                ? 'bg-emerald-500 text-white'
                : 'text-zinc-950 hover:brightness-105'
            }`}
            style={{
              backgroundColor: isAdded ? '#10B981' : primaryColor
            }}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>¡Agregado al pedido!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Agregar · S/ {(dish.price * quantity).toFixed(2)}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
