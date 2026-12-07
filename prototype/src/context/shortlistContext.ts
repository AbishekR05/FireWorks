import { createContext } from 'react';
import type { Product } from '../types/catalogue';

export interface EnquiryShortlistContextValue {
  items: Product[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  clearAll: () => void;
  isShortlisted: (productId: string) => boolean;
}

export const EnquiryShortlistContext =
  createContext<EnquiryShortlistContextValue | null>(null);
