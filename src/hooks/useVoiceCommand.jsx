import { useState, useCallback } from 'react';
import { voiceService } from '@/utils/voiceService';
import { NLPProcessor } from '@/utils/nlpProcessor';
import { SuggestionsService } from '@/utils/suggestionsService';
import { useShoppingStore } from '@/store/shoppingStore';
import toast from 'react-hot-toast';

// Mock products for NLP matching
const mockProducts = [
  { id: '1', name: 'Milk', category: 'dairy', price: 60, brand: 'Amul', image: '🥛' },
  { id: '2', name: 'Yogurt', category: 'dairy', price: 40, brand: 'Amul', image: '🥣' },
  { id: '3', name: 'Butter', category: 'dairy', price: 180, brand: 'Amul', image: '🧈' },
  { id: '4', name: 'Cheese', category: 'dairy', price: 250, brand: 'Britannia', image: '🧀' },
  { id: '5', name: 'Eggs', category: 'dairy', price: 60, brand: 'Fresh', image: '🥚' },
  { id: '6', name: 'Paneer', category: 'dairy', price: 200, brand: 'Amul', image: '🧀' },
  { id: '7', name: 'Bread', category: 'bakery', price: 35, brand: 'Britannia', image: '🍞' },
  { id: '8', name: 'Cake', category: 'bakery', price: 150, brand: 'Baked', image: '🎂' },
  { id: '9', name: 'Pastry', category: 'bakery', price: 60, brand: 'Local', image: '🥐' },
  { id: '10', name: 'Apple', category: 'produce', price: 80, brand: 'Local', image: '🍎' },
  { id: '11', name: 'Banana', category: 'produce', price: 40, brand: 'Local', image: '🍌' },
  { id: '12', name: 'Carrot', category: 'produce', price: 30, brand: 'Local', image: '🥕' },
  { id: '13', name: 'Tomato', category: 'produce', price: 40, brand: 'Local', image: '🍅' },
  { id: '14', name: 'Lettuce', category: 'produce', price: 50, brand: 'Local', image: '🥬' },
  { id: '15', name: 'Orange', category: 'produce', price: 70, brand: 'Local', image: '🍊' },
  { id: '16', name: 'Chicken', category: 'meat', price: 300, brand: 'Fresh', image: '🍗' },
  { id: '17', name: 'Fish', category: 'meat', price: 350, brand: 'Fresh', image: '🐟' },
  { id: '18', name: 'Beef', category: 'meat', price: 400, brand: 'Fresh', image: '🥩' },
  { id: '19', name: 'Chips', category: 'snacks', price: 30, brand: 'Lays', image: '🍿' },
  { id: '20', name: 'Cookies', category: 'snacks', price: 50, brand: 'Britannia', image: '🍪' },
  { id: '21', name: 'Nuts', category: 'snacks', price: 200, brand: 'Mixed', image: '🥜' },
  { id: '22', name: 'Coffee', category: 'beverages', price: 100, brand: 'Nescafe', image: '☕' },
  { id: '23', name: 'Tea', category: 'beverages', price: 50, brand: 'Lipton', image: '🫖' },
  { id: '24', name: 'Juice', category: 'beverages', price: 60, brand: 'Real', image: '🧃' },
  { id: '25', name: 'Soap', category: 'household', price: 40, brand: 'Dettol', image: '🧼' },
  { id: '26', name: 'Detergent', category: 'household', price: 150, brand: 'Ariel', image: '🧹' },
  { id: '27', name: 'Toilet Paper', category: 'household', price: 100, brand: 'RoyalBaby', image: '🧻' },
  { id: '28', name: 'Shampoo', category: 'personal-care', price: 150, brand: 'Dove', image: '🧴' },
  { id: '29', name: 'Toothpaste', category: 'personal-care', price: 60, brand: 'Colgate', image: '🪥' },
];

export const useVoiceCommand = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState(null);
  const addItem = useShoppingStore((state) => state.addItem);
  const selectedLanguage = useShoppingStore((state) => state.selectedLanguage);

  const handleVoiceResult = useCallback((text) => {
    try {
      // Parse command with NLP and product matching
      const command = NLPProcessor.parseCommand(text, mockProducts);

      if (!NLPProcessor.isConfidentCommand(command, 0.4)) {
        toast.error('Could not understand. Please try again.');
        return;
      }

      const items = useShoppingStore.getState().items;

      switch (command.action) {
        case 'add': {
          const priceFromDb = SuggestionsService.getPriceForItem(command.itemName);
          addItem({
            name: command.itemName,
            quantity: command.quantity,
            unit: command.unit || 'piece',
            category: command.category || 'other',
            price: command.price || priceFromDb,
            brand: command.brand,
          });
          toast.success(
            `✅ Added ${command.quantity} ${command.unit} of ${command.itemName}`
          );
          break;
        }

        case 'remove': {
          // Find item by name
          const itemToRemove = items.find(
            (item) => item.name.toLowerCase().includes(command.itemName.toLowerCase()) ||
                      command.itemName.toLowerCase().includes(item.name.toLowerCase())
          );

          if (itemToRemove) {
            useShoppingStore.getState().removeItem(itemToRemove.id);
            toast.success(`❌ Removed ${itemToRemove.name} from your list`);
          } else {
            toast.error(`Could not find ${command.itemName} in your list`);
          }
          break;
        }

        case 'search': {
          toast.info(`🔍 Search feature available in the panel. Searching for: ${command.itemName}`);
          break;
        }

        case 'substitute': {
          const substitutes = SuggestionsService.getSubstituteSuggestions(command.itemName);
          if (substitutes.length > 0) {
            toast.success(`Found ${substitutes.length} alternatives for ${command.itemName}`);
          } else {
            toast.info(`No substitutes found for ${command.itemName}`);
          }
          break;
        }

        default: {
          toast.info(NLPProcessor.generateResponse(command));
        }
      }

      setTranscript('');
    } catch (err) {
      setError('Error processing voice command');
      toast.error('Error processing command');
    }
  }, [addItem]);

  const startListening = useCallback(() => {
    if (isListening) {
      return;
    }

    if (!voiceService.isSupported()) {
      setError('Voice recognition not supported in your browser');
      toast.error('Voice recognition not supported');
      return;
    }

    setIsListening(true);
    setError(null);

    voiceService.setLanguage(selectedLanguage);
    voiceService.start(
      (result) => {
        setTranscript(result.transcript);

        if (result.isFinal) {
          handleVoiceResult(result.transcript);
          setIsListening(false);
        }
      },
      (error) => {
        setError(error);
        setIsListening(false);
        toast.error(error);
      }
    );
  }, [selectedLanguage, isListening, handleVoiceResult]);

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
