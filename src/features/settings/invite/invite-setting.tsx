"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import ContentSection from "../components/content-section";
import { Button } from "@/components/ui/button";
import { Gift, Mail, MoreHorizontal, UserRoundPlus, X } from "lucide-react";
import { DailyInputComplex } from "@/components/customs";
export const shareButtons = [
  {
    label: "X",
    svg: (
      <svg fill="white" viewBox="0 0 24 24" className="w-8 h-8">
        <path d="M20.61 3H17.4l-4.21 6.37L8.36 3H3.75l6.94 9.93L3 21h3.21l4.68-7.07 5.09 7.07h4.65l-7.24-10.3L20.61 3z" />
      </svg>
    ),
    bg: "bg-black",
  },
  {
    label: "WhatsApp",
    svg: (
      <svg fill="white" viewBox="0 0 32 32" className="w-8 h-8">
        <path d="M16 0C7.16 0 0 7.16 0 16c0 2.82.74 5.52 2.12 7.9L0 32l8.3-2.14A15.87 15.87 0 0016 32c8.84 0 16-7.16 16-16S24.84 0 16 0zM16 29.33c-2.2 0-4.33-.58-6.24-1.68l-.44-.25-4.93 1.26 1.31-4.79-.29-.47a13.27 13.27 0 01-2-6.97C3.4 8.36 8.95 2.8 16 2.8c7.05 0 12.6 5.56 12.6 12.4S23.05 27.6 16 27.6zM22.58 20.1c-.38-.2-2.2-1.08-2.54-1.2-.34-.13-.6-.2-.86.2-.26.38-1 1.2-1.22 1.45-.22.24-.45.27-.83.07-.38-.2-1.62-.6-3.08-1.9a11.48 11.48 0 01-2.15-2.67c-.22-.38-.02-.58.16-.77.17-.17.38-.44.57-.66.2-.22.26-.38.38-.63.12-.26.06-.48 0-.68-.07-.2-.86-2.07-1.2-2.84-.32-.77-.65-.65-.86-.66h-.74c-.25 0-.65.1-1 .47-.34.37-1.3 1.27-1.3 3.1 0 1.83 1.33 3.6 1.52 3.86.2.26 2.6 3.9 6.3 5.47.88.38 1.57.6 2.1.77.88.28 1.68.24 2.3.14.7-.1 2.2-.9 2.5-1.75.32-.84.32-1.56.22-1.75-.1-.2-.36-.3-.74-.5z" />
      </svg>
    ),
    bg: "bg-[#25D366]",
  },
  {
    label: "Facebook",
    svg: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
        <path d="M22 12a10 10 0 10-11.5 9.87v-6.99H8.07V12h2.43V9.67c0-2.4 1.43-3.73 3.62-3.73 1.05 0 2.15.18 2.15.18v2.36h-1.21c-1.2 0-1.58.75-1.58 1.52V12h2.68l-.43 2.88h-2.25v6.99A10 10 0 0022 12z" />
      </svg>
    ),
    bg: "bg-[#1877F2]",
  },
  {
    label: "Reddit",
    svg: (
      <svg viewBox="0 0 512 512" className="w-8 h-8 fill-white">
        <path d="M512 256c0 141.38-114.62 256-256 256S0 397.38 0 256 114.62 0 256 0s256 114.62 256 256zM391.56 215.69a22.3 22.3 0 0 0-37.95-18.08 152.47 152.47 0 0 0-80.12-23.35l16.88-79.49 55.11 11.7c0 12.18 9.87 22.05 22.05 22.05s22.05-9.87 22.05-22.05-9.87-22.05-22.05-22.05a22 22 0 0 0-18.42 9.46l-62.68-13.31a11.02 11.02 0 0 0-13.1 8.67l-18.9 89.14c-30.7 1.14-59.38 10.32-82.71 24.95a22.3 22.3 0 1 0-32.89 30.01c-4.46 8.86-7.01 18.67-7.01 29.14 0 51.46 58.94 93.17 131.54 93.17s131.54-41.71 131.54-93.17c0-10.14-2.09-19.76-5.9-28.35zM176.76 295.38c-12.18 0-22.05-9.87-22.05-22.05s9.87-22.05 22.05-22.05 22.05 9.87 22.05 22.05-9.87 22.05-22.05 22.05zm130.6 41.13a92.64 92.64 0 0 1-51.37 15.03 92.64 92.64 0 0 1-51.37-15.03 11.03 11.03 0 1 1 12.65-18.1c11.44 7.99 26.32 12.39 38.72 12.39s27.28-4.4 38.72-12.39a11.03 11.03 0 0 1 12.65 18.1zm3.88-41.13c-12.18 0-22.05-9.87-22.05-22.05s9.87-22.05 22.05-22.05 22.05 9.87 22.05 22.05-9.87 22.05-22.05 22.05z" />
      </svg>
    ),
    bg: "bg-[#FF4500]",
  },
  {
    label: "LinkedIn",
    svg: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1 4.98 2.12 4.98 3.5zM0 23.5h5V7H0v16.5zM8 7h4.8v2.2h.1c.7-1.3 2.4-2.2 4.5-2.2 4.8 0 5.7 3.1 5.7 7.1v8.4h-5V14.5c0-2.1-.1-4.8-2.9-4.8-2.9 0-3.3 2.3-3.3 4.7v9.1H8V7z" />
      </svg>
    ),
    bg: "bg-[#0077B5]",
  },
  {
    label: "Telegram",
    svg: (
      <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12c6.63 0 12-5.37 12-12S18.63 0 12 0zm4.72 8.28l-1.5 7.09c-.11.51-.41.64-.83.4l-2.3-1.7-1.1 1.06c-.12.12-.23.23-.46.23l.17-2.43 4.42-3.99c.19-.17-.04-.27-.3-.1l-5.47 3.43-2.36-.74c-.51-.16-.52-.51.11-.76l9.2-3.55c.42-.15.78.1.65.75z" />
      </svg>
    ),
    bg: "bg-[#26A5E4]",
  },
  {
    label: "Email",
    svg: <Mail className=" text-background w-8 h-8" />,
    bg: "bg-foreground",
  },
  {
    label: "Share via...",
    svg: <MoreHorizontal className="text-background w-8 h-8" />,
    bg: "bg-foreground",
  },
];

