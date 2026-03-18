import { create } from 'zustand';

import { CardData } from '@/components/customs/FeedCard';

type FeedModalState = {
    status: boolean;
    closeFeedModal: () => void;
    openFeedModal: () => void;
    toggleFeedModal: () => void;
    setStatus: (status: boolean) => void;
    cardData: CardData | null;
    setCardData: (cardData: CardData) => void;
}

export const useFeedModalStore = create<FeedModalState>()(
    (set) => ({
        status: false,
        closeFeedModal: () => set({ status: false }),
        openFeedModal: () => set({ status: true }),
        toggleFeedModal: () => set((state) => ({ status: !state.status })),
        setStatus: (status: boolean) => set({ status }),
        cardData: null,
        setCardData: (cardData: CardData) => set({ cardData }),
    })
)