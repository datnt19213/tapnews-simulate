import React from "react";

import { Shield, Sparkle } from "lucide-react";

import { FlexLayout, SelectionsBase } from "@/components/customs";
import { SquareSwitch } from "@/components/customs/SquareSwitch";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const AI_POWERS = [
  {
    title: "Simplify it",
    description:
      "Break the post down into a simplified explanation of the main ideas using everyday language.",
  },
  {
    title: "Remove fluff",
    description:
      "Get a condensed version of the post, focusing only on the most valuable parts.",
  },
  {
    title: "Challenge this",
    description:
      "Identify flaws, assumptions, or contrarian viewpoints in the post's content.",
  },
  {
    title: "Practical examples",
    description:
      "Show practical examples or case studies related to the topic of the post.",
  },
  {
    title: "Actionable steps",
    description:
      "Provide a structured output of steps to implement the content of the post.",
  },
  {
    title: "Skills needed",
    description:
      "Highlight the skills or prerequisites required to fully understand the post.",
  },
  {
    title: "Compare alternatives",
    description:
      "Analyze similar tools or methods, highlighting their pros and cons.",
  },
  {
    title: "Custom prompt",
    description:
      "Your prompt, your way. Write a custom instruction and run it on the post.",
  },
];

export const AiPower = () => {
  return (
    <FlexLayout direction="col" className="gap-4">
      <FlexLayout
        justify="between"
        className="min-h-[66px] w-full flex-wrap h-fit bg-chart-5/15 border border-border rounded-lg p-4 items-center"
      >
        <span className="text-foreground font-normal">
          Upgrade and use daily.dev's AI Superpowers!
        </span>
        <Button className="w-fit h-8 !p-0 flex items-center gap-2 !px-2.5 !pr-3 bg-black dark:bg-white hover:bg-black">
          <Sparkle className="min-w-5 h-5 text-chart-5" />
          <span className="text-white dark:text-black font-bold !text-base">
            Level Up with Plus
          </span>
        </Button>
      </FlexLayout>
      <Separator className="my-2" />
      <FlexLayout direction="col" className="gap-4">
        <div>
          <FlexLayout className="gap-2">
            <h3 className="!text-base font-bold">Auto-translate your feed</h3>
            <FlexLayout className="flex items-center gap-1 text-pink-700 text-xs">
              <Sparkle
                strokeWidth={1.7}
                className="min-w-4 h-4 text-pink-700"
              />
              Plus
            </FlexLayout>
          </FlexLayout>
          <span className="text-sm text-muted-foreground">
            Choose your preferred language, and we'll automatically translate
            post titles and TLDR summaries in your feed. The full posts will
            still be in English, but this helps you quickly understand what's
            worth reading.
          </span>
        </div>
        <SelectionsBase
          items={[{ label: "Original language", value: "original_language" }]}
          disabled
          triggerClassName="!h-8 shadow-none border border-border rounded-[8px] min-w-[240px]"
        />
      </FlexLayout>
      <Separator className="my-2" />
      <FlexLayout direction="col" className="gap-4">
        <div>
          <FlexLayout className="gap-2">
            <h3 className="!text-base font-bold">Auto-translate your feed</h3>
            <FlexLayout className="flex items-center gap-1 text-pink-700 text-xs">
              <Sparkle
                strokeWidth={1.7}
                className="min-w-4 h-4 text-pink-700"
              />
              Plus
            </FlexLayout>
          </FlexLayout>
          <span className="text-sm text-muted-foreground">
            Choose your preferred language, and we'll automatically translate
            post titles and TLDR summaries in your feed. The full posts will
            still be in English, but this helps you quickly understand what's
            worth reading.
          </span>
        </div>
        <div>
          <FlexLayout className="flex items-center gap-1 border mb-4 text-[15px] border-border text-muted-foreground rounded-[8px] pl-2 h-8 pr-3 w-fit">
            <Shield
              strokeWidth={1.7}
              className="min-w-4 h-4 text-dark dark:text-black"
            />
            4/5 uses left this month
          </FlexLayout>
          <FlexLayout className="text-black dark:text-white gap-2 text-sm mt-2">
            <SquareSwitch
              checked={false}
              onCheckedChange={(e) => console.log(e)}
            />
            Optimise title quality
          </FlexLayout>
        </div>
      </FlexLayout>
      <Separator className="my-2" />
      <FlexLayout direction="col" className="gap-4">
        <div>
          <FlexLayout className="gap-2">
            <h3 className="!text-base font-bold">Auto-translate your feed</h3>
            <FlexLayout className="flex items-center gap-1 text-pink-700 text-xs">
              <Sparkle
                strokeWidth={1.7}
                className="min-w-4 h-4 text-pink-700"
              />
              Plus
            </FlexLayout>
          </FlexLayout>
          <span className="text-sm text-muted-foreground">
            Choose your preferred language, and we'll automatically translate
            post titles and TLDR summaries in your feed. The full posts will
            still be in English, but this helps you quickly understand what's
            worth reading.
          </span>
        </div>
        <FlexLayout direction="col" className="w-full gap-2">
          {AI_POWERS.map((category, index) => (
            <Label
              key={index}
              htmlFor={category.title.trim().toLowerCase()}
              className="cursor-pointer group w-fit flex items-start text-sm font-medium text-black dark:text-white p1 pr-3"
            >
              <Checkbox
                id={category.title.trim().toLowerCase()}
                className="min-w-5 h-5 border-border accent-primary-foreground group-hover:!bg-primary"
              />
              <FlexLayout direction="col">
                <span className="font-bold mb-2 text-muted-foreground">
                  {category.title}
                </span>
                <span className="text-muted-foreground font-normal">
                  {category.description}
                </span>
              </FlexLayout>
            </Label>
          ))}
        </FlexLayout>
      </FlexLayout>
    </FlexLayout>
  );
};
