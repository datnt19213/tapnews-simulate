"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2 } from "lucide-react";
import { DailyInputComplex } from "@/components/customs";

const OrganizationSetting = () => {
  const header = () => {
    return <>Organizations</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-6">
        <div className="flex flex-col gap-2 text-[15px]">
          <p>
            Organizations let your team unlock the full power of daily.dev Plus
            together including premium features, shared learning, and
            streamlined user management, all in one place. Create an
            organization using your company, team, or community name.
          </p>
          <Link href="/organizations" className="text-blue-600">
            Learn more about organizations at daily.dev →
          </Link>
        </div>
        <Button className="h-8 !px-3 text-[15px] rounded-[10px] bg-foreground text-background hover:bg-foreground/90 hover:text-background hover:shadow-down-dark-strong font-bold !w-fit">
          New organization
        </Button>
        <div className="border-t"></div>
        <div className="flex flex-col">
          <p className="font-bold text-[20px]">Your organizations</p>
          <div className="flex flex-col gap-1 pt-6">
            <Building2 className="size-16 text-muted-foreground mx-auto" />
            <p className="text-[24px] text-center font-bold">
              No organization yet?
            </p>
            <p className="text-[15px] text-center">
              Ask your manager to create an organization and invite the team.
              Use the link below to make it easy. If you're lucky, they'll cover
              the cost too and you'll look like a hero for bringing it up.
            </p>
            <div className="flex flex-col items-stretch mt-6">
              <DailyInputComplex
                value="https://dly.to/AAAAAAAAAAF"
                id={"email"}
                titleInput={"Work email"}
                onChange={() => {}}
                forceAllowTriggerLabel={false}
                suffixComp={
                  <Button className="h-8 !px-3 text-[15px] rounded-[10px] bg-foreground text-background hover:bg-foreground/90 hover:text-background hover:shadow-down-dark-strong font-bold">
                    Copy link
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </SettingSection>
  );
};

export default OrganizationSetting;
