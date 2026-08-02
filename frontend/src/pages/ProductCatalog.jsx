import React, { useState, useEffect } from 'react';
import { ShoppingCart, Eye, Tag, AlertCircle, Sparkles, Filter, CheckCircle2 } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function ProductCatalog({ searchQuery, onSelectProduct, setIsCartOpen }) {
  const { addToCart } = useAuth();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addedToast, setAddedToast] = useState('');

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/api/categories');
      setCategories(res.data);
    } catch (err) {
      console.warn("Error fetching categories:", err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (selectedCategory) params.categoryId = selectedCategory;
      if (searchQuery) params.search = searchQuery;

      const res = await api.get('/api/products', { params });
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError('Failed to connect to Product Microservice via API Gateway.');
    } finally {
      setLoading(false);
    }
  };

  // Filter & Sort
  const filteredProducts = products
    .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return a.id - b.id;
    });

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedToast(`Added "${product.name}" to cart!`);
    setTimeout(() => setAddedToast(''), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Banner */}
      {addedToast && (
        <div className="fixed bottom-6 right-6 z-50 glass-panel px-4 py-3 rounded-xl border border-emerald-500/40 text-emerald-300 shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-sm font-medium">{addedToast}</span>
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="ml-2 text-xs bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 px-2.5 py-1 rounded-lg border border-emerald-500/30"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-8 md:p-10 border border-slate-800 bg-gradient-to-r from-blue-950/40 via-slate-900/60 to-indigo-950/40">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Enterprise E-Commerce Suite
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            High-Performance Microservices Architecture
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Browse our product catalog powered by Spring Boot 3, Eureka Discovery Server, API Gateway, and OpenFeign inter-service communication.
          </p>
        </div>
      </div>

      {/* Filter & Controls Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
              selectedCategory === null
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            All Categories
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sorting dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-500"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass-card rounded-2xl p-4 h-80 animate-pulse flex flex-col justify-between">
              <div className="bg-slate-800/80 h-44 rounded-xl w-full" />
              <div className="space-y-2 mt-4">
                <div className="bg-slate-800/80 h-4 rounded w-3/4" />
                <div className="bg-slate-800/80 h-3 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="glass-panel p-6 rounded-2xl border border-red-500/30 text-center">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-2" />
          <h3 className="text-lg font-bold text-white mb-1">Connection Issue</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto mb-4">{error}</p>
          <button
            onClick={fetchProducts}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const isOutOfStock = product.stockQuantity <= 0;
            const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 15;

            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group glass-card rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col justify-between cursor-pointer hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
              >
                <div>
                  {/* Image container */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={product.imageUrl || "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop&q=80"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                    {/* Stock badge */}
                    <div className="absolute top-3 left-3">
                      {isOutOfStock ? (
                        <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-red-950/90 text-red-400 border border-red-800/60 backdrop-blur-md">
                          Out of Stock
                        </span>
                      ) : isLowStock ? (
                        <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-amber-950/90 text-amber-400 border border-amber-800/60 backdrop-blur-md">
                          Low Stock ({product.stockQuantity})
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-950/90 text-emerald-400 border border-emerald-800/60 backdrop-blur-md">
                          In Stock ({product.stockQuantity})
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs text-blue-400 font-medium mb-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      {product.category ? product.category.name : 'Catalog Item'}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Footer Price & Actions */}
                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-800/60 mt-auto">
                  <div>
                    <span className="text-xs text-slate-500 block">Price</span>
                    <span className="text-xl font-extrabold text-white">
                      ${product.price ? Number(product.price).toFixed(2) : '0.00'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); onSelectProduct(product); }}
                      className="p-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-all"
                      title="Quick View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      disabled={isOutOfStock}
                      onClick={(e) => handleAddToCart(product, e)}
                      className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                        isOutOfStock
                          ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-800'
                          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
