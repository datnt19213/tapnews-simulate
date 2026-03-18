import React from "react";

import {
  ChevronLeft,
  ChevronRight,
  CircleSlash2,
  Filter,
  Grid2x2Plus,
  Hash,
  Pencil,
  Sparkle,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { FlexLayout } from "@/components/customs";
import ModalAdvance from "@/components/customs/ModalAdvance";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { useCustomFeedModalStore } from "@/store/state/custom-feed-modal";

import { AiPower } from "../mini-components/ai-power";
import BlockContent from "../mini-components/block-content";
import { ContentPreference } from "../mini-components/content-preference";
import ContentSource from "../mini-components/content-source";
import FeedConfig from "../mini-components/feed-config";
import { FilterFeed } from "../mini-components/filter";
import TagSearch from "../mini-components/tag-search";

const MENU_ITEMS = [
  { id: 1, icon: Pencil, title: "General", value: "general" },
  { id: 2, icon: Hash, title: "Tags", value: "tags" },
  { id: 3, icon: UserPlus, title: "Content sources", value: "content-sources" },
  {
    id: 4,
    icon: Grid2x2Plus,
    title: "Content preferences",
    value: "content-preferences",
  },
  { id: 5, icon: Sparkles, title: "AI superpowers", value: "ai-superpowers" },
  { id: 6, icon: Filter, title: "Filters", value: "filters" },
  {
    id: 7,
    icon: CircleSlash2,
    title: "Blocked content",
    value: "blocked-content",
  },
];
export const CustomFeed = () => {
  const { isOpen, setIsOpen, currentModalMenu, setCurrentModalMenu } =
    useCustomFeedModalStore();
  const isPhone = useIsMobile(656);

  function handleMenu(value: string): void {
    setCurrentModalMenu(value);
  }

  return (
    <ModalAdvance
      title={
        <>
          {isPhone && (
            <FlexLayout
              justify="between"
              align="center"
              className="w-full h-14 px-4 border-b border-border"
            >
              <FlexLayout
                className={cn(
                  "gap-3",
                  currentModalMenu !== "" && isPhone && "!w-fit justify-start"
                )}
              >
                {currentModalMenu === "" && isPhone && (
                  <ChevronLeft
                    className="w-6 h-6 text-black dark:text-white"
                    onClick={() => setIsOpen(false)}
                  />
                )}
                {((currentModalMenu === "" && isPhone) ||
                  (currentModalMenu !== "" && !isPhone)) && (
                  <FlexLayout className={cn("gap-3")}>
                    <Hash className="w-6 h-6 text-black dark:text-white" />
                    <h3 className="text-xl font-bold text-black dark:text-white">
                      Yet another new feed
                    </h3>
                  </FlexLayout>
                )}
              </FlexLayout>
              {currentModalMenu !== "" && (
                <FlexLayout
                  className={cn(
                    "gap-3",
                    currentModalMenu !== "" &&
                      isPhone &&
                      "w-full justify-between"
                  )}
                >
                  <Button
                    variant="secondary"
                    className="w-fit h-8 bg-muted"
                    onClick={() =>
                      isPhone ? setCurrentModalMenu("") : setIsOpen(false)
                    }
                  >
                    <span className="mt-1">Cancel</span>
                  </Button>
                  <Button className="w-fit h-8 !p-0 flex items-center gap-2 !px-2.5 !pr-3 bg-black dark:bg-white hover:bg-black">
                    <Sparkle className="min-w-5 h-5 text-pink-700" />
                    <span className="text-white dark:text-black font-bold !text-base mt-1">
                      Level Up with Plus
                    </span>
                  </Button>
                </FlexLayout>
              )}
            </FlexLayout>
          )}
          {!isPhone && (
            <FlexLayout
              justify="between"
              align="center"
              className="w-full h-14 px-4 border-b border-border"
            >
              <FlexLayout className={cn("gap-3")}>
                <FlexLayout className={cn("gap-3")}>
                  <Hash className="w-6 h-6 text-black dark:text-white" />
                  <h3 className="text-xl font-bold text-black dark:text-white">
                    Yet another new feed
                  </h3>
                </FlexLayout>
              </FlexLayout>
              <FlexLayout className={cn("gap-3")}>
                <Button
                  variant="secondary"
                  className="w-fit h-8 bg-muted"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mt-1">Cancel</span>
                </Button>
                <Button className="w-fit h-8 !p-0 flex items-center gap-2 !px-2.5 !pr-3 bg-black dark:bg-white hover:bg-black">
                  <Sparkle className="min-w-5 h-5 text-pink-700" />
                  <span className="text-white dark:text-black font-bold !text-base mt-1">
                    Level Up with Plus
                  </span>
                </Button>
              </FlexLayout>
            </FlexLayout>
          )}
        </>
      }
      open={isOpen}
      onClose={() => setIsOpen(false)}
      type={isPhone ? "drawer" : "modal"}
      className="!max-w-[1018px] h-full w-full sm:max-h-[640px] p-0 !gap-0 overflow-hidden"
    >
      <>
        {isPhone && (
          <FlexLayout
            direction="row"
            className="w-full h-full gap-0 max-h-[calc(640px-56px)] overflow-hidden"
          >
            {currentModalMenu === "" && (
              <FlexLayout
                direction="col"
                className={cn(
                  "gap-0 max-w-[272px] animate-fade-right w-full p-2 border-r border-border",
                  currentModalMenu === "" && "max-w-full border-none"
                )}
              >
                {MENU_ITEMS.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => handleMenu(item.value)}
                    className={cn(
                      "w-full h-12 !text-[15px] flex items-center justify-between hover:bg-muted text-left dark:hover:bg-muted",
                      currentModalMenu === item.value && "bg-muted"
                    )}
                  >
                    <FlexLayout className="gap-2">
                      <item.icon className="w-5 h-5 text-black dark:text-white" />{" "}
                      <span className="text-black dark:text-white">
                        {item.title}
                      </span>
                    </FlexLayout>
                    <ChevronRight className="w-4 h-4 text-black dark:text-white" />
                  </Button>
                ))}
              </FlexLayout>
            )}
            {currentModalMenu !== "" && (
              <FlexLayout
                direction="col"
                className="w-full animate-fade-left overflow-y-scroll [&::-webkit-scrollbar-track]:!bg-transparent"
              >
                {currentModalMenu === "general" && <FeedConfig />}
                {currentModalMenu === "tags" && <TagSearch />}
                {currentModalMenu === "content-sources" && <ContentSource />}
                {currentModalMenu === "ai-superpowers" && <AiPower />}
                {currentModalMenu === "filters" && <FilterFeed />}
                {currentModalMenu === "content-preferences" && (
                  <ContentPreference />
                )}
                {currentModalMenu === "blocked-content" && <BlockContent />}
              </FlexLayout>
            )}
          </FlexLayout>
        )}
        {!isPhone && (
          <FlexLayout
            direction="row"
            className="w-full h-full gap-0 max-h-[calc(640px-56px)] overflow-hidden"
          >
            <FlexLayout
              direction="col"
              className={cn(
                "gap-0 max-w-[272px] animate-fade-right w-full p-2 border-r border-border"
              )}
            >
              {MENU_ITEMS.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => handleMenu(item.value)}
                  className={cn(
                    "w-full h-12 !text-[15px] flex items-center justify-between hover:bg-muted text-left dark:hover:bg-muted",
                    currentModalMenu === item.value && "bg-muted"
                  )}
                >
                  <FlexLayout className="gap-2">
                    <item.icon className="w-5 h-5 text-black dark:text-white" />{" "}
                    <span className="text-black dark:text-white">
                      {item.title}
                    </span>
                  </FlexLayout>
                  <ChevronRight className="w-4 h-4 text-black dark:text-white" />
                </Button>
              ))}
            </FlexLayout>
            <FlexLayout
              direction="col"
              className="w-full animate-fade-left overflow-y-scroll [&::-webkit-scrollbar-track]:!bg-transparent"
            >
              {currentModalMenu === "general" && <FeedConfig />}
              {currentModalMenu === "tags" && <TagSearch />}
              {currentModalMenu === "content-sources" && <ContentSource />}
              {currentModalMenu === "ai-superpowers" && <AiPower />}
              {currentModalMenu === "filters" && <FilterFeed />}
              {currentModalMenu === "content-preferences" && (
                <ContentPreference />
              )}
              {currentModalMenu === "blocked-content" && <BlockContent />}
            </FlexLayout>
          </FlexLayout>
        )}
      </>
    </ModalAdvance>
  );
};
