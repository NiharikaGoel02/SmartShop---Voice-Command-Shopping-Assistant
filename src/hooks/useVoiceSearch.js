import { useState, useCallback } from 'react';
import { voiceService } from '@/utils/voiceService';
import { useShoppingStore } from '@/store/shoppingStore';
import toast from 'react-hot-toast';

export const useVoiceSearch = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);
  const selectedLanguage = useShoppingStore((state) => state.selectedLanguage);

  const startListening = useCallback((onSearchResult) => {
    if (isListening) {
      return;
    }

    if (!voiceService.isSupported()) {
      setError('Voice recognition not supported');
      toast.error('Voice recognition not supported');
      return;
    }

    setIsListening(true);
    setError(null);
    setTranscript('');

    voiceService.setLanguage(selectedLanguage);
    voiceService.start(
      (result) => {
        setTranscript(result.transcript);

        if (result.isFinal) {
          // Extract search query from voice input
          const searchQuery = result.transcript.trim().toLowerCase();
          
          // Remove common search phrases
          let cleanQuery = searchQuery
            .replace(/^(search for|find|look for|show me|get)\s+/i, '')
            .replace(/\s+(in|from)\s+(dairy|produce|meat|bakery|frozen|snacks|beverages|household|personal-care)/i, '')
            .trim();

          setTranscript('');
          setIsListening(false);
          
          if (cleanQuery.length > 0) {
            onSearchResult(cleanQuery);
          }
        }
      },
      (error) => {
        setError(error);
        setIsListening(false);
        toast.error(error);
      }
    );
  }, [selectedLanguage, isListening]);

  const stopListening = useCallback(() => {
    voiceService.stop();
    setIsListening(false);
  }, []);

  return {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
  };
};
