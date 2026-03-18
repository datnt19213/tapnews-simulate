"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Check, Lock, Slack } from "lucide-react";
import { DailyInputComplex } from "@/components/customs";
import ContentSection from "../../components/content-section";

const GeneralSetting = () => {
  const header = () => {
    return <>General</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <ContentSection
          header="Feed name"
          description="Choose a name that reflects the focus of your feed."
        >
          <DailyInputComplex
            value={"My feed"}
            placeholder="My new feed"
            id={"enter_feed_name"}
            forceAllowTriggerLabel={false}
            disabled
            titleInput={"Enter feed name"}
            classNameContainer="sm:max-w-70 mt-4"
            suffixComp={<Lock className="size-5" />}
          />
        </ContentSection>
        <ContentSection
          header="Set as your default feed"
          description="Make this feed the first one you see every time you open daily.dev."
        >
          <div className="w-44 mt-4">
            <Button disabled className="bg-background text-foreground">
              <Check className="!w-6 !h-6 text-base mr-1 -ml-2" />
              <span className="text-[15px] font-bold">Default feed set</span>
            </Button>
          </div>
        </ContentSection>
      </div>
    </SettingSection>
  );
};

export default GeneralSetting;
