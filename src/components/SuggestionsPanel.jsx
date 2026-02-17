import React from 'react';
import { useShoppingStore } from '@/store/shoppingStore';
import { NLPProcessor } from '@/utils/nlpProcessor';
import toast from 'react-hot-toast';

const SuggestionsPanel = ({
  suggestions,
}) => {
  const addItem = useShoppingStore((state) => state.addItem);

  const handleAddSuggestion = (suggestion) => {
    const category = NLPProcessor.suggestCategory(suggestion.name);
    addItem({
      name: suggestion.name,
      quantity: 1,
      unit: 'piece',
      category,
      price: suggestion.price,
    });
    toast.success(`Added ${suggestion.name} to your list`);
  };

  const reasonEmojis = {
    history: '📊',
    seasonal: '🌱',
    substitute: '🔄',
    trending: '🔥',
  };

  if (suggestions.length === 0) {
    return (
      <div className="glass-effect rounded-xl p-6 text-center card-shadow border border-white/20">
        <p className="text-gray-300 font-semibold">✨ No suggestions yet</p>
        <p className="text-sm text-gray-400 mt-2">
          Add items to get personalized recommendations
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-slideInUp">
      {suggestions.map((suggestion) => (
        <div
          key={suggestion.id}
          className="glass-effect rounded-lg p-4 card-shadow hover:shadow-lg transition-all border border-white/10 hover:border-white/30 transform hover:scale-105"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-sm font-bold text-white truncate">
                  {suggestion.name}
                </span>
                <span className="text-xs bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full whitespace-nowrap font-semibold">
                  {reasonEmojis[suggestion.reason]} {suggestion.reason}
                </span>
              </div>
              {suggestion.price && (
                <p className="text-sm text-emerald-400 font-bold">
                  ₹{suggestion.price.toFixed(2)}
                </p>
              )}
              <p className="text-xs text-gray-300 capitalize">
                {suggestion.category}
              </p>
            </div>
            <button
              onClick={() => handleAddSuggestion(suggestion)}
              className="flex-shrink-0 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-4 py-2 rounded-lg transition-all text-sm font-bold shadow-lg hover:shadow-xl transform hover:scale-110"
              aria-label={`Add ${suggestion.name}`}
            >
              + Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuggestionsPanel;
