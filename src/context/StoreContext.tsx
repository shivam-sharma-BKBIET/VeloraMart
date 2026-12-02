import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  type CartItem,
  THEME_STORAGE_KEY,
  calculateCartSubtotal,
  getDefaultCart,
  loadCartFromStorage,
  loadSavedFromStorage,
  loadWishlistFromStorage,
  saveCartToStorage,
  saveSavedToStorage,
  saveWishlistToStorage,
  getProductById,
} from '../utils/cart';
import { PRIMARY_BASELINE_SUBTOTAL, savePriceSnapshot } from '../utils/priceJourney';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

interface StoreContextValue {
  cart: CartItem[];
  savedForLater: CartItem[];
  wishlist: string[];
  cartCount: number;
  cartSubtotal: number;
  theme: 'light' | 'dark';
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  toggleTheme: () => void;
  addToCart: (productId: string, quantity?: number, warrantyAdded?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  saveItemForLater: (productId: string) => void;
  moveSavedToCart: (productId: string) => void;
  removeSavedItem: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  resetTestScenario: () => void;
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  promoPopupOpen: boolean;
  setPromoPopupOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => loadCartFromStorage());
  const [savedForLater, setSavedForLater] = useState<CartItem[]>(() => loadSavedFromStorage());
  const [wishlist, setWishlist] = useState<string[]>(() => loadWishlistFromStorage());
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [promoPopupOpen, setPromoPopupOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  useEffect(() => {
    saveSavedToStorage(savedForLater);
  }, [savedForLater]);

  useEffect(() => {
    saveWishlistToStorage(wishlist);
  }, [wishlist]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, warrantyAdded = false) => {
      const product = getProductById(productId);
      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId
              ? {
                  ...i,
                  quantity: i.quantity + quantity,
                  warrantyAdded: warrantyAdded || i.warrantyAdded,
                }
              : i
          );
        }
        return [...prev, { productId, quantity, warrantyAdded }];
      });
      if (product) {
        showToast(`Added "${product.name}" to cart`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((i) => i.productId !== productId));
      showToast('Item removed from cart', 'info');
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const saveItemForLater = useCallback(
    (productId: string) => {
      setCart((prev) => {
        const target = prev.find((i) => i.productId === productId);
        if (target) {
          setSavedForLater((s) =>
            s.some((x) => x.productId === productId) ? s : [...s, target]
          );
        }
        return prev.filter((i) => i.productId !== productId);
      });
      showToast('Saved item for later', 'info');
    },
    [showToast]
  );

  const moveSavedToCart = useCallback(
    (productId: string) => {
      setSavedForLater((prev) => {
        const target = prev.find((i) => i.productId === productId);
        if (target) {
          setCart((c) =>
            c.some((x) => x.productId === productId) ? c : [...c, target]
          );
        }
        return prev.filter((i) => i.productId !== productId);
      });
      showToast('Moved item back to cart');
    },
    [showToast]
  );

  const removeSavedItem = useCallback((productId: string) => {
    setSavedForLater((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from wishlist', 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast('Added to wishlist');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const resetTestScenario = useCallback(() => {
    const defaultCart = getDefaultCart();
    setCart(defaultCart);
    setSavedForLater([]);
    saveCartToStorage(defaultCart);
    saveSavedToStorage([]);
    savePriceSnapshot(PRIMARY_BASELINE_SUBTOTAL);
    showToast('Demo & Price Journey reset to ₹1,199 baseline');
  }, [showToast]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = calculateCartSubtotal(cart);

  return (
    <StoreContext.Provider
      value={{
        cart,
        savedForLater,
        wishlist,
        cartCount,
        cartSubtotal,
        theme,
        searchQuery,
        setSearchQuery,
        toggleTheme,
        addToCart,
        removeFromCart,
        updateQuantity,
        saveItemForLater,
        moveSavedToCart,
        removeSavedItem,
        toggleWishlist,
        resetTestScenario,
        toasts,
        showToast,
        dismissToast,
        promoPopupOpen,
        setPromoPopupOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
