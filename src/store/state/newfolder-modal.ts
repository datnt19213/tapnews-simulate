import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import NewFolderModal from '../../features/bookmarks/components/newfolder-modal';

type NewFolderModalState = {
    status: boolean;
    close: () => void;
    open: () => void;
    toggle: () => void;
    setStatus: (status: boolean) => void;
}

export const useNewFolderStore = create<NewFolderModalState>()(
    (set) => ({
        status: false,
        close: () => set({ status: false }),
        open: () => set({ status: true }),
        toggle: () => set((state) => ({ status: !state.status })),
        setStatus: (status: boolean) => set({ status }),
    })
)