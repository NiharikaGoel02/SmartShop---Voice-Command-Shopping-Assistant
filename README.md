# Voice Command Shopping Assistant

A modern voice-based shopping list manager with smart suggestions, natural language processing, and intelligent product recommendations.

Live project link - https://smart-shop-voice-command-shopping-a.vercel.app/

## Features

### 1. Voice Input System
- **Voice Command Recognition**: Add items to your shopping list using voice commands (e.g., "Add milk," "I need apples")
- **Natural Language Processing**: Understands varied user phrases (e.g., "I want to buy bananas" vs. "Add bananas to my list")
- **Multilingual Support**: Ready for voice commands in multiple languages

### 2. Smart Suggestions Engine
- **Product Recommendations**: Based on previous shopping history or preferences
- **Seasonal Recommendations**: Suggests items that are in season
- **Substitute Suggestions**: Offers alternatives if a product is unavailable

### 3. Shopping List Management
- **Add/Remove Items**: Use voice commands to manage your list
- **Auto-Categorization**: Items are automatically categorized (dairy, produce, snacks, etc.)
- **Quantity Management**: Specify quantities using voice (e.g., "Add 2 bottles of water")

### 4. Voice-Activated Search
- **Item Search**: Find specific items with details like brand or size
- **Price Range Filtering**: Filter by price or brand
- **Voice-based Filters**: Use voice to specify search criteria

### 5. User Interface
- **Minimalist Design**: Clean and simple interface
- **Real-time Feedback**: Visual feedback for recognized items and actions
- **Mobile-Optimized**: Perfect for mobile devices and voice-only interactions

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Voice Processing**: Web Speech API
- **NLP**: Custom natural language processor
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd voice-shopping
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/        # React components
│   ├── VoiceButton.jsx
│   ├── ShoppingItem.jsx
│   ├── ShoppingListContainer.jsx
│   └── SuggestionsPanel.jsx
├── hooks/            # Custom React hooks
│   ├── useVoiceCommand.js
│   └── useSuggestions.js
├── store/            # Zustand state management
│   └── shoppingStore.js
├── utils/            # Utility functions
│   ├── voiceService.js
│   ├── nlpProcessor.js
│   └── suggestionsService.js
├── types/            # Type definitions
│   └── index.js
├── App.jsx           # Main app component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Usage

### Adding Items with Voice

1. Click the microphone button to start listening
2. Say commands like:
   - "Add milk" - adds milk to your list
   - "I need 2 bottles of water" - adds water with quantity
   - "Add organic apples" - adds apples with the brand "organic"

### Managing Items

- **Check off items**: Click the checkbox next to an item
- **Change quantity**: Use the +/- buttons
- **Remove items**: Click the X button
- **View suggestions**: Check the Smart Suggestions panel on the right

### Categories

Items are automatically categorized into:
- Dairy
- Produce
- Meat
- Bakery
- Frozen
- Snacks
- Beverages
- Household
- Personal Care
- Other

## API Routes (Future)

The following API routes are planned for backend integration:

- `POST /api/items/add` - Add item to list
- `DELETE /api/items/:id` - Remove item
- `GET /api/items` - Get all items
- `POST /api/voice/process` - Process voice input
- `GET /api/suggestions` - Get smart suggestions
- `GET /api/search` - Search items

## Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

**Note**: Voice recognition requires a browser that supports the Web Speech API.

## Keyboard Shortcuts

- `ESC` - Stop listening

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- [ ] Backend API integration with database
- [ ] User authentication and profiles
- [ ] Sharing shopping lists with family/friends
- [ ] Price comparison with local stores
- [ ] Barcode scanning
- [ ] Recipe suggestions based on items
- [ ] Dietary preference filtering
- [ ] Export to PDF or email
- [ ] Integration with grocery delivery services
- [ ] Offline support with sync

## Troubleshooting

### Voice Recognition Not Working

1. Check if your browser supports Web Speech API
2. Ensure microphone permissions are granted
3. Try refreshing the page
4. Check your microphone settings

### Items Not Being Recognized

1. Speak clearly and naturally
2. Try using simpler commands first
3. Wait for the listening indicator to appear before speaking
4. The confidence score is displayed for debugging

## Support

For issues and questions, please open an issue on GitHub or contact support.

---

**Made with ❤️ for smarter shopping**
