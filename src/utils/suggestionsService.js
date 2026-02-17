// Mock product database with comprehensive items and reasonable INR prices
const mockProducts = [
  // Dairy
  { id: '1', name: 'Milk', category: 'dairy', price: 60, brand: 'Amul', image: '🥛' },
  { id: '2', name: 'Yogurt', category: 'dairy', price: 40, brand: 'Amul', image: '🥣' },
  { id: '3', name: 'Butter', category: 'dairy', price: 180, brand: 'Amul', image: '🧈' },
  { id: '4', name: 'Cheese', category: 'dairy', price: 250, brand: 'Britannia', image: '🧀' },
  { id: '5', name: 'Eggs', category: 'dairy', price: 60, brand: 'Fresh', image: '🥚' },
  { id: '6', name: 'Paneer', category: 'dairy', price: 200, brand: 'Amul', image: '🧀' },
  
  // Bakery
  { id: '7', name: 'Bread', category: 'bakery', price: 35, brand: 'Britannia', image: '🍞' },
  { id: '8', name: 'Cake', category: 'bakery', price: 150, brand: 'Baked', image: '🎂' },
  { id: '9', name: 'Pastry', category: 'bakery', price: 60, brand: 'Local', image: '🥐' },
  
  // Produce
  { id: '10', name: 'Apple', category: 'produce', price: 80, brand: 'Local', image: '🍎' },
  { id: '11', name: 'Banana', category: 'produce', price: 40, brand: 'Local', image: '🍌' },
  { id: '12', name: 'Carrot', category: 'produce', price: 30, brand: 'Local', image: '🥕' },
  { id: '13', name: 'Tomato', category: 'produce', price: 40, brand: 'Local', image: '🍅' },
  { id: '14', name: 'Lettuce', category: 'produce', price: 50, brand: 'Local', image: '🥬' },
  { id: '15', name: 'Orange', category: 'produce', price: 70, brand: 'Local', image: '🍊' },
  
  // Meat
  { id: '16', name: 'Chicken', category: 'meat', price: 300, brand: 'Fresh', image: '🍗' },
  { id: '17', name: 'Fish', category: 'meat', price: 350, brand: 'Fresh', image: '🐟' },
  { id: '18', name: 'Beef', category: 'meat', price: 400, brand: 'Fresh', image: '🥩' },
  
  // Snacks
  { id: '19', name: 'Chips', category: 'snacks', price: 30, brand: 'Lays', image: '🍿' },
  { id: '20', name: 'Cookies', category: 'snacks', price: 50, brand: 'Britannia', image: '🍪' },
  { id: '21', name: 'Nuts', category: 'snacks', price: 200, brand: 'Mixed', image: '🥜' },
  
  // Beverages
  { id: '22', name: 'Coffee', category: 'beverages', price: 100, brand: 'Nescafe', image: '☕' },
  { id: '23', name: 'Tea', category: 'beverages', price: 50, brand: 'Lipton', image: '🫖' },
  { id: '24', name: 'Juice', category: 'beverages', price: 60, brand: 'Real', image: '🧃' },
  
  // Household
  { id: '25', name: 'Soap', category: 'household', price: 40, brand: 'Dettol', image: '🧼' },
  { id: '26', name: 'Detergent', category: 'household', price: 150, brand: 'Ariel', image: '🧹' },
  { id: '27', name: 'Toilet Paper', category: 'household', price: 100, brand: 'RoyalBaby', image: '🧻' },
  
  // Personal Care
  { id: '28', name: 'Shampoo', category: 'personal-care', price: 150, brand: 'Dove', image: '🧴' },
  { id: '29', name: 'Toothpaste', category: 'personal-care', price: 60, brand: 'Colgate', image: '🪥' },
];

