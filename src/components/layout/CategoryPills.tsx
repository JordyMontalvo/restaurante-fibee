import React, { useRef, useEffect } from 'react';
import { Flame, Sparkles, Beer, IceCream, Fish, Utensils, UtensilsCrossed, Layers } from 'lucide-react';
import { Category } from '../../types/menu';

interface CategoryPillsProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  primaryColor?: string;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case 'flame':
    case 'burger':
      return <Flame className="w-4 h-4" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4" />;
    case 'beer':
      return <Beer className="w-4 h-4" />;
    case 'icecream':
      return <IceCream className="w-4 h-4" />;
    case 'fish':
      return <Fish className="w-4 h-4" />;
    case 'utensils':
      return <Utensils className="w-4 h-4" />;
    default:
      return <UtensilsCrossed className="w-4 h-4" />;
  }
};

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  primaryColor = '#F59E0B'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeBtnRef.current && containerRef.current) {
      const container = containerRef.current;
      const activeBtn = activeBtnRef.current;
      const scrollLeft = activeBtn.offsetLeft - container.offsetWidth / 2 + activeBtn.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  }, [selectedCategoryId]);

  return (
    <nav 
      aria-label="Categorías del menú"
      className="sticky z-30 w-full py-2.5 top-[82px] glass-dark/95 backdrop-blur-md border-y border-white/5"
    >
      <div
        ref={containerRef}
        className="flex items-center gap-2 px-4 overflow-x-auto no-scrollbar scroll-smooth"
      >
        {/* All / Todos chip */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 shrink-0 btn-press ${
            selectedCategoryId === 'all'
              ? 'text-black shadow-lg'
              : 'text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/5'
          }`}
          style={{
            backgroundColor: selectedCategoryId === 'all' ? primaryColor : undefined,
            boxShadow: selectedCategoryId === 'all' ? `0 4px 14px ${primaryColor}66` : undefined
          }}
        >
          <Layers className="w-4 h-4" />
          <span>Todos</span>
        </button>

        {/* Dynamic Categories */}
        {categories.map((cat) => {
          const isSelected = selectedCategoryId === cat.id;
          return (
            <button
              key={cat.id}
              ref={isSelected ? activeBtnRef : null}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 shrink-0 btn-press ${
                isSelected
                  ? 'text-black shadow-lg scale-105'
                  : 'text-zinc-300 bg-white/5 hover:bg-white/10 border border-white/5'
              }`}
              style={{
                backgroundColor: isSelected ? primaryColor : undefined,
                boxShadow: isSelected ? `0 4px 14px ${primaryColor}66` : undefined
              }}
            >
              {getCategoryIcon(cat.iconName)}
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
