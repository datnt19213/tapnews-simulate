"use client";
import React from "react";
import ContentSection from "../../components/content-section";
import { DailyInputComplex, FlexLayout } from "@/components/customs";
import { Timezone, useTimezones } from "@/hooks/common/useTimezones";

import Switch from "../../components/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import RadioItem from "../../components/radio";
import { RadioGroup } from "@/components/ui/radio-group";
import { CheckIcon, ChevronDown, SquareChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PopoverAdvance from "@/components/customs/PopoverAdvance";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
export const listTime = [
  { value: "00:00", label: "00:00" },
  { value: "01:00", label: "01:00" },
  { value: "02:00", label: "02:00" },
  { value: "03:00", label: "03:00" },
  { value: "04:00", label: "04:00" },
  { value: "05:00", label: "05:00" },
  { value: "06:00", label: "06:00" },
  { value: "07:00", label: "07:00" },
  { value: "08:00", label: "08:00" },
  { value: "09:00", label: "09:00" },
  { value: "10:00", label: "10:00" },
  { value: "11:00", label: "11:00" },
  { value: "12:00", label: "12:00" },
  { value: "13:00", label: "13:00" },
  { value: "14:00", label: "14:00" },
  { value: "15:00", label: "15:00" },
  { value: "16:00", label: "16:00" },
  { value: "17:00", label: "17:00" },
  { value: "18:00", label: "18:00" },
  { value: "19:00", label: "19:00" },
  { value: "20:00", label: "20:00" },
  { value: "21:00", label: "21:00" },
  { value: "22:00", label: "22:00" },
  { value: "23:00", label: "23:00" },
];

const EmailSection = () => {
  const [digest, setDigest] = React.useState<string>("daily");
  const [langSelected, setLangSelected] = React.useState<string>("08:00");
  const [showDrawer, setShowDrawer] = React.useState<boolean>(false);
  return (
    <FlexLayout direction="col">
      <FlexLayout direction="row" className="items-center justify-between">
        <ContentSection
          className="flex flex-col gap-4"
          header="Email notifications"
          description="Tailor your email notifications by selecting the types of emails that are important to you."
        >
          <></>
        </ContentSection>
        <div className="w-20">
          <Switch status={true} />
        </div>
      </FlexLayout>
      <div className="mt-6 grid grid-cols-1 gap-2">
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            disabled
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              System alerts (security, privacy, etc.)
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Activity (mentions, replies, upvotes, etc.)
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Community updates
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Updates from followed users
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Transactions (Cores earnings & rewards)
            </Label>
          </div>
        </div>
        <ContentSection header="Personalized digest" className="my-2 gap-1">
          <p className="text-[13px]">
            Stay informed with daily or weekly emails tailored to your
            interests.
          </p>
        </ContentSection>
        <div className="flex flex-col items-start">
          <RadioGroup
            defaultValue="daily"
            value={digest}
            onValueChange={setDigest}
            className="w-full gap-1"
          >
            <div className="flex justify-start w-full items-center">
              <RadioItem
                value="daily"
                currentValue={digest}
                labelClassName="!w-fit"
                className="!ml-0"
              />
              <span className="w-full ml-1 text-[13px] font-bold">
                Daily (Mon-Fri)
              </span>
            </div>
            <div className="flex justify-start w-full items-center">
              <RadioItem
                value="weekly"
                currentValue={digest}
                labelClassName="!w-fit"
                className="!ml-0"
              />
              <span className="w-full ml-1 text-[13px] font-bold">Weeky</span>
            </div>
            <div className="flex justify-start w-full items-center">
              <RadioItem
                value="off"
                currentValue={digest}
                labelClassName="!w-fit"
                className="!ml-0"
              />
              <span className="w-full ml-1 text-[13px] font-bold">Off</span>
            </div>
          </RadioGroup>
        </div>
        <ContentSection
          header="What's the ideal time to email you?"
          className="my-2 gap-1"
        >
          <div className="hidden sm:block !max-w-[160px] !min-w-[160px]">
            <PopoverAdvance
              contentClassName="!w-full rounded-[12px] !p-0 !max-w-[160px] !min-w-[160px] -ml-7 top-0 "
              buttonCustom={
                <DailyInputComplex
                  value={
                    listTime.filter((item) => item.value === langSelected)[0]
                      .label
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
                {listTime.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setLangSelected(item.value)}
                    className={cn(
                      "w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
                      item.value === langSelected
                        ? "bg-gray-100 dark:bg-gray-700"
                        : ""
                    )}
                  >
                    {item.label}
                    {langSelected === item.value && (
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
              {listTime.filter((item) => item.value === langSelected)[0].label}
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
                  {listTime.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setLangSelected(item.value);
                        setShowDrawer(false);
                      }}
                      className={cn(
                        "w-full min-h-10 text-sm flex items-center justify-between px-2 rounded-[8px] bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer",
                        item.value === langSelected
                          ? "bg-gray-100 dark:bg-gray-700"
                          : ""
                      )}
                    >
                      {item.label}
                      {langSelected === item.value && (
                        <CheckIcon className="size-5 text-black dark:text-white" />
                      )}
                    </div>
                  ))}
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </ContentSection>
      </div>
    </FlexLayout>
  );
};

export default EmailSection;
