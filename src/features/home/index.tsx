"use client";
import React, { useEffect } from "react";

import { Settings2, ShieldCheck } from "lucide-react";

import { FeedCard } from "@/components/customs/FeedCard";
import { FlexLayout } from "@/components/customs/FlexLayout";
import { GridLayout } from "@/components/customs/GridLayout";
import LoadMoreTrigger from "@/components/customs/LoadMoreTrigger";
import { SkeletonCard } from "@/components/customs/SkeletonLoaders";
import { Button } from "@/components/ui/button";
import { breakpoints, cardDataList, CardDataList } from "@/configs/common";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import PageContainer from "@/providers/page-container";
import { useWrapperRefStore } from "@/store/state/wrapper";
import { useItemsForRows } from "@/utils/itemsInRows";
import { useRouter } from "next/navigation";

const NUMBER_ITEMS = 2;

export const HomePage = () => {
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
  const router = useRouter();
  const handleNavigate = (href: string) => {
    router.push(href);
  };

  const loadMore = () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setItems((prev) => {
      if (prev.length >= 100) {
        setHasMore(false);
        return prev;
      }
      const newItems =
        cardDataList.length >= itemCount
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
  // 	useEffect(() => {
  // 	const el = containerRef?.current;
  // 	if (!el || !hasMore || isLoading || items.length > 0) return;

  // 	const timeout = setTimeout(() => {
  // 		if (el.scrollHeight <= el.clientHeight) {
  // 			loadMore();
  // 		}
  // 	}, 300);

  // 	return () => clearTimeout(timeout);
  // }, [items.length, hasMore, isLoading, containerRef]);
  return (
    <PageContainer>
      <FlexLayout
        direction="col"
        align="center"
        justify="start"
        className="w-full relative pt-4 md:pt-5 gap-3 pb-5 px-1 md:px-10"
      >
        <GridLayout
          className={cn("w-fit gap-8", isMobile ? "w-full gap-4" : "")}
          breakpoints={breakpoints}
        >
          <FlexLayout
            direction="row"
            justify="start"
            align="center"
            className="w-full gap-3 hidden md:!flex col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6"
          >
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigate("/settings/feed/general")}
              className="bg-muted text-muted-foreground hover:!bg-foreground/10 font-bold text-md hover:text-foreground"
            >
              <Settings2 strokeWidth={1.8} className="size-6" /> Feed settings
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="bg-muted text-muted-foreground hover:!bg-foreground/10 font-bold text-md hover:text-foreground"
            >
              <ShieldCheck strokeWidth={1.8} className="size-7" />
            </Button>
          </FlexLayout>
          {items.map((cardData, index) => (
            <FeedCard
              key={index}
              cardData={cardData}
              isPhone={isPhone}
              isMobile={isMobile}
            />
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
      </FlexLayout>
    </PageContainer>
  );
};
