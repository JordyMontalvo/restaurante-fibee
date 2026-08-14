import React from 'react';
import { Home, Utensils, ShoppingBag, Heart, Store } from 'lucide-react';

interface BottomDockProps {
  activeTab: 'home' | 'menu' | 'cart' | 'favorites' | 'info';
  cartCount: number;
  favoritesCount: number;
  onTabChange: (tab: 'home' | 'menu' | 'cart' | 'favorites' | 'info') => void;
  primaryColor?: string;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeTab,
  cartCount,
  favoritesCount,
  onTabChange,
  primaryColor = '#F59E0B'
}) => {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 w-full max-w-[480px] mx-auto px-4 pb-4 pt-2 pointer-events-none"
    >
      {/* Floating Glass Dock */}
      <div className="flex items-center justify-around w-full py-2.5 px-3 rounded-[28px] bg-[#121319]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/80 pointer-events-auto">
        {/* 1. Inicio / Vitrina */}
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all btn-press ${
            activeTab === 'home' ? 'text-amber-400 font-bold' : 'text-zinc-400 hover:text-zinc-200'
          }`}
          style={{ color: activeTab === 'home' ? primaryColor : undefined }}
        >
          <Home className={`w-5 h-5 transition-transform ${activeTab === 'home' ? 'scale-110' : ''}`} />
          <span className="text-[10px] mt-1 tracking-tight">Inicio</span>
        </button>

        {/* 2. Menú / Catálogo */}
        <button
          onClick={() => onTabChange('menu')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all btn-press ${
            activeTab === 'menu' ? 'text-amber-400 font-bold' : 'text-zinc-400 hover:text-zinc-200'
          }`}
          style={{ color: activeTab === 'menu' ? primaryColor : undefined }}
        >
          <Utensils className={`w-5 h-5 transition-transform ${activeTab === 'menu' ? 'scale-110' : ''}`} />
          <span className="text-[10px] mt-1 tracking-tight">Menú</span>
        </button>

        {/* 3. Pedido (Hero Central Button with Red Badge) */}
        <button
          onClick={() => onTabChange('cart')}
          className="relative flex flex-col items-center justify-center -mt-6 group btn-press"
          aria-label="Ver bandeja de pedido"
        >
          <div
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-700 border-2 border-white/20 shadow-xl transition-transform group-hover:scale-105"
            style={{
              boxShadow: `0 8px 20px -4px ${primaryColor}55, 0 0 0 3px #121319`
            }}
          >
            <ShoppingBag className="w-6 h-6 text-white" />

            {/* Red Badge Counter */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[11px] font-black text-white bg-red-500 rounded-full border-2 border-[#121319] animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 font-bold text-zinc-300">
            Pedido
          </span>
        </button>

        {/* 4. Favoritos */}
        <button
          onClick={() => onTabChange('favorites')}
          className={`relative flex flex-col items-center justify-center flex-1 py-1 transition-all btn-press ${
            activeTab === 'favorites' ? 'text-red-400 font-bold' : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Heart className={`w-5 h-5 transition-transform ${activeTab === 'favorites' ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
          {favoritesCount > 0 && (
            <span className="absolute top-0 right-4 w-2 h-2 bg-red-500 rounded-full" />
          )}
          <span className="text-[10px] mt-1 tracking-tight">Favoritos</span>
        </button>

        {/* 5. Info / Local */}
        <button
          onClick={() => onTabChange('info')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all btn-press ${
            activeTab === 'info' ? 'text-amber-400 font-bold' : 'text-zinc-400 hover:text-zinc-200'
          }`}
          style={{ color: activeTab === 'info' ? primaryColor : undefined }}
        >
          <Store className={`w-5 h-5 transition-transform ${activeTab === 'info' ? 'scale-110' : ''}`} />
          <span className="text-[10px] mt-1 tracking-tight">Local</span>
        </button>
      </div>
    </nav>
  );
};
