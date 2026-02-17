'use client';

import React from 'react';
import ShoppingListContainer from '@/components/ShoppingListContainer';
import VoiceButton from '@/components/VoiceButton';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🛒 Voice Shopping
          </h1>
          <p className="text-lg text-gray-600">
            Build your shopping list with your voice
          </p>
        </header>

        {/* Voice Button */}
        <div className="mb-8 flex justify-center">
          <VoiceButton />
        </div>

        {/* Shopping List */}
        <ShoppingListContainer />
      </div>
    </main>
  );
}
