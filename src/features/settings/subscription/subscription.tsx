"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import { Check, Info, LucideSparkle } from "lucide-react";
import ContentSection from "../components/content-section";
import { DailyButton } from "@/components/customs";
import Link from "next/link";
const premiumFeatures = [
  "Run prompts on any post",
  "Advanced custom feeds",
  "AI-powered clean titles",
  "Bookmark folders",
  "Ad-free experience",
  "Auto-translate your feed",
  "Keyword filters",
  "Members-only Squad",
  "Support the team and make us smile",
];
const SubscriptionSetting = () => {
  const header = () => {
    return <>Payment & Subscription</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <div className="flex flex-col gap-6">
          <p className="h-5 text-chart-5 text-[15px] font-bold flex items-center">
            <LucideSparkle className="size-5 mr-1" />
            Plus
          </p>
          <ContentSection
            header="Fast-track your growth"
            description="Work smarter, learn faster, and stay ahead with AI tools, custom feeds, and pro features. Because copy-pasting code isn’t a long-term strategy."
          >
            <></>
          </ContentSection>

          <Link href={"/plus"}>
            <DailyButton
              variant="primary"
              className="!bg-[#15CE5C] !w-fit h-12 flex items-center justify-center hover:shadow-down-greeen !px-6"
            >
              <LucideSparkle
                strokeWidth={1.5}
                className="min-w-7 h-7 text-black"
              />
              <span className="text-black font-bold text-[15px] flex items-center ">
                Level Up
                <span className="hidden xl:inline-block">
                  &nbsp;with Plus
                </span>{" "}
              </span>
            </DailyButton>
          </Link>
          <ul className="flex flex-col gap-0.5 !py-0 text-[15px]">
            {premiumFeatures.map((feature, index) => (
              <li
                key={index}
                className="-mx-1 flex items-center justify-between rounded-[6px] hover:bg-muted p-1 transition"
              >
                <div className="flex items-center gap-2">
                  <Check className="text-foreground w-4 h-4" />
                  <span>{feature}</span>
                </div>
                <Info className="text-foreground w-[15px] h-[15px] hover:text-foreground cursor-pointer" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SettingSection>
  );
};

export default SubscriptionSetting;
