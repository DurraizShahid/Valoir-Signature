import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, CustomPerfume } from '@/types/product';

// Handle server-side rendering - localStorage is not available during SSR
const getStorage = () => {
  if (typeof window !== 'undefined') {
    return localStorage;
  }
  // Return a mock storage for SSR
  return {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  };
};

interface CartStore {
  items: CartItem[];
  customPerfumes: CustomPerfume[];
  addItem: (item: Omit<CartItem, 'id' | 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  addCustomPerfume: (perfume: Omit<CustomPerfume, 'id'>) => void;
  removeCustomPerfume: (id: string) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      customPerfumes: [],

      addItem: (item) => {
        const existingItem = get().items.find(
          (i) => i.productId === item.productId
        );
        
        if (existingItem) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === existingItem.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((state) => ({
            items: [
              ...state.items,
              {
                ...item,
                id: `item-${Date.now()}-${Math.random()}`,
                quantity: 1,
              },
            ],
          }));
        }
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        }));
      },

      addCustomPerfume: (perfume) => {
        set((state) => ({
          customPerfumes: [
            ...state.customPerfumes,
            {
              ...perfume,
              id: `custom-${Date.now()}-${Math.random()}`,
            },
          ],
        }));
      },

      removeCustomPerfume: (id) => {
        set((state) => ({
          customPerfumes: state.customPerfumes.filter((p) => p.id !== id),
        }));
      },

      clearCart: () => {
        set({ items: [], customPerfumes: [] });
      },

      getTotalItems: () => {
        const { items, customPerfumes } = get();
        const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
        return itemsCount + customPerfumes.length;
      },

      getTotalPrice: () => {
        const { items, customPerfumes } = get();
        const itemsTotal = items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
        const customTotal = customPerfumes.reduce(
          (sum, perfume) => sum + perfume.price,
          0
        );
        return itemsTotal + customTotal;
      },
    }),
    {
      name: 'perfume-cart-storage',
      storage: createJSONStorage(() => getStorage()),
    }
  )
);

