import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { token } = useAuth();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);

  const syncCart = async () => {
    if (!token) {
      setCart({ items: [], totalPrice: 0 });
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.get('/cart');
      setCart(data.cart || { items: [], totalPrice: 0 });
    } catch (error) {
      if (error.response?.status === 401) {
        window.dispatchEvent(new Event('auth:unauthorized'));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    syncCart();
  }, [token]);

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await api.post('/cart', { productId, quantity });
    setCart(data.cart);
    toast.success('Added to cart');
  };

  const updateCartItem = async (productId, quantity) => {
    const { data } = await api.put(`/cart/${productId}`, { quantity });
    setCart(data.cart);
    toast.success('Cart updated');
  };

  const removeCartItem = async (productId) => {
    const { data } = await api.delete(`/cart/${productId}`);
    setCart(data.cart);
    toast.success('Item removed');
  };

  const clearCart = async () => {
    const { data } = await api.delete('/cart');
    setCart(data.cart);
    toast.success('Cart cleared');
  };

  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const value = useMemo(
    () => ({
      cart,
      loading,
      cartCount,
      syncCart,
      addToCart,
      updateCartItem,
      removeCartItem,
      clearCart,
      setCart,
    }),
    [cart, loading, cartCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
