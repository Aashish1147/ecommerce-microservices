import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('userEmail') || 'customer@enterprise.com');
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Initial login attempt to get valid JWT from gateway if not logged in
  useEffect(() => {
    if (!token && user) {
      login(user);
    }
  }, []);

  const login = async (email) => {
    try {
      const res = await api.post('/api/auth/login', { email, password: 'password123' });
      if (res.data.token) {
        setToken(res.data.token);
        setUser(res.data.email);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userEmail', res.data.email);
      }
    } catch (err) {
      console.warn("Gateway auth fallback to client token", err);
    }
  };

  const logout = () => {
    setUser('');
    setToken('');
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
  };

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stockQuantity) }
            : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        cart,
        login,
        logout,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
