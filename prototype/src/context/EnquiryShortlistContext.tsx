import { useState, type ReactNode } from 'react';
import type { Product } from '../types/catalogue';
import { EnquiryShortlistContext } from './shortlistContext';

export function EnquiryShortlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleItem = (product: Product) => {
    setItems((prev) =>
      prev.some((entry) => entry.id === product.id)
        ? prev.filter((entry) => entry.id !== product.id)
        : [...prev, product]
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.id !== productId));
  };

  const clearAll = () => setItems([]);

  const isShortlisted = (productId: string) =>
    items.some((entry) => entry.id === productId);

  return (
    <EnquiryShortlistContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        toggleItem,
        removeItem,
        clearAll,
        isShortlisted,
      }}
    >
      {children}
    </EnquiryShortlistContext.Provider>
  );
}
