import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SideNavState = {
  status: boolean;
  close: () => void;
  open: () => void;
  toggle: () => void;
  setStatus: (status: boolean) => void;
}

export const useSideNavStore = create<SideNavState>()(
  (set) => ({
    status: false,
    close: () => set({ status: false }),
    open: () => set({ status: true }),
    toggle: () => set((state) => ({ status: !state.status })),
    setStatus: (status: boolean) => set({ status }),
  })
)