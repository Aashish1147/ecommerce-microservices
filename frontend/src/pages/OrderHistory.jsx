import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, RefreshCw, Mail, Search } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function OrderHistory() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [emailFilter, setEmailFilter] = useState(user || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrders, setExpandedOrders] = useState({});

  useEffect(() => {
    fetchOrders();
  }, [emailFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (emailFilter && emailFilter.trim()) {
        params.userEmail = emailFilter.trim();
      }
      const res = await api.get('/api/orders', { params });
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching order history:", err);
      setError("Failed to fetch order history from Order Microservice via API Gateway.");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({ ...prev, [orderId]: !prev[orderId] }));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Package className="w-3.5 h-3.5" />
            Order Service Dashboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Order History</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Real-time track of all customer transactions processed by Order Microservice.
          </p>
        </div>

        {/* Filter Input */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Filter by customer email..."
              value={emailFilter}
              onChange={(e) => setEmailFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={fetchOrders}
            className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all"
            title="Refresh Order List"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map(n => (
            <div key={n} className="glass-card p-6 rounded-2xl animate-pulse h-28 bg-slate-900/60" />
          ))}
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="glass-panel p-6 rounded-2xl border border-red-500/30 text-center">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-sm text-slate-300">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && orders.length === 0 && (
        <div className="glass-panel p-12 rounded-3xl text-center border border-slate-800">
          <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-1">No Orders Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            There are currently no orders registered under email "{emailFilter || 'all customers'}". Place an order from the product catalog to get started.
          </p>
        </div>
      )}

      {/* Orders List */}
      {!loading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => {
            const isExpanded = expandedOrders[order.id];
            const formattedDate = order.createdAt ? new Date(order.createdAt).toLocaleString() : 'N/A';

            return (
              <div
                key={order.id}
                className="glass-card rounded-2xl border border-slate-800/90 overflow-hidden transition-all"
              >
                {/* Order Summary Bar */}
                <div
                  onClick={() => toggleExpand(order.id)}
                  className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-base font-bold text-white">Order #{order.id}</h3>
                        <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {order.status || 'COMPLETED'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-400 mt-1">
                        <span>{order.userEmail}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formattedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">Total Amount</span>
                      <span className="text-lg font-extrabold text-white">
                        ${Number(order.totalAmount).toFixed(2)}
                      </span>
                    </div>

                    <button className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-xl border border-slate-800">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expandable Item Details */}
                {isExpanded && (
                  <div className="p-5 border-t border-slate-800 bg-slate-950/60 space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Order Items</h4>
                    <div className="space-y-2">
                      {order.items && order.items.map((item) => (
                        <div
                          key={item.id || item.productId}
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-950/50 border border-blue-800/40 flex items-center justify-center font-bold text-blue-400">
                              {item.quantity}x
                            </div>
                            <div>
                              <span className="font-semibold text-white block">{item.productName || `Product #${item.productId}`}</span>
                              <span className="text-slate-500">Unit Price: ${Number(item.price).toFixed(2)}</span>
                            </div>
                          </div>
                          <span className="font-bold text-slate-200">
                            ${(Number(item.price) * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
