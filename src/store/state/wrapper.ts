import { RefObject } from 'react';

import { create } from 'zustand';

interface WrapperRefStore {
  containerRef: RefObject<HTMLDivElement> | any;
  setContainerRef: (ref: RefObject<HTMLDivElement>) => void;
}

export const useWrapperRefStore = create<WrapperRefStore>((set) => ({
  containerRef: null,
  setContainerRef: (ref) => set({ containerRef: ref }),
}));