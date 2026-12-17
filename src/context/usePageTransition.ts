import { createContext, useContext } from 'react';
import type { NavigateOptions } from 'react-router-dom';

export interface TransitionContextValue {
  navigateTo: (to: string, options?: NavigateOptions) => void;
  isTransitioning: boolean;
  prefersReducedMotion: boolean;
}

export const TransitionContext = createContext<TransitionContextValue>({
  navigateTo: () => {},
  isTransitioning: false,
  prefersReducedMotion: false,
});

export function usePageTransition() {
  return useContext(TransitionContext);
}
