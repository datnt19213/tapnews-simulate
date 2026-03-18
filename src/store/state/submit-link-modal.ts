//create store zustand to modal dialog state
import { create } from 'zustand';

interface SubmitLinkModalState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}
export const useSubmitLinkModalStore = create<SubmitLinkModalState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen: boolean) => set({ isOpen }),
}));