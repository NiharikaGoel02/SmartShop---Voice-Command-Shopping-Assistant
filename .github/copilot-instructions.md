# Voice Command Shopping Assistant - Project Instructions

## Project Overview
A voice-based shopping list manager with smart suggestions, NLP processing, and intelligent product recommendations.

## Project Structure
- `/src/app` - Next.js App Router pages and API routes
- `/src/components` - React components for UI
- `/src/lib` - Utility functions and helpers
- `/src/utils` - Voice processing, NLP, and business logic
- `/src/types` - TypeScript type definitions
- `/src/hooks` - Custom React hooks
- `/src/store` - State management (Zustand)
- `/public` - Static assets

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file with:
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Run Development Server
```bash
npm run dev
```

Server runs on http://localhost:3000

### 4. Build for Production
```bash
npm run build
npm start
```

### 5. Run Tests
```bash
npm test
```

## Key Features Implemented

### 1. Voice Input System
- Voice Command Recognition using Web Speech API
- Natural Language Processing for varied user phrases
- Multilingual support infrastructure

### 2. Smart Suggestions Engine
- Product recommendations based on history
- Seasonal recommendations
- Substitute suggestions

### 3. Shopping List Management
- Add/Remove/Modify items via voice or text
- Automatic categorization (dairy, produce, snacks, etc.)
- Quantity management

### 4. Voice-Activated Search
- Item search with filters
- Price range filtering
- Brand/size specifications

### 5. UI/UX
- Minimalist interface
- Real-time visual feedback
- Mobile/voice-optimized design

## Development Guidelines

- Use TypeScript for type safety
- Follow the component structure in `/src/components`
- Store shared state in `/src/store` using Zustand
- Implement API routes in `/src/app/api`
- Use utility functions from `/src/utils`

## API Routes
- `POST /api/items/add` - Add item to list
- `DELETE /api/items/:id` - Remove item
- `GET /api/items` - Get all items
- `POST /api/voice/process` - Process voice input
- `GET /api/suggestions` - Get smart suggestions
- `GET /api/search` - Search items

## Tech Stack
- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Voice Processing**: Web Speech API
- **NLP**: Natural language processing library
- **Testing**: Jest, React Testing Library

## Debugging

### Run ESLint
```bash
npm run lint
```

### Debug Mode
Development server includes source maps for debugging in browser DevTools.

## Deployment
Ready to deploy on Vercel, Netlify, or any Node.js hosting platform.