// Small mapping of common Hindi names (Devanagari and romanized) to English product names
const hindiToEnglish = {
  // Milk
  'दूध': 'milk',
  'doodh': 'milk',
  'dudh': 'milk',
  // Yogurt / Dahi
  'दही': 'yogurt',
  'dahi': 'yogurt',
  // Butter
  'मक्खन': 'butter',
  'makhan': 'butter',
  // Paneer
  'पनीर': 'paneer',
  'paneer': 'paneer',
  // Eggs
  'अंडा': 'eggs',
  'अंडे': 'eggs',
  'anda': 'eggs',
  // Bread
  'ब्रेड': 'bread',
  'रोटी': 'bread',
  // Apple, Banana, Carrot, Tomato
  'सेब': 'apple',
  'केला': 'banana',
  'गाजर': 'carrot',
  'टमाटर': 'tomato',
  // Chicken, Fish
  'चिकन': 'chicken',
  'मछली': 'fish',
  // Snacks
  'चिप्स': 'chips',
  'बिस्कुट': 'cookies',
  // Beverages
  'कॉफी': 'coffee',
  'coffee': 'coffee',
  'चाय': 'tea',
  'tea': 'tea',
  'जूस': 'juice',
  'रस': 'juice',
  // Household / Personal care
  'साबुन': 'soap',
  'डिटर्जेंट': 'detergent',
  'शैम्पू': 'shampoo',
  'टूथपेस्ट': 'toothpaste',
};

// Seasonal items for current season (February = Winter)
const winterItems = [
  'Citrus fruits',
  'Root vegetables',
  'Squash',
  'Warm beverages',
  'Hearty grains',
];

// Complementary items mapping - items that go well together
const complementaryItems = {
  'Bread': ['Butter', 'Cheese', 'Jam', 'Eggs'],
  'Butter': ['Bread', 'Cheese', 'Cookies'],
  'Milk': ['Bread', 'Cookies', 'Cereal', 'Tea', 'Coffee'],
  'Eggs': ['Bread', 'Butter', 'Cheese', 'Milk'],
  'Cheese': ['Bread', 'Butter', 'Tomato', 'Lettuce'],
  'Tea': ['Milk', 'Sugar', 'Cookies'],
  'Coffee': ['Milk', 'Sugar', 'Cookies'],
  'Chicken': ['Bread', 'Lettuce', 'Tomato'],
  'Fish': ['Lettuce', 'Tomato', 'Lemon'],
  'Apple': ['Banana', 'Orange', 'Carrot'],
  'Banana': ['Apple', 'Orange', 'Yogurt'],
  'Carrot': ['Tomato', 'Lettuce', 'Onion'],
  'Tomato': ['Lettuce', 'Carrot', 'Cheese', 'Bread'],
  'Lettuce': ['Tomato', 'Carrot', 'Cheese'],
  'Yogurt': ['Honey', 'Granola', 'Banana'],
  'Cookies': ['Tea', 'Coffee', 'Milk'],
  'Chips': ['Salsa', 'Dip', 'Juice'],
  'Nuts': ['Banana', 'Apple', 'Honey'],
};

export class SuggestionsService {
  /**
   * Get product recommendations based on purchase history
   */
  static getHistoryBasedSuggestions(items) {
    // Create frequency map
    const frequencyMap = {};
    items.forEach((item) => {
      frequencyMap[item.name] = (frequencyMap[item.name] || 0) + 1;
    });

    // Get top items that were added frequently
    const topItems = Object.entries(frequencyMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);

    // Convert to suggestions
    return topItems
      .filter((name) => !items.some((item) => item.name === name)) // Don't suggest items already in list
      .map((name, index) => ({
        id: `history-${index}`,
        name,
        category: 'other',
        reason: 'history',
        price: mockProducts.find(
          (p) => p.name.toLowerCase() === name.toLowerCase()
        )?.price,
      }));
  }

