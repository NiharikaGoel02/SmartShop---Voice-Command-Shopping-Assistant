import { useEffect, useState, useCallback } from 'react';
import { SuggestionsService } from '@/utils/suggestionsService';
import { useShoppingStore } from '@/store/shoppingStore';

export const useSuggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const items = useShoppingStore((state) => state.items);
  const storeSuggestions = useShoppingStore((state) => state.setSuggestions);

  const refreshSuggestions = useCallback(() => {
    setIsLoading(true);
    try {
      const newSuggestions = SuggestionsService.getSmartSuggestions(items);
      setSuggestions(newSuggestions);
      storeSuggestions(newSuggestions);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  }, [items, storeSuggestions]);

  useEffect(() => {
    refreshSuggestions();
  }, [refreshSuggestions]);

  return { suggestions, isLoading, refreshSuggestions };
};
