import React from 'react';
import { useVoiceCommand } from '@/hooks/useVoiceCommand';

const VoiceButton = () => {
  const { isListening, startListening, stopListening } = useVoiceCommand();

  const handleClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        relative px-8 py-4 rounded-full font-bold text-white text-lg
        transition-all duration-300 shadow-2xl hover:shadow-2xl transform hover:scale-110
        flex items-center gap-3 justify-center
        ${
          isListening
            ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 animate-pulse-glow'
            : 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-700'
        }
      `}
      aria-label={isListening ? 'Stop listening' : 'Start listening'}
    >
      <span className="text-2xl animate-bounce">{isListening ? '🎤' : '🎙️'}</span>
      <span className="hidden sm:inline">{isListening ? 'Listening...' : 'Start Listening'}</span>
      {isListening && <span className="absolute inset-0 rounded-full animate-ping opacity-50\" style={{background: 'rgba(255, 0, 0, 0.5)'}}></span>}
    </button>
  );
};

export default VoiceButton;
