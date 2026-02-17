// Type definitions for Voice Shopping Assistant (JSDoc comments)

/**
 * @typedef {Object} ShoppingItem
 * @property {string} id
 * @property {string} name
 * @property {number} quantity
 * @property {string} unit
 * @property {ItemCategory} category
 * @property {number} [price]
 * @property {string} [brand]
 * @property {string} [notes]
 * @property {boolean} isChecked
 * @property {Date} addedAt
 */

/**
 * @typedef {('dairy'|'produce'|'meat'|'bakery'|'frozen'|'snacks'|'beverages'|'household'|'personal-care'|'other')} ItemCategory
 */

/**
 * @typedef {Object} VoiceCommand
 * @property {string} text
 * @property {string} language
 * @property {number} confidence
 */

/**
 * @typedef {Object} Suggestion
 * @property {string} id
 * @property {string} name
 * @property {ItemCategory} category
 * @property {('history'|'seasonal'|'substitute'|'trending')} reason
 * @property {number} [price]
 * @property {string} [image]
 */

/**
 * @typedef {Object} SearchFilter
 * @property {string} query
 * @property {ItemCategory} [category]
 * @property {number} [priceMin]
 * @property {number} [priceMax]
 * @property {string} [brand]
 * @property {string} [size]
 */

/**
 * @typedef {Object} SearchResult
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {number} price
 * @property {string} brand
 * @property {ItemCategory} category
 * @property {string} [image]
 * @property {boolean} inStock
 */

export {};