const InviteSetting = () => {


  return (
    <SettingSection header={ <>Invite friends</>}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <ContentSection
          header="Gift daily.dev Plus"
          description="Gifting daily.dev Plus to a friend is the ultimate way to say, 'I've got your back.' It unlocks an ad-free experience, advanced content filtering and customizations, plus AI superpowers to supercharge their daily.dev journey."
          className="mb-6"
        >
          <Button
            variant={"outline"}
            className="inline-flex cursor-pointer flex-row items-center shadow-none
            transition duration-200 ease-in-out justify-center font-bold h-10 !px-5 !border-chart-5 
            rounded-[12px] bg-background !text-chart-5 hover:!bg-chart-5/25
            hover:text-foreground hover:shadow-down-dark-strong text-[15px] gap-0 mt-4"
          >
            <Gift className="size-6 mr-1" />
            Buy as gift
          </Button>
        </ContentSection>
        <div className="flex flex-col items-stretch">
          <DailyInputComplex
            value="https://dly.to/AAAAAAAAAAF"
            id={"email"}
            onChange={() => {}}
            titleInput={"Work email"}
            forceAllowTriggerLabel={false}
            suffixComp={
              <Button className="h-8 !px-3 text-[15px] rounded-[10px] bg-foreground text-background hover:bg-foreground/90 hover:text-background hover:shadow-down-dark-strong font-bold">
                Copy link
              </Button>
            }
          />
        </div>
        <span className="my-4 p-0.5 font-bold text-[15px] text-muted-foreground">
          or invite via
        </span>
        <div className="flex gap-4 flex-wrap">
          {shareButtons.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-sm">
              <button
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center ${item.bg}`}
              >
                {item.svg}
              </button>
              <span className="text-[13px] mt-1">{item.label}</span>
            </div>
          ))}
        </div>
        <ContentSection
          className="mt-10"
          header="Buddies you brought onboard"
          description="Meet the developers who joined daily.dev through your invite. They might just be your ticket to future rewards 😉"
        >
          <div className="mt-16 flex flex-col items-center gap-2">
            <UserRoundPlus className="size-16" />
            <span className="text-[17px]">No referred members found</span>
          </div>
        </ContentSection>
      </div>
    </SettingSection>
  );
};

export default InviteSetting;
