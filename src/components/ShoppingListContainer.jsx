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

  // Group items by category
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
    toast.success(`✅ ${checkedCount} items marked as purchased!`);
  };

  return (
    <div>
      {/* Suggestions Toggle */}
      <button
        onClick={() => setShowSuggestions(!showSuggestions)}
        className="w-full mb-4 text-left font-semibold text-gray-800 hover:text-blue-600 transition-colors"
      >
        {showSuggestions ? '▼' : '▶'} 💡 Smart Suggestions
      </button>
      {showSuggestions && <SuggestionsPanel suggestions={suggestions} />}

      {/* Main Content */}
      <div className="mt-6">
        {items.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center card-shadow">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your list is empty
            </h2>
            <p className="text-gray-600">
              Use the microphone button to start adding items with your voice!
            </p>
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="bg-white rounded-lg p-4 mb-6 shadow card-shadow">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Total Items</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {totalItems}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Total Price</p>
                  <p className="text-3xl font-bold text-green-600">
                    ₹{totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
              {checkedCount > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={handleMarkAsPurchased}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors font-semibold"
                    >
                      ✓ Mark {checkedCount} as Purchased
                    </button>
                    <button
                      onClick={clearChecked}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors"
                    >
                      Clear Checked
                    </button>
                  </div>
                  <button
                    onClick={clearAll}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {/* Items by Category */}
            {Object.entries(itemsByCategory).map(([category, categoryItems]) => (
              <div key={category} className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3 capitalize">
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
