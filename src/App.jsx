import React from 'react';
import { Toaster } from 'react-hot-toast';
import ShoppingListContainer from '@/components/ShoppingListContainer';
import VoiceButton from '@/components/VoiceButton';
import LanguageSelector from '@/components/LanguageSelector';
import SearchPanel from '@/components/SearchPanel';

export default function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 py-12 px-4 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12 animate-fadeIn">
          <div className="mb-4 text-6xl">🛒</div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
            Voice Shopping
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Smart shopping with voice commands. Add items, get suggestions, and manage your list effortlessly.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-gray-400">
            <span className="flex items-center gap-1">🎤 Voice Control</span>
            <span className="text-gray-600">•</span>
            <span className="flex items-center gap-1">🎯 Smart Suggestions</span>
            <span className="text-gray-600">•</span>
            <span className="flex items-center gap-1">🌐 Multilingual</span>
          </div>
        </header>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 px-4">
          <div className="w-full sm:w-auto">
            <LanguageSelector />
          </div>
          <div className="flex justify-center flex-1">
            <VoiceButton />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ShoppingListContainer />
          </div>
          <div className="lg:col-span-1">
            <SearchPanel />
          </div>
        </div>
      </div>
      <Toaster position="bottom-right" />
    </main>
  );
}
