import React from 'react';
import { Toaster } from 'react-hot-toast';
import ShoppingListContainer from '@/components/ShoppingListContainer';
import VoiceButton from '@/components/VoiceButton';
import LanguageSelector from '@/components/LanguageSelector';
import SearchPanel from '@/components/SearchPanel';

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🛒 Voice Shopping Assistant
          </h1>
          <p className="text-lg text-gray-600">
            Build your shopping list with your voice
          </p>
        </header>

        {/* Language Selector */}
        <LanguageSelector />

        {/* Voice Button */}
        <div className="mb-8 flex justify-center">
          <VoiceButton />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Shopping List - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ShoppingListContainer />
          </div>

          {/* Search Panel - Right Sidebar */}
          <div className="lg:col-span-1">
            <SearchPanel />
          </div>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </main>
  );
}
