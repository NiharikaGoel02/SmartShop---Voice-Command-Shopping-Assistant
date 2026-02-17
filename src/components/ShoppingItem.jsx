import React from 'react';
import { useShoppingStore } from '@/store/shoppingStore';

const ShoppingItemComponent = ({ item }) => {
  const removeItem = useShoppingStore((state) => state.removeItem);
  const toggleItem = useShoppingStore((state) => state.toggleItem);
  const updateItem = useShoppingStore((state) => state.updateItem);

  const handleQuantityChange = (delta) => {
    const newQuantity = Math.max(1, item.quantity + delta);
    updateItem(item.id, { quantity: newQuantity });
  };

  const categoryEmojis = {
    dairy: '🥛',
    produce: '🥬',
    meat: '🥩',
    bakery: '🍞',
    frozen: '❄️',
    snacks: '🍿',
    beverages: '🥤',
    household: '🧹',
    'personal-care': '🧴',
    other: '📦',
  };

  return (
    <div
      className={`
        bg-white rounded-lg p-4 mb-3 shadow card-shadow
        border-l-4 transition-all duration-200 animate-slide-in
        ${item.isChecked ? 'border-green-500' : 'border-blue-500'}
        ${item.isChecked ? 'opacity-60' : 'opacity-100'}
      `}
    >
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <button
          onClick={() => toggleItem(item.id)}
          className={`
            flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center
            transition-all duration-200
            ${
              item.isChecked
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 hover:border-blue-500'
            }
          `}
          aria-label={`Toggle ${item.name}`}
        >
          {item.isChecked && <span className="text-white">✓</span>}
        </button>

        {/* Category Icon and Name */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {categoryEmojis[item.category] || categoryEmojis.other}
            </span>
            <div className="flex-1 min-w-0">
              <p
                className={`
                  font-semibold text-lg truncate
                  ${item.isChecked ? 'line-through text-gray-500' : 'text-gray-900'}
                `}
              >
                {item.name}
              </p>
              {item.brand && (
                <p className="text-sm text-gray-600">{item.brand}</p>
              )}
              {item.notes && (
                <p className="text-sm text-gray-500">{item.notes}</p>
              )}
            </div>
          </div>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
          <button
            onClick={() => handleQuantityChange(-1)}
            className="text-gray-600 hover:text-gray-900 font-bold"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold">
            {item.quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(1)}
            className="text-gray-600 hover:text-gray-900 font-bold"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Unit and Price */}
        <div className="text-right">
          <p className="text-sm text-gray-600">{item.unit}</p>
          {typeof item.price === 'number' && (
            <>
              <p className="text-xs text-gray-500">₹{item.price.toFixed(2)} each</p>
              <p className="text-sm font-semibold text-green-600">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={() => removeItem(item.id)}
          className="flex-shrink-0 text-red-500 hover:text-red-700 text-xl transition-colors"
          aria-label="Delete item"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ShoppingItemComponent;
