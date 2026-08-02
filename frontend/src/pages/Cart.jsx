import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function Cart({ isOpen, onClose, onOrderPlaced }) {
  const { cart, user, updateCartQuantity, removeFromCart, clearCart } = useAuth();
  const [userEmailInput, setUserEmailInput] = useState(user || 'customer@enterprise.com');
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [successOrder, setSuccessOrder] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!userEmailInput) {
      setOrderError('Please provide a valid user email.');
      return;
    }

    setSubmitting(true);
    setOrderError('');

    try {
      const orderPayload = {
        userEmail: userEmailInput,
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await api.post('/api/orders', orderPayload);
      setSuccessOrder(response.data);
      clearCart();
      if (onOrderPlaced) onOrderPlaced(response.data);
    } catch (err) {
      console.error("Order submission failed:", err);
      const msg = err.response?.data?.message || err.response?.data || 'Failed to place order via Order Microservice.';
      setOrderError(typeof msg === 'string' ? msg : JSON.stringify(msg));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end">
      <div className="glass-panel w-full max-w-md h-full flex flex-col border-l border-slate-800 shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Cart Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Shopping Cart</h2>
              <p className="text-xs text-slate-400">{cart.length} item(s) selected</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-xl border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Modal state inside drawer */}
        {successOrder ? (
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-2">Order Confirmed!</h3>
            <p className="text-sm text-slate-400 mb-4">
              Order <strong className="text-blue-400">#{successOrder.id}</strong> has been successfully placed and inventory updated via OpenFeign microservices call.
            </p>
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 w-full mb-6 text-left text-xs space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Customer:</span> <strong className="text-white">{successOrder.userEmail}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Paid:</span> <strong className="text-emerald-400">${Number(successOrder.totalAmount).toFixed(2)}</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Status:</span> <strong className="text-blue-400">{successOrder.status}</strong>
              </div>
            </div>
            <button
              onClick={() => { setSuccessOrder(null); onClose(); }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-blue-600/30"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-slate-400 text-sm font-medium">Your cart is empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-4">
                    <img
                      src={item.imageUrl || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=80"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-xl bg-slate-900"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
                      <div className="text-xs text-blue-400 font-semibold mt-0.5">
                        ${Number(item.price).toFixed(2)}
                      </div>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center justify-center text-xs"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-white px-2">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center justify-center text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-slate-500 hover:text-red-400 rounded-xl hover:bg-slate-900 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Checkout Form Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-800 bg-slate-950/80 space-y-4">
                
                {orderError && (
                  <div className="p-3 bg-red-950/80 border border-red-800/60 rounded-xl text-red-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>{orderError}</span>
                  </div>
                )}

                {/* Email Input */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Order Account Email</label>
                  <input
                    type="email"
                    required
                    value={userEmailInput}
                    onChange={(e) => setUserEmailInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-500"
                    placeholder="customer@enterprise.com"
                  />
                </div>

                {/* Price Breakdown */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Est. Tax (8%)</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                    <span>Total Amount</span>
                    <span className="text-blue-400">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Submit Order Button */}
                <button
                  disabled={submitting}
                  onClick={handleCheckout}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processing via Microservices...
                    </>
                  ) : (
                    <>
                      Place Order
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                  <span>Spring Cloud API Gateway JWT Protection</span>
                </div>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}
