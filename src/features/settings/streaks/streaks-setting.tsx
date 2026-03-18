"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Building2,
  CheckIcon,
  ChevronDown,
  SquareChevronRight,
} from "lucide-react";
import { DailyInputComplex, FlexLayout } from "@/components/customs";
import ContentSection from "../components/content-section";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import PopoverAdvance from "@/components/customs/PopoverAdvance";
import { useTimezones, Timezone } from "@/hooks/common/useTimezones";
import { cn } from "@/lib/utils";
import Switch from "../components/switch";
import RadioItem from "../components/radio";
import { RadioGroup } from "@/components/ui/radio-group";

const StreaksSetting = () => {
  const header = () => {
    return <>Streaks</>;
  };
  const { data: timezones = [] } = useTimezones();

  const [timeSelected, setTimeSelected] = React.useState<Timezone | null>(null);
  const [showDrawer, setShowDrawer] = React.useState<boolean>(false);

  const [weekDay, setWeekDay] = React.useState<string>("fts");

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-6">
        <ContentSection
          className="flex flex-col gap-1"
          header="Push notifications"
        >
          <FlexLayout direction="row" className="items-center justify-between">
            <p className="text-[15px] text-muted-foreground">
              Toggle to display or hide your daily reading streaks. Turning
              streaks off will not affect your activity or progress.
            </p>
            <div className="w-20">
              <Switch status={false} />
            </div>
          </FlexLayout>
        </ContentSection>
        <ContentSection
          header="Time preference"
          description="Select your time zone and the beginning of the weekend in your area, so that we can be accurate in sending the notifications. This will also effect the  Reading streak freeze days."
        >
          <div className="hidden sm:block max-w-[280px] mt-5">
            <PopoverAdvance
              contentClassName="!w-full rounded-[12px] !p-0 -ml-5 top-0 max-w-[280px] min-w-[280px]"
              buttonCustom={
                <DailyInputComplex
                  value={
                    (timeSelected &&
                      `${timeSelected?.utc_time} ${timeSelected?.value}`) ||
                    "Select timezone"
                  }
                  id={"experience"}
                  titleInput={"Username"}
                  className="text-left w-full"
                  forceAllowTriggerLabel={false}
                  prefixComp={
                    <SquareChevronRight className="size-5 text-black dark:text-white" />
                  }
                />
              }
              buttonClassName=" bg-muted dark:bg-white/5 text-black dark:text-white justify-between border max-w-sm h-10 rounded-[12px] border-transparent focus-within:border-black focus-within:bg-white dark:focus-within:bg-black dark:focus-within:text-white !text-base !font-medium hover:bg-muted dark:hover:bg-white/5 w-full"
            >
              <div className="flex flex-col w-full overflow-y-scroll h-[300px] !p-1">
                {timezones.map((item) => (
                  <div
                    key={item.key}
                    onClick={() => setTimeSelected(item)}
                    className={cn(
                      "w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
                      item.value === timeSelected?.value
                        ? "bg-gray-100 dark:bg-gray-700"
                        : ""
                    )}
                  >
                    {item.utc_time} {item.value}
                    {timeSelected?.value === item.value && (
                      <CheckIcon className="size-5 text-black dark:text-white" />
                    )}
                  </div>
                ))}
              </div>
            </PopoverAdvance>
          </div>
          <div className="sm:hidden">
            <Button
              className="bg-muted dark:bg-white/5 text-black dark:text-white justify-between border h-10 rounded-[12px] border-transparent focus-within:border-black focus-within:bg-white dark:focus-within:bg-black dark:focus-within:text-white !text-base !font-medium hover:bg-muted dark:hover:bg-white/5 w-full"
              onClick={() => setShowDrawer(true)}
            >
              {(timeSelected &&
                `${timeSelected?.utc_time} ${timeSelected?.value}`) ||
                "Select timezone"}{" "}
              <ChevronDown className="size-5" />
            </Button>
            <Drawer open={showDrawer} onOpenChange={setShowDrawer}>
              <DrawerContent className="!w-full h-[464px]">
                <DrawerHeader>
                  <DrawerTitle className="text-base font-medium text-gray-500 dark:text-gray-400 ">
                    <></>
                  </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col w-full h-[400px] gap-2 px-4 py-4 overflow-y-scroll ">
                  {timezones.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setTimeSelected(item);
                        setShowDrawer(false);
                      }}
                      className={cn(
                        "w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
                        item.value === timeSelected?.value
                          ? "bg-gray-100 dark:bg-gray-700"
                          : ""
                      )}
                    >
                      {item.utc_time} {item.value}
                      {timeSelected?.value === item.value && (
                        <CheckIcon className="size-5 text-black dark:text-white" />
                      )}
                    </div>
                  ))}
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </ContentSection>
        <ContentSection
          className="flex flex-col"
          header="Weekend days"
          description="This will affect the personalized digest, reading reminders and reading streak freeze days."
        >
          <div className="flex flex-col gap-2 mt-3">
            <div className="flex flex-col items-start">
              <RadioGroup
                defaultValue="fts"
                value={weekDay}
                onValueChange={setWeekDay}
                className="w-full gap-1"
              >
                <div className="flex justify-start w-full items-center">
                  <RadioItem
                    value="fts"
                    currentValue={weekDay}
                    labelClassName="!w-fit"
                    className="!ml-0"
                  />
                  <span className="w-full ml-1 text-[13px] font-bold">
                    Friday to Saturday
                  </span>
                </div>
                <div className="flex justify-start w-full items-center">
                  <RadioItem
                    value="sts"
                    currentValue={weekDay}
                    labelClassName="!w-fit"
                    className="!ml-0"
                  />
                  <span className="w-full ml-1 text-[13px] font-bold">
                    Saturday to Sunday
                  </span>
                </div>
              </RadioGroup>
            </div>
          </div>
        </ContentSection>
      </div>
    </SettingSection>
  );
};

export default StreaksSetting;
