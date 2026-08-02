import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProductCatalog from './pages/ProductCatalog';
import ProductModal from './components/ProductModal';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import { Server, Activity, Database, ShieldCheck, Cpu } from 'lucide-react';

function MainApp() {
  const { cart } = useAuth();
  const [activeTab, setActiveTab] = useState('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#090d16] text-slate-100">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        setIsCartOpen={setIsCartOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {activeTab === 'catalog' && (
          <ProductCatalog
            searchQuery={searchQuery}
            onSelectProduct={(product) => setSelectedProduct(product)}
            setIsCartOpen={setIsCartOpen}
          />
        )}

        {activeTab === 'orders' && (
          <OrderHistory />
        )}
      </main>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          setIsCartOpen={setIsCartOpen}
        />
      )}

      {/* Cart Drawer */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOrderPlaced={() => {
          setActiveTab('orders');
        }}
      />

      {/* Architecture Footer Status Bar */}
      <footer className="glass-panel border-t border-slate-800/80 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>Enterprise E-Commerce Microservices Architecture — Spring Boot 3 &amp; Spring Cloud</span>
            </div>

            {/* Live Microservices Nodes */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Server className="w-3.5 h-3.5 text-blue-400" />
                <span>Eureka Server: <strong className="text-white">8761</strong></span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>API Gateway: <strong className="text-white">8080</strong></span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                <span>Product Service: <strong className="text-white">8081</strong></span>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Activity className="w-3.5 h-3.5 text-amber-400" />
                <span>Order Service: <strong className="text-white">8082</strong></span>
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
