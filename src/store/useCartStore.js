// src/store/useCartStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '../services/api';

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      isLoading: false,
      error: null,

fetchCart: async () => {
  try {
    set({ isLoading: true, error: null });

    const response = await api.getCart();
    console.log('Fetched cart from backend:', response);

    const backendCart = response.data || [];

    const transformedCart = backendCart.map(item => {
      const product = item.product || {}; // fallback pra evitar crash
      return {
        id: product.id || item.productId || item.id,
        name: product.name || "Produto sem nome",
        price: product.price || 0,
        quantity: item.quantity || 1,
        image: product.image || "/placeholder.png" // se não vier imagem
      };
    });

    set({ cart: transformedCart });

  } catch (error) {
    console.error('Failed to fetch cart:', error);
    set({ error: error.message || "Erro ao buscar o carrinho." });
  } finally {
    set({ isLoading: false });
  }
}
,

      // Add item to cart (sync with backend)
      addToCart: async (product, quantity = 1) => {
        try {
          set({ isLoading: true, error: null });
          const { cart } = get();
          
          // First update backend
          await api.addToCart(product.id, quantity);
          
          // Then update local state
          const existingItem = cart.find((item) => item.id === product.id);
          if (existingItem) {
            set({
              cart: cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            });
          } else {
            set({
              cart: [...cart, { 
                ...product, 
                quantity,
                image: product.imageUrl || product.image
              }],
            });
          }
        } catch (error) {
          console.error('Failed to add to cart:', error);
          set({ error: error.response?.data?.message || error.message });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Remove item from cart (sync with backend)
      removeFromCart: async (productId) => {
        try {
          set({ isLoading: true, error: null });
          await api.removeFromCart(productId);
          set({ 
            cart: get().cart.filter((item) => item.id !== productId) 
          });
        } catch (error) {
          console.error('Failed to remove from cart:', error);
          set({ error: error.response?.data?.message || error.message });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Update item quantity (sync with backend)
      updateQuantity: async (productId, quantity) => {
        if (quantity < 1) return;
        
        try {
          set({ isLoading: true, error: null });
          await api.updateCartItem(productId, quantity);
          set({
            cart: get().cart.map((item) =>
              item.id === productId ? { ...item, quantity } : item
            ),
          });
        } catch (error) {
          console.error('Failed to update quantity:', error);
          set({ error: error.response?.data?.message || error.message });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Clear cart (sync with backend)
      clearCart: async () => {
        try {
          set({ isLoading: true, error: null });
          await api.clearCart();
          set({ cart: [] });
        } catch (error) {
          console.error('Failed to clear cart:', error);
          set({ error: error.response?.data?.message || error.message });
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },

      // Calculate total
      getTotal: () => {
        const { cart } = get();
        return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ cart: state.cart }),
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          return str ? JSON.parse(str) : null;
        },
        setItem: (name, value) => localStorage.setItem(name, JSON.stringify(value)),
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
);

export default useCartStore;