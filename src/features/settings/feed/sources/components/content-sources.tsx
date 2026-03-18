"use client";

import { useState } from "react";

import { Search } from "lucide-react";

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
];
export default function ContentSource() {
  const [activeTab, setActiveTab] = useState(tagList[0].value);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-full">
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder="Search sources, squads, or users"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-muted border-none rounded-xl h-12 focus-visible:border-border"
        />
      </div>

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
        <TabsContent value="squads">
          <div className="flex flex-wrap gap-3">Can't find any sources</div>
        </TabsContent>
        <TabsContent value="users">
          <div className="flex flex-wrap gap-3">Can't find any users</div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
