import { useContext } from 'react';
import { EnquiryShortlistContext } from './shortlistContext';

export function useEnquiryShortlist() {
  const ctx = useContext(EnquiryShortlistContext);
  if (!ctx) {
    throw new Error('useEnquiryShortlist must be used inside EnquiryShortlistProvider');
  }
  return ctx;
}
