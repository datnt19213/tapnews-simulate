//create store zustand to modal dialog state
import { create } from 'zustand';

interface CustomFeedModalState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  currentModalMenu: string;
  setCurrentModalMenu: (currentModalMenu: string) => void;
}
export const useCustomFeedModalStore = create<CustomFeedModalState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen: boolean) => set({ isOpen }),
  currentModalMenu: "general",
  setCurrentModalMenu: (currentModalMenu: string) => set({ currentModalMenu }),
}));