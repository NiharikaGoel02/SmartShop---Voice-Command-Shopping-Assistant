import React from 'react';
import { useShoppingStore } from '@/store/shoppingStore';

const LanguageSelector = () => {
  const selectedLanguage = useShoppingStore((state) => state.selectedLanguage);
  const setLanguage = useShoppingStore((state) => state.setLanguage);

  const languages = [
    { code: 'en-US', name: 'English', flag: '🇬🇧' },
    { code: 'hi-IN', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
    { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
    { code: 'de-DE', name: 'Deutsch', flag: '🇩🇪' },
  ];

  return (
    <div className="mb-6 bg-white rounded-lg p-4 shadow card-shadow">
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        🌐 Language
      </label>
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`
              px-3 py-2 rounded-lg font-semibold transition-all text-sm
              flex items-center gap-2
              ${
                selectedLanguage === lang.code
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            <span>{lang.flag}</span>
            {lang.name}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-3">
        💡 Try saying commands in your selected language!
      </p>
    </div>
  );
};

export default LanguageSelector;
