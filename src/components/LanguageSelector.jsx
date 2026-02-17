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
    <div className="mb-6 glass-effect rounded-xl p-6 card-shadow border border-white/20 animate-fadeIn">
      <label className="block text-sm font-bold text-transparent bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text mb-4">
        🌐 Language
      </label>
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`
              px-4 py-2 rounded-lg font-semibold transition-all text-sm flex items-center gap-2 shadow-md hover:shadow-lg transform hover:scale-105
              ${
                selectedLanguage === lang.code
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/20'
              }
            `}
          >
            <span>{lang.flag}</span>
            {lang.name}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-300 mt-4 italic">
        💡 Try saying commands in your selected language!
      </p>
    </div>
  );
};

export default LanguageSelector;
