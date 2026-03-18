"use client";

import { useState } from "react";

import { Plus, Search } from "lucide-react";

import { ButtonUnderLine } from "@/components/customs/ButtonCustom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const tags = [
  "crypto",
  "open-source",
  "react",
  "rust",
  "tech-news",
  "security",
  "webdev",
  "machine-learning",
  ".net",
  "cloud",
  "data-science",
  "devops",
  "tools",
  "architecture",
  "gaming",
  "database",
  "golang",
  "python",
  "java",
  "mobile",
  "javascript",
  "testing",
  "elixir",
  "ai",
  "ruby",
];

export default function TagSearch() {
  const [activeTab, setActiveTab] = useState("suggested");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTags = tags.filter((tag) =>
    tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder="Search tags"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-muted border-none rounded-xl h-12 focus-visible:border-border"
        />
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="suggested"
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className="flex justify-start w-full bg-transparent h-11 gap-2 mb-4 border-b border-border rounded-none">
          <TabsTrigger value="suggested" asChild>
            <ButtonUnderLine
              active={activeTab === "suggested"}
              className={cn(
                "!shadow-none max-w-fit !h-8 flex items-center justify-start !w-fit",
                activeTab === "suggested" &&
                  "!bg-gray-200 dark:bg-gray-800 hover:!bg-muted !text-base !font-bold !text-foreground"
              )}
            >
              Suggested
            </ButtonUnderLine>
          </TabsTrigger>
          <TabsTrigger value="my-tags" asChild>
            <ButtonUnderLine
              active={activeTab === "my-tags"}
              className={cn(
                "!shadow-none max-w-fit !h-8 flex items-center justify-start !w-fit",
                activeTab === "my-tags" &&
                  "!bg-gray-200 dark:bg-gray-800 hover:!bg-muted !text-base !font-bold !text-foreground"
              )}
            >
              My Tags
            </ButtonUnderLine>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="suggested">
          <div className="flex flex-wrap gap-3">
            {filteredTags.map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                className="!bg-gray-100 animate-fade-up dark:bg-gray-800 hover:!bg-gray-100 dark:hover:bg-gray-800 border-none !text-base !font-bold !text-foreground h-8"
              >
                {tag}
                <Plus className="ml-2 w-4 h-4" />
              </Button>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="my-tags">
          <div className="flex flex-wrap gap-3">
            {filteredTags.map((tag) => (
              <Button
                key={tag}
                variant="outline"
                size="sm"
                className="!bg-gray-100 animate-fade-up dark:bg-gray-800 hover:!bg-gray-100 dark:hover:bg-gray-800 border-none !text-base !font-bold !text-muted-foreground h-8"
              >
                {tag}
                <Plus className="ml-2 w-4 h-4" />
              </Button>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
