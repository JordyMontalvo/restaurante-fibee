import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Dish } from '../../types/menu';
import { DishFloatingCard } from './DishFloatingCard';

interface DishSliderProps {
  dishes: Dish[];
  primaryColor?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (dish: Dish, quantity: number, notes?: string) => void;
  onOpenDetails: (dish: Dish) => void;
  onSwitchToGrid: () => void;
}

export const DishSlider: React.FC<DishSliderProps> = ({
  dishes,
  primaryColor = '#F59E0B',
  favorites,
  onToggleFavorite,
  onAddToCart,
  onOpenDetails,
  onSwitchToGrid
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Reset slider index if dishes list changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [dishes]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 45;

    if (distance > minSwipeDistance && currentIndex < dishes.length - 1) {
      // Next
      setCurrentIndex((prev) => prev + 1);
    } else if (distance < -minSwipeDistance && currentIndex > 0) {
      // Prev
      setCurrentIndex((prev) => prev - 1);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleNext = () => {
    if (currentIndex < dishes.length - 1) setCurrentIndex((i) => i + 1);
  };

  if (dishes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-zinc-400">
        <Sparkles className="w-12 h-12 mb-3 text-amber-500/60 animate-bounce" />
        <p className="text-base font-semibold text-white">No hay platillos en esta categoría</p>
        <p className="text-xs text-zinc-500 mt-1">Prueba seleccionando otra sección del menú</p>
      </div>
    );
  }

  const currentDish = dishes[currentIndex];

  return (
    <section className="relative w-full py-4 overflow-hidden" aria-label="Vitrina interactiva de platillos">
      {/* Top Slider Counter and View Mode indicator */}
      <div className="flex items-center justify-between px-6 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
            Vitrina 3D ({currentIndex + 1}/{dishes.length})
          </span>
        </div>

        <button
          onClick={onSwitchToGrid}
          className="text-xs font-semibold text-zinc-400 hover:text-white flex items-center gap-1 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-full border border-white/10 transition-colors"
        >
          <span>Ver catálogo</span>
          <span className="text-amber-400 font-bold">▦</span>
        </button>
      </div>

      {/* Main Slide Card Container with Touch listeners */}
      <div
        className="relative flex items-center justify-center px-4"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Desktop Previous Button */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrev}
            className="absolute left-1 z-30 hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/15 transition-all shadow-xl hover:scale-110 btn-press"
            aria-label="Platillo anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* The Active Card */}
        <div className="w-full flex justify-center transition-all duration-300">
          <DishFloatingCard
            key={currentDish.id}
            dish={currentDish}
            primaryColor={primaryColor}
            isFavorite={favorites.includes(currentDish.id)}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onOpenDetails={onOpenDetails}
          />
        </div>

        {/* Desktop Next Button */}
        {currentIndex < dishes.length - 1 && (
          <button
            onClick={handleNext}
            className="absolute right-1 z-30 hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/15 transition-all shadow-xl hover:scale-110 btn-press"
            aria-label="Siguiente platillo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Bottom Slider Pagination Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-5">
        {dishes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentIndex
                ? 'w-6 h-2 bg-amber-400 shadow-md shadow-amber-500/50'
                : 'w-2 h-2 bg-zinc-600 hover:bg-zinc-400'
            }`}
            style={{
              backgroundColor: idx === currentIndex ? primaryColor : undefined
            }}
            aria-label={`Ir al platillo ${idx + 1}`}
          />
        ))}
      </div>

      {/* Swipe Hand Gesture Hint (Matching Brasa Bun screenshot: "Desliza para ver más") */}
      <div className="flex items-center justify-center gap-2 mt-3 text-xs text-zinc-400 font-medium opacity-85">
        <span>Desliza para ver más</span>
        <span className="inline-block animate-bounce text-amber-400">👉</span>
      </div>
    </section>
  );
};
