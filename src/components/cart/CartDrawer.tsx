import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { CartItem, RestaurantTenant } from '../../types/menu';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  tenant: RestaurantTenant;
  tableNumber: string;
  onChangeTable: (table: string) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  primaryColor?: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  tenant,
  tableNumber,
  onChangeTable,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  primaryColor = '#F59E0B'
}) => {
  const [customerName, setCustomerName] = useState('');
  const [generalNotes, setGeneralNotes] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const total = subtotal;

  const handleSendOrderWhatsApp = () => {
    if (items.length === 0) return;

    // Generate formatted WhatsApp message
    let message = `*¡HOLA! QUIERO REALIZAR UN PEDIDO EN ${tenant.name}* 🔥\n`;
    message += `📍 *Ubicación:* Mesa ${tableNumber}\n`;
    if (customerName.trim()) {
      message += `👤 *Cliente:* ${customerName.trim()}\n`;
    }
    message += `──────────────────────\n`;
    message += `*DETALLE DEL PEDIDO:*\n`;

    items.forEach((item, index) => {
      message += `${index + 1}. *${item.quantity}x* ${item.dish.name} - S/ ${(item.dish.price * item.quantity).toFixed(2)}\n`;
      if (item.notes) {
        message += `   └ 📝 _Nota: ${item.notes}_\n`;
      }
    });

    message += `──────────────────────\n`;
    message += `💰 *TOTAL A PAGAR: S/ ${total.toFixed(2)}*\n`;
    if (generalNotes.trim()) {
      message += `💬 *Comentarios:* ${generalNotes.trim()}\n`;
    }
    message += `\n_Pedido generado a través del Menú Digital Inteligente Fibee_`;

    const encoded = encodeURIComponent(message);
    const cleanPhone = tenant.contact.whatsapp.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encoded}`;

    setIsSent(true);

    try {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSent(false);
    }, 800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[460px] h-[92vh] sm:h-[85vh] bg-[#14151C] text-zinc-100 rounded-t-[36px] sm:rounded-[36px] p-5 shadow-2xl flex flex-col justify-between border border-white/10 no-scrollbar"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-black shadow-sm"
              style={{ backgroundColor: primaryColor }}
            >
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white font-heading">
                Tu Pedido ({items.reduce((a, b) => a + b.quantity, 0)})
              </h3>
              <span className="text-[11px] text-zinc-400">
                {tenant.name} · Mesa {tableNumber}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={onClearCart}
                className="text-xs text-red-400 hover:text-red-300 px-2.5 py-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors"
                title="Vaciar carrito"
              >
                Vaciar
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors btn-press"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Items List (Scrollable) */}
        <div className="flex-1 overflow-y-auto py-3 space-y-3 no-scrollbar my-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12 text-zinc-400">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-3">
                <ShoppingBag className="w-8 h-8 text-zinc-500" />
              </div>
              <p className="text-sm font-bold text-white">Tu bandeja está vacía</p>
              <p className="text-xs text-zinc-500 max-w-[200px] mt-1">
                Explora el menú y agrega tus platillos favoritos con un toque.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-4 py-2 text-xs font-bold text-black rounded-full shadow-md btn-press"
                style={{ backgroundColor: primaryColor }}
              >
                Ver Menú
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.dish.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 transition-all hover:border-white/10"
              >
                {/* Dish thumbnail */}
                <div className="w-14 h-14 rounded-xl bg-white/10 p-1 flex items-center justify-center shrink-0">
                  <img
                    src={item.dish.image}
                    alt={item.dish.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Name, Price & Note */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate font-heading">
                    {item.dish.name}
                  </h4>
                  <div className="text-xs font-black text-amber-400 mt-0.5">
                    S/ {(item.dish.price * item.quantity).toFixed(2)}
                    <span className="text-[10px] text-zinc-500 font-normal ml-1">
                      (S/ {item.dish.price.toFixed(2)} c/u)
                    </span>
                  </div>
                  {item.notes && (
                    <p className="text-[10px] text-zinc-400 italic mt-0.5 truncate">
                      Nota: {item.notes}
                    </p>
                  )}
                </div>

                {/* Stepper Controls */}
                <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 shrink-0">
                  <button
                    onClick={() => onUpdateQuantity(item.dish.id, -1)}
                    className="w-6 h-6 rounded-full flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-bold text-white">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(item.dish.id, 1)}
                    className="w-6 h-6 rounded-full flex items-center justify-center text-black font-bold shadow-sm"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => onRemoveItem(item.dish.id)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
                  aria-label="Eliminar ítem"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer with Details & Checkout */}
        {items.length > 0 && (
          <div className="pt-3 border-t border-white/10 space-y-3">
            {/* Table & Name inputs */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">
                  Mesa asignada:
                </label>
                <select
                  value={tableNumber}
                  onChange={(e) => onChangeTable(e.target.value)}
                  className="w-full bg-white/10 text-white font-bold text-xs px-2.5 py-1.5 rounded-xl border border-white/10 focus:ring-1 focus:ring-amber-500"
                >
                  {Array.from({ length: 20 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, '0')} className="bg-zinc-900">
                      Mesa {String(i + 1).padStart(2, '0')}
                    </option>
                  ))}
                  <option value="Llevar" className="bg-zinc-900">Para Llevar 🥡</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">
                  Tu nombre (opcional):
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Carlos"
                  className="w-full bg-white/10 text-white text-xs px-2.5 py-1.5 rounded-xl border border-white/10 focus:ring-1 focus:ring-amber-500 placeholder-zinc-500"
                />
              </div>
            </div>

            {/* General order notes */}
            <div>
              <input
                type="text"
                value={generalNotes}
                onChange={(e) => setGeneralNotes(e.target.value)}
                placeholder="Observaciones generales para mozo o cocina..."
                className="w-full bg-white/5 text-white text-xs px-3 py-1.5 rounded-xl border border-white/10 focus:ring-1 focus:ring-amber-500 placeholder-zinc-500"
              />
            </div>

            {/* Total Row */}
            <div className="flex items-center justify-between pt-1">
              <div>
                <div className="text-[11px] text-zinc-400">Total a pagar:</div>
                <div className="text-xl font-black text-white font-heading">
                  S/ {total.toFixed(2)}
                </div>
              </div>

              <div className="text-right text-[10px] text-zinc-500">
                <span>IGV incluido</span>
                <br />
                <span>Pago en mesa o delivery</span>
              </div>
            </div>

            {/* WhatsApp Checkout Button */}
            <button
              onClick={handleSendOrderWhatsApp}
              className={`w-full py-3.5 px-4 rounded-2xl font-black text-sm tracking-wide flex items-center justify-center gap-2 shadow-xl transition-all duration-200 btn-press ${
                isSent
                  ? 'bg-emerald-500 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-black shadow-emerald-500/20'
              }`}
            >
              {isSent ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>¡Abriendo WhatsApp con tu pedido...!</span>
                </>
              ) : (
                <>
                  <MessageSquare className="w-5 h-5" />
                  <span>Enviar Pedido a WhatsApp</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