  /**
   * Get seasonal recommendations
   */
  static getSeasonalSuggestions() {
    return winterItems.map((item, index) => ({
      id: `seasonal-${index}`,
      name: item,
      category: 'produce',
      reason: 'seasonal',
      price: Math.random() * 100 + 30,
      image: '🌿',
    }));
  }

  /**
   * Get substitute suggestions
   */
  static getSubstituteSuggestions(itemName) {
    const substitutes = {
      milk: [
        {
          id: 'sub-1',
          name: 'Almond Milk',
          category: 'dairy',
          reason: 'substitute',
          price: 90,
          image: '🥛',
        },
        {
          id: 'sub-2',
          name: 'Oat Milk',
          category: 'dairy',
          reason: 'substitute',
          price: 100,
          image: '🥛',
        },
      ],
      bread: [
        {
          id: 'sub-3',
          name: 'Whole Wheat Bread',
          category: 'bakery',
          reason: 'substitute',
          price: 50,
          image: '🍞',
        },
        {
          id: 'sub-4',
          name: 'Brown Bread',
          category: 'bakery',
          reason: 'substitute',
          price: 45,
          image: '🍞',
        },
      ],
      chicken: [
        {
          id: 'sub-5',
          name: 'Turkey',
          category: 'meat',
          reason: 'substitute',
          price: 320,
          image: '🍗',
        },
        {
          id: 'sub-6',
          name: 'Fish',
          category: 'meat',
          reason: 'substitute',
          price: 350,
          image: '🐟',
        },
      ],
    };

    return substitutes[itemName.toLowerCase()] || [];
  }

  /**
   * Get complementary suggestions for a specific item
   */
  static getComplementarySuggestions(itemName, userItems = []) {
    const complements = complementaryItems[itemName] || [];
    const suggestions = [];

    for (const compName of complements) {
      // Skip if item already in list
      if (userItems.some((item) => item.name === compName)) {
        continue;
      }

      // Find product in mock database
      const product = mockProducts.find(
        (p) => p.name.toLowerCase() === compName.toLowerCase()
      );

      if (product) {
        suggestions.push({
          id: `complement-${itemName}-${compName}`,
          name: product.name,
          category: product.category,
          reason: 'complement',
          price: product.price,
          image: product.image,
        });
      }
    }

    return suggestions;
  }

  /**
   * Get combined smart suggestions
   */
  static getSmartSuggestions(
    items,
    limit = 5
  ) {
    const suggestions = [];

    // Add complementary items based on recently added items
    if (items.length > 0) {
      const lastItem = items[0]; // Most recently added item
      const complimentary = this.getComplementarySuggestions(lastItem.name, items);
      suggestions.push(...complimentary.slice(0, 2));
    }

    // Add history-based suggestions
    suggestions.push(...this.getHistoryBasedSuggestions(items).slice(0, 2));

    // Add seasonal suggestions
    suggestions.push(...this.getSeasonalSuggestions().slice(0, 1));

    return suggestions.slice(0, limit);
  }

  /**
   * Search products with advanced matching
   */
  static searchProducts(
    query,
    category,
    priceMax
  ) {
    if (!query || query.trim().length === 0) {
      return mockProducts;
    }

    let results = mockProducts;
    const q = query.toLowerCase().trim();
    
    // Score each product based on match quality
    const scored = mockProducts.map(product => {
      let score = 0;
      const productName = product.name.toLowerCase();
      const productBrand = product.brand.toLowerCase();
      
      // Exact name match
      if (productName === q) {
        score += 100;
      }
      // Product name contains query
      else if (productName.includes(q)) {
        score += 70;
      }
      // Query contains product name
      else if (q.includes(productName)) {
        score += 60;
      }
      // Word beginning match
      else if (productName.startsWith(q)) {
        score += 50;
      }
      // Brand match
      else if (productBrand.includes(q) || q.includes(productBrand)) {
        score += 30;
      }
      // Partial match in product name
      else if (this.fuzzyMatch(q, productName)) {
        score += 20;
      }
      
      return { product, score };
    });

    // Filter out zero-score items and sort by score
    results = scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.product);

