import { create } from 'zustand';

// Sepetteki bir ürünün sahip olacağı özellikler
export interface CartItem {
  id: string; // Ürün ID + Renk + RAM kombinasyonundan oluşan benzersiz ID
  productId: string;
  name: string;
  color: string;
  ram: string;
  storage: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

// Sepetin yapabileceği işlemler
interface CartStore {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

// Zustand Store oluşturulması
export const useCartStore = create<CartStore>((set) => ({
  items: [],
  
  addToCart: (newItem) => set((state) => {
    // Ürün sepette zaten var mı kontrol et
    const existingItemIndex = state.items.findIndex(item => item.id === newItem.id);
    
    if (existingItemIndex >= 0) {
      // Varsa miktarını artır
      const updatedItems = [...state.items];
      updatedItems[existingItemIndex].quantity += 1;
      return { items: updatedItems };
    }
    
    // Yoksa yeni ürün olarak ekle
    return { items: [...state.items, { ...newItem, quantity: 1 }] };
  }),
  
  removeFromCart: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  
  clearCart: () => set({ items: [] }),
}));