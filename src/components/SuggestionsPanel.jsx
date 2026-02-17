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
      <div className="bg-white rounded-lg p-4 text-center card-shadow">
        <p className="text-gray-600">No suggestions yet</p>
        <p className="text-sm text-gray-500 mt-2">
          Add items to get personalized recommendations
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {suggestions.map((suggestion) => (
        <div
          key={suggestion.id}
          className="bg-white rounded-lg p-3 shadow hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-900 truncate">
                  {suggestion.name}
                </span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded whitespace-nowrap">
                  {reasonEmojis[suggestion.reason]} {suggestion.reason}
                </span>
              </div>
              {suggestion.price && (
                <p className="text-sm text-green-600 font-semibold">
                  ₹{suggestion.price.toFixed(2)}
                </p>
              )}
              <p className="text-xs text-gray-500 capitalize">
                {suggestion.category}
              </p>
            </div>
            <button
              onClick={() => handleAddSuggestion(suggestion)}
              className="flex-shrink-0 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition-colors text-sm font-semibold"
              aria-label={`Add ${suggestion.name}`}
            >
              +
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SuggestionsPanel;
