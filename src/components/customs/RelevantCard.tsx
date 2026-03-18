import * as React from "react";

import { ArrowBigDown, ArrowBigUp, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import { CardConfigProps, FeedImageArea, FeedTitle } from "./FeedCard";
import { CardData } from "@/configs/common";


function RelevantCardHeader() {
  return (
    <CardHeader className="w-full flex flex-col items-start justify-between px-4 mb-6">
      <div className="flex flex-col w-full ">
        <div className="flex justify-between w-full">
          <div className="text-lg font-bold">
            Want to see more posts like this?
          </div>
          <div>
            <Button
              size="icon"
              className="size-8 hover:!bg-foreground/10 text-foreground/70"
              variant="ghost"
            >
              <X strokeWidth={3} />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        <Button
          variant="outline"
          className="!border-foreground/40 bg-background/50 text-foreground size-10 hover:!bg-foreground/10 hover:text-foreground"
          size="icon"
        >
          <ArrowBigUp className="size-6" />
        </Button>
        <Button
          variant="outline"
          className="!border-foreground/40 bg-background/50 text-foreground size-10 hover:!bg-foreground/10 hover:text-foreground"
          size="icon"
        >
          <ArrowBigDown className="size-6" />
        </Button>
      </div>
    </CardHeader>
  );
}
const RelevantCardContent = ({
  cardData,
  isMobile,
  isPhone,
}: {
  cardData: CardData;
  isMobile: boolean;
  isPhone: boolean;
}) => {
  return isMobile ? (
    <div className="flex flex-row gap-x-3 mt-3">
      <div
        className={cn(
          "flex flex-col mx-3 w-full justify-between",
          !cardData.imageUrl ? "" : "basis-2/3"
        )}
      >
        <div className="mb-2">
          <FeedTitle
            cardData={cardData}
            isMobile={isMobile}
            isPhone={isPhone}
          />
        </div>
      </div>
      {cardData.imageUrl && (
        <div className="basis-1/3">
          <FeedImageArea cardData={cardData} isMobile={isMobile} />
        </div>
      )}
    </div>
  ) : (
    <>
      <FeedTitle cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
      <FeedImageArea cardData={cardData} isMobile={isMobile} />
    </>
  );
};

function RelevantCard({
  cardData,
  isPhone,
  isMobile,
  config,
}: {
  cardData: CardData;
  isPhone: boolean;
  isMobile: boolean;
  config: CardConfigProps;
}) {
  return (
    <Card
      className={cn(
        "w-full max-h-[272px] h-full md:max-h-fit overflow-hidden animate-fade-up lg:max-w-xs md:max-w-sm  group relative",
        isMobile
          ? "bg-background border-0 border-t !shadow-none"
          : "bg-foreground/8 rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl",
        config.isHorizontal && "!max-w-full"
      )}
    >
      <div className="w-full mx-auto flex flex-col content-between justify-between h-full">
        <RelevantCardHeader />
        <CardContent
          className={cn(
            "w-full p-2 border-t border-foreground/10 rounded-xl",
            isMobile ? "border-y" : ""
          )}
        >
          <RelevantCardContent
            cardData={cardData}
            isMobile={isMobile}
            isPhone={isPhone}
          />
        </CardContent>
      </div>
    </Card>
  );
}

export { RelevantCard, RelevantCardHeader };
