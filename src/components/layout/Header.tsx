import React from 'react';
import { Menu, Search, MapPin, Store } from 'lucide-react';
import { RestaurantTenant } from '../../types/menu';

interface HeaderProps {
  tenant: RestaurantTenant;
  tableNumber: string;
  onOpenInfo: () => void;
  onToggleSearch: () => void;
  isSearching: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  tenant,
  tableNumber,
  onOpenInfo,
  onToggleSearch,
  isSearching,
  searchQuery,
  onSearchChange
}) => {
  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-3 pb-2 transition-all duration-300 glass-dark">
      {/* Top row: Burger Menu, Logo/Title, Actions */}
      <div className="flex items-center justify-between gap-3">
        {/* Info / Menu trigger */}
        <button
          onClick={onOpenInfo}
          className="flex items-center justify-center w-10 h-10 transition-all rounded-full text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 btn-press"
          aria-label="Información del restaurante"
          title="Ver datos del restaurante"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand Logo & Name */}
        <div className="flex flex-col items-center justify-center flex-1 cursor-pointer" onClick={onOpenInfo}>
          <div className="flex items-center gap-1.5">
            <span className="text-xl">🔥</span>
            <h1 className="text-xl font-extrabold tracking-wider text-white font-heading">
              {tenant.name}
            </h1>
          </div>
          <p className="text-[10px] tracking-[0.2em] font-medium text-amber-400 uppercase opacity-90">
            {tenant.tagline}
          </p>
        </div>

        {/* Right actions: Search & Store info */}
        <div className="flex items-center gap-2">
          <button
            onClick={onToggleSearch}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all btn-press ${
              isSearching ? 'bg-amber-500 text-black' : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
            aria-label="Buscar platillo"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenInfo}
            className="flex items-center justify-center w-10 h-10 transition-all rounded-full text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 btn-press"
            aria-label="Datos del local"
            title="Información del local"
          >
            <Store className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sub-bar: Status and Table badge */}
      <div className="flex items-center justify-between px-1 mt-2.5 text-xs text-zinc-400">
        <div className="flex items-center gap-1.5">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex w-full h-full bg-emerald-400 rounded-full opacity-75 animate-ping"></span>
            <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500"></span>
          </span>
          <span className="font-medium text-emerald-400">Abierto ahora</span>
          <span className="text-zinc-600">•</span>
          <span className="text-zinc-400">{tenant.contact.district}</span>
        </div>

        <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-semibold text-[11px]">
          <MapPin className="w-3 h-3 text-amber-400" />
          <span>Mesa {tableNumber}</span>
        </div>
      </div>

      {/* Search Bar (Expandable) */}
      {isSearching && (
        <div className="mt-2.5 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por nombre, ingrediente..."
            autoFocus
            className="w-full px-4 py-2.5 pl-10 text-sm text-white placeholder-zinc-500 bg-white/10 rounded-2xl border border-amber-500/40 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <Search className="absolute w-4 h-4 text-zinc-400 left-3.5 top-3" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-2.5 text-xs text-zinc-400 hover:text-white px-2 py-0.5 rounded-full bg-white/10"
            >
              Limpiar
            </button>
          )}
        </div>
      )}
    </header>
  );
};
