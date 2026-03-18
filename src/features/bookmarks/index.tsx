"use client";
import React, { useEffect } from 'react';

import { FeedCard } from '@/components/customs/FeedCard';
import { FlexLayout } from '@/components/customs/FlexLayout';
import { GridLayout } from '@/components/customs/GridLayout';
import LoadMoreTrigger from '@/components/customs/LoadMoreTrigger';
import { SkeletonCard } from '@/components/customs/SkeletonLoaders';
import {
    cardDataList,
    CardDataList,
} from '@/configs/common';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';
import PageContainer from '@/providers/page-container';
import { useWrapperRefStore } from '@/store/state/wrapper';
import { useItemsForRows } from '@/utils/itemsInRows';
import SearchBar from './components/searchbar';
import NewFolderModal from './components/newfolder-modal';
import NewFolderSheet from './components/newfolder-modal-mobile';

const breakpoints = [
    { minWidth: 0, columns: 1 },
    { minWidth: 656, columns: 1 },
    { minWidth: 1020, columns: 2 },
    { minWidth: 1260, columns: 3 },
    { minWidth: 1600, columns: 4 },
    { minWidth: 1908, columns: 5 },
    { minWidth: 2216, columns: 6 },
];

const NUMBER_ITEMS = 2;

export const BookmarksPage = () => {
    const itemCount = useItemsForRows(breakpoints, NUMBER_ITEMS, 200);
    const [items, setItems] = React.useState<CardDataList>([]);

    const [isLoading, setIsLoading] = React.useState(false);
    const [hasMore, setHasMore] = React.useState(true);
    const { containerRef } = useWrapperRefStore();
    const isPhone = useIsMobile(656);
    const isMobile = useIsMobile(1020);

    const generateRandomCards = () => {
        return Array.from({ length: itemCount }, () => {
            const randomIndex = Math.floor(Math.random() * cardDataList.length);
            return cardDataList[randomIndex];
        });
    };

    const loadMore = () => {
        if (isLoading || !hasMore) return;

        setIsLoading(true);
        setItems(prev => {
            if (prev.length >= 100) {
                setHasMore(false);
                return prev;
            }
            const newItems = cardDataList.length >= itemCount
                ? cardDataList.slice(0, itemCount)
                : generateRandomCards();

            return [...prev, ...newItems];
        });
        setIsLoading(false);
    };

    useEffect(() => {
        loadMore();
    }, []);

    useEffect(() => {
        if (!hasMore || isLoading || items.length > 0) return;

        const timeout = setTimeout(() => {
            if (window.innerHeight >= document.documentElement.scrollHeight) {
                loadMore();
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, [items.length, hasMore, isLoading]);
    return (
        <PageContainer>
            <FlexLayout
                direction="col"
                align="center"
                justify="start"
                className="w-full relative pt-10 md:pt-5 gap-3 pb-5 px-1 md:px-10"
            >
                <SearchBar isMobile={isMobile} />
                <GridLayout
                    className={cn("w-fit gap-8", isMobile ? "w-full gap-4" : "")}
                    breakpoints={breakpoints}
                >
                    {items.map((cardData, index) => (
                        <FeedCard key={index} cardData={cardData} isPhone={isPhone} isMobile={isMobile} />
                    ))}

                </GridLayout>
                <LoadMoreTrigger
                    isLoading={isLoading}
                    hasMore={hasMore}
                    threshold={100}
                    containerRef={containerRef}
                    onLoadMore={() => loadMore()}
                    position="at-last"
                    loader={
                        <GridLayout
                            breakpoints={breakpoints}
                            className="w-full !flex !flex-col md:!grid md:w-fit gap-8"
                        >
                            {Array.from({ length: itemCount }).map((_, index) => (
                                <SkeletonCard key={index} />
                            ))}
                        </GridLayout>
                    }
                    endMessage={
                        <div className="text-gray-400 mt-2 font-bold flex items-center justify-center h-[100px]">
                            No more data
                        </div>
                    }
                    triggerType={"scroll"}
                />
                {isPhone && <NewFolderSheet />}
            </FlexLayout>
        </PageContainer>
    );
};
