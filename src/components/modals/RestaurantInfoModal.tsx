import React, { useState } from 'react';
import { X, MapPin, Clock, Phone, Wifi, Copy, Check, QrCode, ExternalLink } from 'lucide-react';
import { RestaurantTenant } from '../../types/menu';

interface RestaurantInfoModalProps {
  tenant: RestaurantTenant;
  isOpen: boolean;
  onClose: () => void;
  tableNumber: string;
  onChangeTable: (table: string) => void;
}

export const RestaurantInfoModal: React.FC<RestaurantInfoModalProps> = ({
  tenant,
  isOpen,
  onClose,
  tableNumber,
  onChangeTable
}) => {
  const [copiedWifi, setCopiedWifi] = useState(false);

  if (!isOpen) return null;

  const handleCopyWifi = () => {
    if (tenant.contact.wifi) {
      navigator.clipboard.writeText(tenant.contact.wifi);
      setCopiedWifi(true);
      setTimeout(() => setCopiedWifi(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] max-h-[85vh] overflow-y-auto bg-[#17181F] text-zinc-100 rounded-[32px] p-5 shadow-2xl border border-white/10 no-scrollbar"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <div>
              <h3 className="text-lg font-extrabold text-white font-heading leading-tight">
                {tenant.name}
              </h3>
              <p className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">
                {tenant.tagline}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors btn-press"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Table Selector Section */}
        <div className="mt-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Mesa asignada para tu orden:
            </span>
            <select
              value={tableNumber}
              onChange={(e) => onChangeTable(e.target.value)}
              className="bg-amber-500 text-black font-extrabold text-xs px-2.5 py-1 rounded-lg border-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
            >
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                  Mesa {String(i + 1).padStart(2, '0')}
                </option>
              ))}
              <option value="Llevar">Para Llevar 🥡</option>
            </select>
          </div>
        </div>

        {/* Contact Info List */}
        <div className="space-y-3 mt-4 text-xs">
          {/* Location */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white">Dirección</div>
              <div className="text-zinc-400 mt-0.5">{tenant.contact.address}</div>
              <div className="text-zinc-500 text-[11px]">{tenant.contact.district}</div>
            </div>
          </div>

          {/* Schedule */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5">
            <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-white">Horario de Atención</div>
              <div className="text-zinc-400 mt-0.5">{tenant.contact.openingHours}</div>
            </div>
          </div>

          {/* WiFi Access */}
          {tenant.contact.wifi && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-2.5">
                <Wifi className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="font-bold text-white">Red WiFi Clientes</div>
                  <div className="text-zinc-400 font-mono text-[11px] mt-0.5">{tenant.contact.wifi}</div>
                </div>
              </div>
              <button
                onClick={handleCopyWifi}
                className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white/10 hover:bg-white/20 text-zinc-200 flex items-center gap-1 transition-colors"
              >
                {copiedWifi ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Phone / WhatsApp */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-amber-400" />
              <div>
                <div className="font-bold text-white">Atención Telefónica</div>
                <div className="text-zinc-400 mt-0.5">{tenant.contact.phone}</div>
              </div>
            </div>
            <a
              href={`https://wa.me/${tenant.contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-[11px] flex items-center gap-1 transition-colors"
            >
              WhatsApp
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Physical Wooden QR Cube Showcase (From Document Section 11) */}
        <div className="mt-5 p-4 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-amber-500/20 text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
            <QrCode className="w-4 h-4" />
            <span>Cubo QR de Madera (Referencia Física)</span>
          </div>

          <div className="w-36 h-36 mx-auto rounded-xl overflow-hidden border border-white/10 shadow-lg my-2">
            <img
              src="/images/74f31ae77a044628df895ec7b21429696b2c57a8.png"
              alt="Cubo de madera grabado a láser con QR de la carta"
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-[11px] text-zinc-300 leading-relaxed mt-2">
            Grabado a láser en madera maciza. El QR siempre apunta a la URL dinámica de la carta, por lo que nunca queda desactualizado.
          </p>
        </div>
      </div>
    </div>
  );
};
