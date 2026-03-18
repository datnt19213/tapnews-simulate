"use client";

import { useState } from "react";

import {
  LockKeyhole,
  MessageSquareWarning,
  Search,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { DailyInputComplex, FlexLayout } from "@/components/customs";
import { ButtonUnderLine } from "@/components/customs/ButtonCustom";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const tagList = [
  {
    label: "Sources",
    value: "sources",
  },
  {
    label: "Squads",
    value: "squads",
  },
  {
    label: "Users",
    value: "users",
  },
  {
    label: "Tags",
    value: "tags",
  },
];
export default function BlockContent() {
  const [activeTab, setActiveTab] = useState(tagList[0].value);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-full flex gap-6 flex-col">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder="Search tags"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-gray-50 border-border rounded-xl h-12 focus-visible:border-border"
        />
      </div>

      <p className="text-sm text-muted-foreground">
        Manage everything you’ve excluded from your feed. Search and block
        sources, squads, users, or tags to fine-tune your content.
      </p>

      <FlexLayout direction="col" className="gap-2">
        <div className="font-bold flex items-center w-fit gap-2 !text-base text-black dark:text-white">
          Blocked words{" "}
          <div className="flex items-center gap-2 !text-chart-5 px-1 rounded-[4px] bg-chart-5/15">
            <Sparkles className="w-4 h-4" />
            Plus
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Automatically filter out posts containing words you never want to see
          again. Life’s too short for unnecessary noise. To unlock this feature{" "}
          <Link href="#" className="text-pink-700">
            level Up with Plus
          </Link>
        </p>
        <DailyInputComplex
          suffixComp={<LockKeyhole className="w-4 h-4 text-gray-400" />}
          placeholder="Add words to block"
          className="!h-12"
          id={"word-blocked"}
          titleInput={"Add words to block"}
        />
        <FlexLayout className="gap-2 text-muted-foreground text-sm !px-2 mt-1">
          <MessageSquareWarning className="w-4 h-4 text-muted-foreground" />
          Add commas (,) to block multiple words. Press Enter to submit them.
        </FlexLayout>
      </FlexLayout>

      {/* Tabs */}
      <Tabs
        defaultValue={tagList[0].value}
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="flex justify-start w-full bg-transparent h-11 gap-2 mb-4 border-b border-border rounded-none">
          {tagList.map((tag) => (
            <TabsTrigger value={tag.value} key={tag.value} asChild>
              <ButtonUnderLine
                active={activeTab === tag.value}
                className={cn(
                  "!shadow-none max-w-fit !h-8 flex items-center justify-start !w-fit",
                  activeTab === tag.value &&
                    "!bg-gray-200 dark:bg-gray-800 hover:!bg-muted !text-base !font-bold !text-muted-foreground"
                )}
              >
                {tag.label}
              </ButtonUnderLine>
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="sources">
          <div className="flex flex-wrap gap-3">Can't find any sources</div>
        </TabsContent>
        <TabsContent value="squads">
          <div className="flex flex-wrap gap-3">Can't find any squads</div>
        </TabsContent>
        <TabsContent value="users">
          <div className="flex flex-wrap gap-3">Can't find any users</div>
        </TabsContent>
        <TabsContent value="tags">
          <div className="flex flex-wrap gap-3">Can't find any tags</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
