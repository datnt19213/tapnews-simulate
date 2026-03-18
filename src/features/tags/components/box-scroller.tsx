"use client";
import React, { FC, useRef, useState } from "react";
import { Atom, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { FlexLayout, GridLayout } from "@/components/customs";
import { breakpoints, CardDataList, cardDataList } from "@/configs/common";
import { FeedCard } from "@/components/customs";

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/common";
import { Button } from "@/components/ui/button";

interface BoxScrollerProps {
  boxLabel: string | React.ReactNode;
}

// Converted breakpoints to Swiper format
const swiperBreakpoints = {
  0: { slidesPerView: 1 },
  656: { slidesPerView: 2 },
  1020: { slidesPerView: 2 },
  1260: { slidesPerView: 3 },
  1600: { slidesPerView: 4 },
  1908: { slidesPerView: 5 },
  2216: { slidesPerView: 6 },
};

export const BoxScroller: FC<BoxScrollerProps> = ({ boxLabel }) => {
  const isMobile = useIsMobile(1020);
  const isPhone = useIsMobile(656);
  const swiperRef = useRef<any>(null); // Ref to store Swiper instance
  const [canScrollLeft, setCanScrollLeft] = useState(false); // Track if can scroll left
  const [canScrollRight, setCanScrollRight] = useState(true); // Track if can scroll right

  // Handle swiper instance and navigation state
  const handleSwiper = (swiper: any) => {
    swiperRef.current = swiper;

    setCanScrollLeft(!swiper.isBeginning);
    setCanScrollRight(!swiper.isEnd);

    swiper.on("slideChange", () => {
      setCanScrollLeft(!swiper.isBeginning);
      setCanScrollRight(!swiper.isEnd);
    });
  };

  // Scroll function for buttons
  const scroll = (direction: "left" | "right") => {
    if (swiperRef.current) {
      if (direction === "left") {
        swiperRef.current.slidePrev();
      } else {
        swiperRef.current.slideNext();
      }
    }
  };

  return (
    <div className="w-full mb-10 ">
      {/* Header */}
      <FlexLayout className="justify-between items-center mb-6">
        <div className="flex items-center gap-3 !justify-between w-full">
          {boxLabel}
          <div className="hidden flex-row items-center gap-3 sm:flex">
            <Button
              variant="ghost"
              disabled={!canScrollLeft}
              className="inline-flex cursor-pointer flex-row items-center shadow-none transition duration-200 ease-in-out justify-center font-bold iconOnly h-10 w-10 p-0 rounded-[12px] hover:!bg-foreground/15"
              onClick={() => scroll("left")}
            >
              <ChevronLeft className="size-7" />
            </Button>
            <Button
              variant="ghost"
              disabled={!canScrollRight}
              className="inline-flex cursor-pointer flex-row items-center shadow-none transition duration-200 ease-in-out justify-center font-bold iconOnly h-10 w-10 p-0 rounded-[12px] hover:!bg-foreground/15 hover:!text-foreground"
              onClick={() => scroll("right")}
            >
              <ChevronRight className="size-7" />
            </Button>
          </div>
        </div>
      </FlexLayout>

      <div className="relative flex lg:w-5xl xl:w-full mx-auto">
        <Swiper
          setWrapperSize
          spaceBetween={32}
          breakpoints={swiperBreakpoints}
          modules={[Navigation]} // Include Navigation module
          onSwiper={handleSwiper} // Initialize swiper instance
          className="!mx-auto"
        >
          {cardDataList.map((cardData, index) => (
            <SwiperSlide key={index} className="w-full">
              <div className="h-full flex ">
                <FeedCard
                  cardData={cardData}
                  isMobile={isMobile}
                  isPhone={isPhone}
                  isHorizontal={false}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
