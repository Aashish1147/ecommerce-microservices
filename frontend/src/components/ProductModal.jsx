import React, { useState } from 'react';
import { X, ShoppingCart, ShieldCheck, Truck, RefreshCw, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProductModal({ product, onClose, setIsCartOpen }) {
  const { addToCart } = useAuth();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const isOutOfStock = product.stockQuantity <= 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    onClose();
    setIsCartOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel max-w-2xl w-full rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white rounded-full border border-slate-700/50 backdrop-blur-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="h-64 md:h-full bg-slate-900 relative">
            <img
              src={product.imageUrl || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=80"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider block mb-1">
                {product.category ? product.category.name : 'Catalog Item'}
              </span>
              <h2 className="text-2xl font-extrabold text-white leading-snug">
                {product.name}
              </h2>
              <div className="mt-3 text-2xl font-extrabold text-blue-400">
                ${product.price ? Number(product.price).toFixed(2) : '0.00'}
              </div>

              <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                {product.description}
              </p>

              {/* Badges & Features */}
              <div className="mt-6 space-y-2 border-t border-b border-slate-800 py-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>Integrated Microservices Validation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-indigo-400" />
                  <span>Instant Stock Reservation via OpenFeign</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>Stock Available: <strong className="text-white">{product.stockQuantity} units</strong></span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-400">Quantity</span>
                <div className="flex items-center border border-slate-800 bg-slate-900 rounded-xl overflow-hidden">
                  <button
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-semibold text-white">{quantity}</span>
                  <button
                    disabled={quantity >= product.stockQuantity}
                    onClick={() => setQuantity(q => Math.min(product.stockQuantity, q + 1))}
                    className="px-3 py-1.5 text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                disabled={isOutOfStock}
                onClick={handleAdd}
                className={`w-full py-3 px-4 flex items-center justify-center gap-2 font-bold text-sm rounded-xl transition-all ${
                  isOutOfStock
                    ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-800'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                {isOutOfStock ? 'Out of Stock' : `Add ${quantity} to Cart`}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