    // Filter by category
    if (category) {
      results = results.filter((p) => p.category === category);
    }

    // Filter by price
    if (priceMax) {
      results = results.filter((p) => p.price <= priceMax);
    }

    return results;
  }

  /**
   * Fuzzy matching for typos and variations
   */
  static fuzzyMatch(query, target) {
    if (query.length === 0 || target.length === 0) {
      return false;
    }
    
    let queryIdx = 0;
    let targetIdx = 0;
    
    while (queryIdx < query.length && targetIdx < target.length) {
      if (query[queryIdx] === target[targetIdx]) {
        queryIdx++;
      }
      targetIdx++;
    }
    
    return queryIdx === query.length;
  }

  /**
   * Get trending items
   */
  static getTrendingItems() {
    return [
      {
        id: 'trend-1',
        name: 'Chia Seeds',
        category: 'snacks',
        reason: 'history',
        price: 150,
        image: '🌾',
      },
      {
        id: 'trend-2',
        name: 'Kombucha',
        category: 'beverages',
        reason: 'history',
        price: 100,
        image: '🥤',
      },
      {
        id: 'trend-3',
        name: 'Tofu',
        category: 'meat',
        reason: 'history',
        price: 120,
        image: '🥩',
      },
    ];
  }

  /**
   * Calculate recommendation score
   */
  static calculateRecommendationScore(
    suggestion,
    userItems
  ) {
    let score = 0;

    // Check if similar items exist in user's list
    const hasSimilarItem = userItems.some(
      (item) =>
        item.category === suggestion.category &&
        item.name.toLowerCase().includes(suggestion.name.toLowerCase())
    );

    if (hasSimilarItem) score += 2;

    // Adjust by recommendation reason
    switch (suggestion.reason) {
      case 'history':
        score += 3;
        break;
      case 'seasonal':
        score += 2;
        break;
      case 'substitute':
        score += 1;
        break;
      default:
        score += 0.5;
    }

    return score;
  }

  /**
   * Get price for an item by name from mock products
   */
  static getPriceForItem(itemName) {
    if (!itemName) return undefined;
    
    const lowerName = itemName.toLowerCase().trim();
    
    // First try exact match
    let product = mockProducts.find(
      (p) => p.name.toLowerCase() === lowerName
    );
    
    if (product) return product.price;
    
    // Then try partial match (item name contains product name or vice versa)
    product = mockProducts.find(
      (p) => {
        const pNameLower = p.name.toLowerCase();
        return pNameLower.includes(lowerName) || lowerName.includes(pNameLower);
      }
    );
    
    if (product) return product.price;
    
    // Try matching the first word
    const firstWord = lowerName.split(' ')[0];
    product = mockProducts.find(
      (p) => p.name.toLowerCase().startsWith(firstWord) ||
             firstWord.startsWith(p.name.toLowerCase())
    );
    if (product) return product.price;

    // If still not found, attempt Hindi→English mapping for common words
    try {
      const hasDevanagari = /[\u0900-\u097F]/.test(lowerName);
      const mapped = hindiToEnglish[lowerName] || hindiToEnglish[firstWord];
      if (mapped) {
        const mappedProduct = mockProducts.find(
          (p) => p.name.toLowerCase() === mapped.toLowerCase()
        );
        if (mappedProduct) return mappedProduct.price;
      }

      // If the text has Devanagari letters, try word-by-word mapping
      if (hasDevanagari) {
        const words = lowerName.split(/\s+/);
        for (const w of words) {
          const m = hindiToEnglish[w];
          if (m) {
            const mp = mockProducts.find((p) => p.name.toLowerCase() === m.toLowerCase());
            if (mp) return mp.price;
          }
        }
      }
    } catch (e) {
      // ignore mapping errors and return undefined below
    }

    return undefined;
  }
}

