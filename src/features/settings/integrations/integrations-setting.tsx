"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Slack } from "lucide-react";
import { DailyInputComplex } from "@/components/customs";

const IntegrationsSetting = () => {
  const header = () => {
    return <>Integrations</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-6">
        <div className="flex items-center gap-2 px-1">
          <Slack className="size-8" />
          <div className="flex flex-1 flex-col">
            <p className="text-[17px] font-bold h-[22px]">Slack</p>
            <p className="text-[15px] h-5">
              Get real-time updates directly in your chosen Slack channel
            </p>
          </div>
          <Button
            variant={"outline"}
            className="inline-flex cursor-pointer flex-row items-center shadow-none
                      transition duration-200 ease-in-out justify-center font-bold h-8 !px-3 !border-foreground 
                      rounded-[12px] bg-background text-foreground hover:!bg-foreground/15
                      hover:text-foreground hover:shadow-down-dark-strong text-[15px] gap-0"
          >
            
            Connect
          </Button>
        </div>
      </div>
    </SettingSection>
  );
};

export default IntegrationsSetting;
