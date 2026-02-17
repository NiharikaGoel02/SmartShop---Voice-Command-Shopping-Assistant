// NLP Processor: parses voice/text commands into structured shopping actions

// Common item categories mapping
const categoryKeywords = {
  dairy: ['milk','cheese','yogurt','butter','cream','ice cream','dairy','paneer','दूध','दही','मक्खन','पनीर'],
  produce: ['apple','banana','orange','carrot','lettuce','tomato','vegetable','fruit','produce','सेब','केला','गाजर','टमाटर'],
  meat: ['chicken','beef','pork','lamb','fish','salmon','चिकन','मटन','मछली'],
  bakery: ['bread','cake','pastry','donut','ब्रेड','केक','पेस्ट्री'],
  frozen: ['frozen','ice cream','आइसक्रीम','फ्रोजन'],
  snacks: ['chips','cookies','candy','चिप्स','बिस्कुट'],
  beverages: ['coffee','tea','juice','चाय','कॉफी','जूस'],
  household: ['soap','detergent','toilet paper','साबुन','डिटर्जेंट'],
  'personal-care': ['shampoo','toothpaste','shampoo','शैम्पू','टूथपेस्ट']
};

// Action keywords (English & Hindi)
const actionKeywords = {
  add: ['add','need','buy','get','want','जोड़ें','चाहिए','खरीदें','चाहिए'],
  remove: ['remove','delete','हटाएं','डिलीट','हटा'],
  search: ['find','search','look for','ढूंढ','खोज'],
  list: ['list','show','सूची','दिखाएं'],
  quantity: ['how many','quantity','कितना','मात्रा'],
  substitute: ['alternative','instead','विकल्प']
};

export class NLPProcessor {
  // Simple subsequence similarity heuristic
  static subsequenceScore(a, b) {
    if (!a || !b) return 0;
    let i = 0, j = 0, matched = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { matched++; i++; j++; } else { j++; }
    }
    return matched / Math.max(a.length, b.length);
  }

  // Fuzzy match item name to known products
  static fuzzyMatchItem(itemName, knownProducts=[]) {
    if (!itemName) return itemName;
    const q = itemName.toLowerCase().trim();
    // exact
    const exact = knownProducts.find(p => p.name.toLowerCase() === q);
    if (exact) return exact.name;
    // partial / startsWith
    const partial = knownProducts.find(p => p.name.toLowerCase().includes(q) || q.includes(p.name.toLowerCase()));
    if (partial) return partial.name;
    // subsequence score
    let best=null; let bestScore=0;
    for (const p of knownProducts) {
      const s = this.subsequenceScore(q, p.name.toLowerCase());
      if (s>bestScore && s>0.5) { bestScore=s; best=p.name; }
    }
    return best || itemName;
  }

  // Parse command text into structured command
  static parseCommand(text, knownProducts=[]) {
    const original = String(text || '').trim();
    const normalizedText = original.toLowerCase();
    let action = 'unknown';
    let confidence = 0;

    // detect action
    for (const [act, keys] of Object.entries(actionKeywords)) {
      if (keys.some(k => normalizedText.includes(k))) { action = act; confidence += 0.3; break; }
    }

    // Hindi number words map
    const hindiNums = { 'शून्य':0,'एक':1,'दो':2,'तीन':3,'चार':4,'पांच':5,'छह':6,'सात':7,'आठ':8,'नौ':9,'दस':10 };

    // quantity detection: digits or hindi words
    let quantity = 1;
    const digitMatch = normalizedText.match(/(\d+)/);
    if (digitMatch) { quantity = parseInt(digitMatch[1],10); confidence += 0.25; }
    else {
      for (const [w,v] of Object.entries(hindiNums)) {
        if (normalizedText.includes(w)) { quantity = v; confidence += 0.2; break; }
      }
    }

    // price detection
    let price;
    const priceMatch = normalizedText.match(/[₹Rs$]\s*(\d+(?:\.\d+)?)/i);
    if (priceMatch) { price = parseFloat(priceMatch[1]); confidence += 0.15; }

    // remove common polite/action words to get candidate item phrase
    let candidate = normalizedText;
    for (const keys of Object.values(actionKeywords)) keys.forEach(k => { candidate = candidate.replace(new RegExp('\\b'+k+'\\b','gi'),''); });
    candidate = candidate.replace(/(please|कृपया|mujhe|मुझे|chahiye|चाहिए|please|add|शामिल|दें)\b/gi,'').replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();

    // fuzzy-match against known products if provided
    let itemName = candidate;
    if (knownProducts && knownProducts.length>0) {
      itemName = this.fuzzyMatchItem(candidate, knownProducts);
      if (itemName && itemName !== candidate) confidence += 0.15;
    }

    // category inference
    let category = 'other';
    for (const [cat, keys] of Object.entries(categoryKeywords)) {
      if (keys.some(k => normalizedText.includes(k))) { category = cat; confidence += 0.1; break; }
    }

    // brand detection (simple uppercase word heuristic) - not reliable for Hindi
    const brandMatch = original.match(/\b([A-Z][a-z]{1,})\b/);
    const brand = brandMatch ? brandMatch[1] : undefined;
    if (brand) confidence += 0.05;

    return {
      action,
      itemName: (itemName || '').trim(),
      quantity: quantity || 1,
      unit: '',
      category: category || 'other',
      price,
      brand,
      confidenceScore: Math.min(confidence, 0.95)
    };
  }

  static generateResponse(command) {
    switch (command.action) {
      case 'add': return `Added ${command.quantity} ${command.unit||''} of ${command.itemName}`;
      case 'remove': return `Removed ${command.itemName}`;
      case 'search': return `Searching for ${command.itemName}`;
      default: return `I didn't understand that.`;
    }
  }

  static hasAction(text) { const t=String(text||'').toLowerCase(); return Object.values(actionKeywords).some(keys=>keys.some(k=>t.includes(k))); }

  static suggestCategory(itemName) { const n = String(itemName||'').toLowerCase(); for (const [c,keys] of Object.entries(categoryKeywords)) if (keys.some(k=>n.includes(k))) return c; return 'other'; }

  static extractQuantity(text) { const m = String(text||'').match(/(\d+)/); return m?parseInt(m[1],10):1; }

  static isConfidentCommand(cmd, threshold=0.5) { return !!cmd && (cmd.confidenceScore||0) >= threshold && cmd.action!=='unknown'; }

  static extractItems(text, knownProducts=[]) {
    const t = String(text||'').toLowerCase(); const found=[]; const added=new Set();
    for (const p of knownProducts) {
      const name = p.name.toLowerCase();
      const brand = (p.brand||'').toLowerCase();
      if (t.includes(name) || (brand && t.includes(brand))) {
        if (added.has(p.name)) continue;
        // try to find a number before the name
        const rx = new RegExp('(\\d+)\\s+(?='+name.split(' ')[0]+')','i');
        const m = t.match(rx);
        const qty = m?parseInt(m[1],10):this.extractQuantity(t)||1;
        found.push({ name: p.name, quantity: qty, category: p.category }); added.add(p.name);
      }
    }
    return found;
  }
}

export default NLPProcessor;
