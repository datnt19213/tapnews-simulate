//create store zustand to modal dialog state
import { create } from 'zustand';

interface NewSquadModalState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}
export const useNewSquadModalStore = create<NewSquadModalState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen: boolean) => set({ isOpen }),
}));