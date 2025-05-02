//kept file  for reference
import { useContext } from 'react';
import { ItemsContext } from '../contexts/ItemsContextProvider';

export function useItemsContext() {
  if (!context) {
    throw new Error('useItemsContext must be used with ItemsContextProvider');
  }
  const context = useContext(ItemsContext);
  return context;
}
