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
        relative w-24 h-24 rounded-full font-bold text-white text-lg
        transition-all duration-200 shadow-lg hover:shadow-xl
        flex items-center justify-center
        ${
          isListening
            ? 'bg-red-500 hover:bg-red-600 animate-pulse-ring'
            : 'bg-blue-500 hover:bg-blue-600'
        }
      `}
      aria-label={isListening ? 'Stop listening' : 'Start listening'}
    >
      <span className="text-3xl">{isListening ? '🎤' : '🎙️'}</span>
    </button>
  );
};

export default VoiceButton;
