import { createContext, type ReactNode } from 'react';

export interface RouterLocation {
  pathname: string;
  search: string;
}

export interface RouterContextValue {
  location: RouterLocation;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

export const RouterContext = createContext<RouterContextValue | null>(null);
export const ParamsContext = createContext<Record<string, string>>({});
export const OutletContext = createContext<ReactNode>(null);
