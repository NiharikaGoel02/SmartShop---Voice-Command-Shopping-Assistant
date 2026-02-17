import { create } from 'zustand';

export const useShoppingStore = create((set, get) => ({
  items: [],
  suggestions: [],
  isLoading: false,
  selectedLanguage: 'en-US',
  previouslyPurchased: [],

  addItem: (item) => {
    const newItem = {
      name: item.name,
      quantity: typeof item.quantity === 'number' ? item.quantity : (item.quantity ? Number(item.quantity) : 1),
      unit: item.unit || 'piece',
      category: item.category || 'other',
      price: typeof item.price === 'number' ? item.price : (item.price ? Number(item.price) : 0),
      brand: item.brand || undefined,
      notes: item.notes || undefined,
      ...item,
      id: Date.now().toString(),
      addedAt: new Date(),
      isChecked: false,
    };
    set((state) => ({
      items: [newItem, ...state.items],
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },

  updateItem: (id, updates) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  },

  toggleItem: (id) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, isChecked: !item.isChecked } : item
      ),
    }));
  },

  clearChecked: () => {
    set((state) => ({
      items: state.items.filter((item) => !item.isChecked),
    }));
  },

  
  markAsPurchased: () => {
    set((state) => {
      const checkedItems = state.items.filter((item) => item.isChecked);
      const newPurchased = [
        ...checkedItems.map(item => ({
          ...item,
          purchasedAt: new Date(),
          id: `purchased-${Date.now()}-${Math.random()}`
        })),
        ...state.previouslyPurchased
      ].slice(0, 50);  
      
      return {
        items: state.items.filter((item) => !item.isChecked),
        previouslyPurchased: newPurchased,
      };
    });
  },

  clearAll: () => {
    set({ items: [] });
  },

  setSuggestions: (suggestions) => {
    set({ suggestions });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setLanguage: (language) => {
    set({ selectedLanguage: language });
  },

  getItemsByCategory: (category) => {
    return get().items.filter((item) => item.category === category);
  },

  getTotalItems: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce((sum, item) => {
      return sum + (item.price || 0) * item.quantity;
    }, 0);
  },

  getPurchaseFrequency: () => {
    const frequency = {};
    get().previouslyPurchased.forEach((item) => {
      frequency[item.name] = (frequency[item.name] || 0) + 1;
    });
    return frequency;
  },
}));
