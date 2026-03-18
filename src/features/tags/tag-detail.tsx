"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { relate, Tag } from "@/configs/full_tag_data";
import PageContainer from "@/providers/page-container";
import Link from "next/link";
import {
  ArrowBigUp,
  CircleSlash2,
  EllipsisVertical,
  ExternalLink,
  Hash,
  MessageSquareText,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "@/components/customs/Image";
import { breakpoints, cardDataList, sources } from "@/configs/common";
import { BoxScroller } from "./components/box-scroller";
import { FeedCard, GridLayout } from "@/components/customs";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/common";

const TagDetail = () => {
  const { slug } = useParams() as { slug: string };
  const [tag, setTag] = useState<Tag | null>(null);
  const isPhone = useIsMobile(656);
  const isMobile = useIsMobile(1020);

  useEffect(() => {
    const fetchTag = async () => {
      const { tags } = await import("@/configs/full_tag_data");
      const found = tags.find((t: Tag) => t.slug === slug) || null;
      setTag(found);
    };

    fetchTag();
  }, [slug]);

  if (!tag) {
    return <div className="p-10 text-red-500">This tag does not exist.</div>;
  }

  return (
    <PageContainer className="pt-0 sm:p-4 md:px-10 md:py-5 md:pt-21 flex flex-col flex-1 items-start max-w-full pb-16">
      <div className="mb-10 flex w-full flex-col gap-5 rounded-[16px] border border-border-subtlest-tertiary p-4">
        <div className="flex items-center font-bold">
          <Hash className="mr-1 size-14" />
          <h1 className="ml-2 w-fit text-2xl">{tag.name}</h1>
        </div>
        <div className="flex flex-row gap-3 h-8">
          <Button className="gap-x-0 inline-flex cursor-pointer flex-row items-center border text-background !text-[15px] shadow-none transition duration-200 ease-in-out justify-center font-bold !px-3 h-8 rounded-[10px] bg-foreground hover:!bg-foreground/90 !py-0">
            <Plus strokeWidth={1.2} className="size-6 text-base mr-1 -ml-2" />
            Follow
          </Button>
          <Button className="gap-x-0 inline-flex cursor-pointer flex-row items-center border-0 text-muted-foreground hover:text-foreground !text-[15px] shadow-none transition duration-200 ease-in-out justify-center font-bold !px-3 h-8 rounded-[10px] bg-muted hover:!bg-foreground/15 !py-0">
            <CircleSlash2
              strokeWidth={1.2}
              className="size-6 text-base mr-1 -ml-2"
            />
            Block
          </Button>
          <Button className="gap-x-0 inline-flex cursor-pointer flex-row items-center border-0 text-muted-foreground hover:text-foreground !text-[15px] shadow-none transition duration-200 ease-in-out justify-center font-bold !px-1.5 h-8 w-8 rounded-[10px] bg-muted hover:!bg-foreground/15 !py-0">
            <EllipsisVertical strokeWidth={1.2} className="size-6 text-base" />
          </Button>
        </div>
        <p className="text-[17px]">{tag.description}</p>
        <div className="hidden sm:block sm:wrap">
          <p className="mb-3 text-muted-foreground text-xs">Related tags:</p>
          <div className="scrollbar-none flex gap-2 overflow-x-auto flex-wrap">
            {relate.map((tag, index) => (
              <a
                key={index}
                className="text-[15px] hover:text-foreground hover:!bg-foreground/15 text-muted-foreground cursor-pointer border-0 !bg-muted flex-row items-center !shadow-none transition duration-200 ease-in-out justify-center font-bold h-6 !px-2 !rounded-sm relative"
              >
                {tag.toLocaleLowerCase()}
              </a>
            ))}
          </div>
        </div>
        <a
          href=""
          className="mr-auto flex w-auto cursor-pointer items-center rounded-xl border border-border-subtlest-tertiary p-4"
        >
          <Image
            src="https://avatars.githubusercontent.com/u/120650344?s=280&v=4"
            className="size-10 rounded-full"
          />
          <div className="mx-3 flex-1">
            <p className="text-[15px] font-bold">
              Comprehensive roadmap for {slug}
            </p>
            <p className="text-[13px] text-muted-foreground">By roadmap.sh</p>
          </div>
          <Button className="gap-x-0 inline-flex cursor-pointer flex-row items-center border-0 text-muted-foreground hover:text-foreground !text-[15px] shadow-none transition duration-200 ease-in-out justify-center font-bold !px-1.5 size-8 rounded-[10px] bg-transparent hover:!bg-foreground/15 !py-0">
            <ExternalLink strokeWidth={1.8} className="size-6 text-base" />
          </Button>
        </a>
      </div>
      <div className="mb-10 w-auto mx-4 sm:mx-0">
        <p className="mb-3 h-10 font-bold text-[17px]">
          🔔 Top sources covering it
        </p>
        <div className="scrollbar-none flex gap-2 flex-wrap">
          {sources.map((source, index) => (
            <Link
              key={index}
              href={source.url}
              className="flex w-24 flex-col rounded-[16px] border px-4 py-3 text-center"
            >
              <Image
                src={source.url}
                className="mx-auto size-10 rounded-full"
              />
              <p className="mt-1.5 truncate font-bold text-[15px]">
                {source.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
      <BoxScroller
        boxLabel={
          <div className="flex flex-row items-center">
            <ArrowBigUp className="size-7 mr-1.5" />
            <p className="text-[17px] font-bold">Most upvoted posts</p>
          </div>
        }
      />
      <BoxScroller
        boxLabel={
          <div className="flex flex-row items-center">
            <MessageSquareText className="size-7 mr-1.5" />
            <p className="text-[17px] font-bold">Best discussed posts</p>
          </div>
        }
      />
      <div className="mb-10 w-full">
        <p className="mb-3 h-10 font-bold text-[17px] mx-4 sm:mx-0">
          All posts about {slug}
        </p>
        <GridLayout
          className={cn("w-fit gap-8 mx-auto", isMobile ? "w-full gap-4" : "")}
          breakpoints={breakpoints}
        >
          {cardDataList.map((cardData, index) => (
            <FeedCard
              key={index}
              cardData={cardData}
              isPhone={isPhone}
              isMobile={isMobile}
            />
          ))}
        </GridLayout>
      </div>
    </PageContainer>
  );
};

export default TagDetail;
