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
        bg-gradient-to-r rounded-xl p-5 mb-3 card-shadow
        border-l-4 transition-all duration-300 animate-slideInUp hover:shadow-2xl transform hover:-translate-y-1
        ${item.isChecked ? 'from-emerald-500/20 to-emerald-600/20 border-emerald-400 opacity-60' : 'from-slate-700 to-slate-800 border-blue-400 opacity-100'}
      `}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => toggleItem(item.id)}
          className={`
            flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center
            transition-all duration-200
            ${
              item.isChecked
                ? 'bg-emerald-500 border-emerald-400'
                : 'border-blue-400 hover:border-cyan-400 bg-blue-500/10'
            }
          `}
          aria-label={`Toggle ${item.name}`}
        >
          {item.isChecked && <span className="text-white">✓</span>}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {categoryEmojis[item.category] || categoryEmojis.other}
            </span>
            <div className="flex-1 min-w-0">
              <p
                className={`
                  font-semibold text-lg truncate
                  ${item.isChecked ? 'line-through text-gray-400' : 'text-white'}
                `}
              >
                {item.name}
              </p>
              {item.brand && (
                <p className="text-sm text-gray-300">{item.brand}</p>
              )}
              {item.notes && (
                <p className="text-sm text-gray-400">{item.notes}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-2 py-1 hover:bg-white/20 transition">
          <button
            onClick={() => handleQuantityChange(-1)}
            className="text-gray-300 hover:text-cyan-400 font-bold transition"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-white">
            {item.quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(1)}
            className="text-gray-300 hover:text-cyan-400 font-bold transition"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-300">{item.unit}</p>
          {typeof item.price === 'number' && (
            <>
              <p className="text-xs text-gray-400">₹{item.price.toFixed(2)} each</p>
              <p className="text-sm font-bold text-emerald-400">
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </>
          )}
        </div>
        <button
          onClick={() => removeItem(item.id)}
          className="flex-shrink-0 text-red-400 hover:text-red-300 hover:bg-red-500/20 text-xl transition-all py-1 px-2 rounded hover:shadow-lg transform hover:scale-110"
          aria-label="Delete item"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ShoppingItemComponent;
