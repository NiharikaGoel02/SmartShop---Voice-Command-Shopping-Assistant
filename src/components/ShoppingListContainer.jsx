import React, { useState } from 'react';
import { useShoppingStore } from '@/store/shoppingStore';
import { useSuggestions } from '@/hooks/useSuggestions';
import ShoppingItem from './ShoppingItem';
import SuggestionsPanel from './SuggestionsPanel';
import toast from 'react-hot-toast';

const ShoppingListContainer = () => {
  const [showSuggestions, setShowSuggestions] = useState(true);
  const items = useShoppingStore((state) => state.items);
  const clearAll = useShoppingStore((state) => state.clearAll);
  const clearChecked = useShoppingStore((state) => state.clearChecked);
  const markAsPurchased = useShoppingStore((state) => state.markAsPurchased);
  const getTotalItems = useShoppingStore((state) => state.getTotalItems);
  const getTotalPrice = useShoppingStore((state) => state.getTotalPrice);
  const { suggestions } = useSuggestions();

  const checkedCount = items.filter((item) => item.isChecked).length;
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();
  const itemsByCategory = items.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = [];
      }
      acc[item.category].push(item);
      return acc;
    },
    {}
  );

  const handleMarkAsPurchased = () => {
    if (checkedCount === 0) {
      toast.error('Please check items before marking as purchased');
      return;
    }
    markAsPurchased();
    toast.success(`${checkedCount} items marked as purchased!`);
  };

  return (
    <div>
      <button
        onClick={() => setShowSuggestions(!showSuggestions)}
        className="w-full mb-6 text-left font-semibold text-lg text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text hover:from-purple-300 hover:to-pink-300 transition-all p-3 rounded-lg hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:bg-clip-padding"
      >
        {showSuggestions ? '▼' : '▶'} 💡 Smart Suggestions
      </button>
      {showSuggestions && <SuggestionsPanel suggestions={suggestions} />}


      <div className="mt-6">
        {items.length === 0 ? (
          <div className="glass-effect rounded-xl p-12 text-center card-shadow border border-white/20">
            <div className="text-7xl mb-6 animate-bounce">🛒</div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Your list is empty
            </h2>
            <p className="text-gray-300 text-lg">
              Use the microphone button to start adding items with your voice!
            </p>
          </div>
        ) : (
          <>

            <div className="glass-effect rounded-xl p-6 mb-8 card-shadow border border-white/20">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg p-4 border border-blue-400/30">
                  <p className="text-blue-300 text-sm font-semibold">Total Items</p>
                  <p className="text-4xl font-bold text-blue-400 mt-2">
                    {totalItems}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 rounded-lg p-4 border border-emerald-400/30">
                  <p className="text-emerald-300 text-sm font-semibold">Total Price</p>
                  <p className="text-4xl font-bold text-emerald-400 mt-2">
                    ₹{totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
              {checkedCount > 0 && (
                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex gap-2">
                    <button
                      onClick={handleMarkAsPurchased}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-3 px-4 rounded-lg transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      ✓ Mark Purchased
                    </button>
                    <button
                      onClick={clearChecked}
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-4 rounded-lg transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                      Clear Checked
                    </button>
                  </div>
                  <button
                    onClick={clearAll}
                    className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 px-4 rounded-lg transition-all font-bold shadow-lg hover:shadow-xl transform hover:scale-105"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>


            {Object.entries(itemsByCategory).map(([category, categoryItems]) => (
              <div key={category} className="mb-8 animate-slideInUp">
                <h3 className="text-lg font-bold text-transparent bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text mb-4 capitalize">
                  {category.replace('-', ' ')}
                </h3>
                <div>
                  {categoryItems.map((item) => (
                    <ShoppingItem key={item.id} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default ShoppingListContainer;
