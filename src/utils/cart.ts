import { PRIMARY_CART_PRODUCT_ID, PRODUCTS, type Product } from '../data/products';

export interface CartItem {
  productId: string;
  quantity: number;
  warrantyAdded?: boolean;
}

export const CART_STORAGE_KEY = 'veloramart_cart_v1';
export const SAVED_STORAGE_KEY = 'veloramart_saved_v1';
export const WISHLIST_STORAGE_KEY = 'veloramart_wishlist_v1';
export const THEME_STORAGE_KEY = 'veloramart_theme_v1';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getDefaultCart(): CartItem[] {
  return [
    {
      productId: PRIMARY_CART_PRODUCT_ID,
      quantity: 1,
      warrantyAdded: false,
    },
  ];
}

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      const defaults = getDefaultCart();
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(defaults));
      return defaults;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return getDefaultCart();
    return parsed;
  } catch {
    return getDefaultCart();
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function loadSavedFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedToStorage(items: CartItem[]): void {
  localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(items));
}

export function loadWishlistFromStorage(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return ['pulse-watch-s4', 'keyforge-mechanical'];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWishlistToStorage(ids: string[]): void {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    if (!product) return sum;
    const warrantyCost = item.warrantyAdded && product.preselectedAddon ? product.preselectedAddon.price : 0;
    return sum + (product.price + warrantyCost) * item.quantity;
  }, 0);
}
