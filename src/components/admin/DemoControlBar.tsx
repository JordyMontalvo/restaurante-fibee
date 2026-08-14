import React from 'react';
import { Sparkles, Eye, LayoutGrid, Smartphone, Monitor } from 'lucide-react';
import { RestaurantTenant } from '../../types/menu';

interface DemoControlBarProps {
  tenants: RestaurantTenant[];
  currentTenantId: string;
  onSelectTenant: (id: string) => void;
  viewMode: 'showcase' | 'grid';
  onToggleViewMode: (mode: 'showcase' | 'grid') => void;
  isDesktopFrame: boolean;
  onToggleDesktopFrame: () => void;
}

export const DemoControlBar: React.FC<DemoControlBarProps> = ({
  tenants,
  currentTenantId,
  onSelectTenant,
  viewMode,
  onToggleViewMode,
  isDesktopFrame,
  onToggleDesktopFrame
}) => {
  return (
    <aside aria-label="Controles de demostración" className="w-full bg-[#08090C] border-b border-white/10 px-3 py-2 text-xs z-50 sticky top-0 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Left: Tenant Switcher */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-extrabold text-amber-400 text-[11px] tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Fibee Demo:</span>
          </span>

          <div className="flex items-center bg-white/5 rounded-xl p-0.5 border border-white/10">
            {tenants.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTenant(t.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  t.id === currentTenantId
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {t.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Center/Right: View Mode & Desktop Frame Toggle */}
        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex items-center bg-white/5 rounded-xl p-0.5 border border-white/10">
            <button
              onClick={() => onToggleViewMode('showcase')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                viewMode === 'showcase'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Vista de vitrina individual con platillo flotante"
            >
              <Eye className="w-3 h-3 text-amber-400" />
              <span>Vitrina 3D</span>
            </button>

            <button
              onClick={() => onToggleViewMode('grid')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white/20 text-white font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Vista de catálogo tipo grilla"
            >
              <LayoutGrid className="w-3 h-3 text-amber-400" />
              <span>Grilla</span>
            </button>
          </div>

          {/* Desktop / Mobile Container Simulator for big screens */}
          <button
            onClick={onToggleDesktopFrame}
            className={`hidden md:flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-all ${
              isDesktopFrame
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                : 'bg-white/5 text-zinc-400 border-white/10 hover:text-white'
            }`}
            title="Alternar entre simulación de móvil y vista expandida de escritorio"
          >
            {isDesktopFrame ? (
              <>
                <Smartphone className="w-3 h-3 text-amber-400" />
                <span>Modo Celular</span>
              </>
            ) : (
              <>
                <Monitor className="w-3 h-3" />
                <span>Modo Expandido</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
