import React, { useState } from 'react';
import { SuggestionsService } from '@/utils/suggestionsService';
import { NLPProcessor } from '@/utils/nlpProcessor';
import { useShoppingStore } from '@/store/shoppingStore';
import { useVoiceSearch } from '@/hooks/useVoiceSearch';
import toast from 'react-hot-toast';

const SearchPanel = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [showPrevious, setShowPrevious] = useState(false);
  const addItem = useShoppingStore((state) => state.addItem);
  const previouslyPurchased = useShoppingStore((state) => state.previouslyPurchased);
  const { isListening, transcript, startListening, stopListening } = useVoiceSearch();

  const categories = [
    'dairy', 'produce', 'meat', 'bakery', 'frozen', 'snacks', 
    'beverages', 'household', 'personal-care'
  ];
  const mockProducts = [
    { id: '1', name: 'Milk', category: 'dairy', price: 60, brand: 'Amul', image: '🥛' },
    { id: '2', name: 'Yogurt', category: 'dairy', price: 40, brand: 'Amul', image: '🥣' },
    { id: '3', name: 'Butter', category: 'dairy', price: 180, brand: 'Amul', image: '🧈' },
    { id: '4', name: 'Cheese', category: 'dairy', price: 250, brand: 'Britannia', image: '🧀' },
    { id: '5', name: 'Eggs', category: 'dairy', price: 60, brand: 'Fresh', image: '🥚' },
    { id: '6', name: 'Paneer', category: 'dairy', price: 200, brand: 'Amul', image: '🧀' },
    { id: '7', name: 'Bread', category: 'bakery', price: 35, brand: 'Britannia', image: '🍞' },
    { id: '8', name: 'Cake', category: 'bakery', price: 150, brand: 'Baked', image: '🎂' },
    { id: '9', name: 'Pastry', category: 'bakery', price: 60, brand: 'Local', image: '🥐' },
    { id: '10', name: 'Apple', category: 'produce', price: 80, brand: 'Local', image: '🍎' },
    { id: '11', name: 'Banana', category: 'produce', price: 40, brand: 'Local', image: '🍌' },
    { id: '12', name: 'Carrot', category: 'produce', price: 30, brand: 'Local', image: '🥕' },
    { id: '13', name: 'Tomato', category: 'produce', price: 40, brand: 'Local', image: '🍅' },
    { id: '14', name: 'Lettuce', category: 'produce', price: 50, brand: 'Local', image: '🥬' },
    { id: '15', name: 'Orange', category: 'produce', price: 70, brand: 'Local', image: '🍊' },
    { id: '16', name: 'Chicken', category: 'meat', price: 300, brand: 'Fresh', image: '🍗' },
    { id: '17', name: 'Fish', category: 'meat', price: 350, brand: 'Fresh', image: '🐟' },
    { id: '18', name: 'Beef', category: 'meat', price: 400, brand: 'Fresh', image: '🥩' },
    { id: '19', name: 'Chips', category: 'snacks', price: 30, brand: 'Lays', image: '🍿' },
    { id: '20', name: 'Cookies', category: 'snacks', price: 50, brand: 'Britannia', image: '🍪' },
    { id: '21', name: 'Nuts', category: 'snacks', price: 200, brand: 'Mixed', image: '🥜' },
    { id: '22', name: 'Coffee', category: 'beverages', price: 100, brand: 'Nescafe', image: '☕' },
    { id: '23', name: 'Tea', category: 'beverages', price: 50, brand: 'Lipton', image: '🫖' },
    { id: '24', name: 'Juice', category: 'beverages', price: 60, brand: 'Real', image: '🧃' },
    { id: '25', name: 'Soap', category: 'household', price: 40, brand: 'Dettol', image: '🧼' },
    { id: '26', name: 'Detergent', category: 'household', price: 150, brand: 'Ariel', image: '🧹' },
    { id: '27', name: 'Toilet Paper', category: 'household', price: 100, brand: 'RoyalBaby', image: '🧻' },
    { id: '28', name: 'Shampoo', category: 'personal-care', price: 150, brand: 'Dove', image: '🧴' },
    { id: '29', name: 'Toothpaste', category: 'personal-care', price: 60, brand: 'Colgate', image: '🪥' },
  ];

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      toast.error('Please enter a search term');
      return;
    }

    const results = SuggestionsService.searchProducts(
      searchQuery,
      selectedCategory || undefined,
      maxPrice ? parseInt(maxPrice) : undefined
    );

    if (results.length === 0) {
      toast.info('No items found matching your criteria');
      setSearchResults([]);
    } else {
      setSearchResults(results);
      toast.success(`Found ${results.length} items!`);
    }
    setShowResults(true);
  };

  const handleVoiceSearch = (voiceQuery) => {
    const extractedItems = NLPProcessor.extractItems(voiceQuery, mockProducts);
    
    if (extractedItems.length > 0) {
      const itemName = extractedItems[0].name;
      setSearchQuery(itemName);
      
      const results = SuggestionsService.searchProducts(
        itemName,
        selectedCategory || undefined,
        maxPrice ? parseInt(maxPrice) : undefined
      );
      
      if (results.length === 0) {
        toast.info(`No items found for "${itemName}"`);
        setSearchResults([]);
      } else {
        setSearchResults(results);
        toast.success(`Found ${results.length} items for "${itemName}"!`);
      }
    } else {
      setSearchQuery(voiceQuery);
      
      const results = SuggestionsService.searchProducts(
        voiceQuery,
        selectedCategory || undefined,
        maxPrice ? parseInt(maxPrice) : undefined
      );
      
      if (results.length === 0) {
        toast.info(`No items found for "${voiceQuery}"`);
        setSearchResults([]);
      } else {
        setSearchResults(results);
        toast.success(`Found ${results.length} items!`);
      }
    }
    setShowResults(true);
  };

  const handleAddToList = (product) => {
    addItem({
      name: product.name,
      quantity: 1,
      unit: 'piece',
      category: product.category,
      price: product.price,
      brand: product.brand,
    });
    toast.success(`Added ${product.name} to your list`);
  };

  const handleAddFromHistory = (item) => {
    addItem({
      name: item.name,
      quantity: item.quantity || 1,
      unit: item.unit || 'piece',
      category: item.category,
      price: item.price,
      brand: item.brand,
    });
    toast.success(`Added ${item.name} from purchase history`);
  };

  return (
    <div className="glass-effect rounded-xl p-6 card-shadow border border-white/20 animate-slideInUp">
      <h3 className="text-lg font-bold text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text mb-6">🔍 Search Items</h3>
      
      {/* Search Input */}
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search by item name or brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-white/15 transition-all"
          />
          <button
            onClick={() => isListening ? stopListening() : startListening(handleVoiceSearch)}
            className={`
              px-4 py-3 rounded-lg font-semibold transition-all text-white flex items-center gap-2 flex-shrink-0
              ${
                isListening
                  ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 animate-pulse'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600'
              }
            `}
          >
            <span className="text-lg">{isListening ? '🎤' : '🎙️'}</span>
          </button>
        </div>
        {isListening && transcript && (
          <p className="text-sm text-cyan-300 mt-2 animate-pulse">🎯 Listening: <span className="font-semibold">{transcript}</span></p>
        )}
      </div>
      <div className="mb-5">
        <label className="text-sm font-semibold text-gray-200 block mb-2">Category</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder-gray-400 transition-all"
        >
          <option value="" className="bg-slate-900 text-white">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat} className="bg-slate-900 text-white">
              {cat.replace('-', ' ')}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-6">
        <label className="text-sm font-semibold text-gray-200 block mb-2">
          Max Price (₹)
        </label>
        <input
          type="number"
          placeholder="Enter maximum price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-white placeholder-gray-400 transition-all"
        />
      </div>

      <button
        onClick={handleSearch}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-3 px-4 rounded-lg font-semibold transition-all mb-6 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        🔎 Search
      </button>


      {previouslyPurchased.length > 0 && (
        <div className="mb-6 border-t border-white/10 pt-6">
          <button
            onClick={() => setShowPrevious(!showPrevious)}
            className="w-full text-left font-semibold text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text hover:from-purple-200 hover:to-pink-200 transition-all text-sm mb-3"
          >
            {showPrevious ? '▼' : '▶'} 📋 Previously Purchased ({previouslyPurchased.length})
          </button>
          
          {showPrevious && (
            <div className="space-y-2 max-h-48 overflow-y-auto mb-4">
              {previouslyPurchased.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg hover:from-purple-500/30 hover:to-pink-500/30 transition border border-purple-400/30"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate text-sm">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-300">
                      {item.brand} • ₹{item.price}
                    </p>
                  </div>
                  <button
                    onClick={() => handleAddFromHistory(item)}
                    className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-3 py-1 rounded transition flex-shrink-0 font-semibold"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showResults && (
        <div className="mt-6 border-t border-white/10 pt-6 animate-slideInUp">
          <h4 className="font-semibold text-transparent bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text mb-4">
            Results ({searchResults.length})
          </h4>
          
          {searchResults.length === 0 ? (
            <p className="text-center text-gray-300 py-6">✨ No items found</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {searchResults.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 p-3 bg-white/10 rounded-lg hover:bg-white/20 transition border border-white/10 hover:border-white/30 hover:shadow-lg"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{product.image}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-300">
                          {product.brand}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right flex-shrink-0">
                    <p className="font-semibold text-emerald-400">₹{product.price}</p>
                    <button
                      onClick={() => handleAddToList(product)}
                      className="text-xs bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-3 py-1 rounded mt-1 transition font-semibold"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchPanel;
