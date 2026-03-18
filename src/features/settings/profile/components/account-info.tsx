import { DailyInputComplex, FlexLayout } from "@/components/customs";
import { AtSign, CheckIcon, ChevronDown, SquareChevronRight, UserRound } from "lucide-react";
import React from "react";
import ContentSection from "../../components/content-section";
import PopoverAdvance from "@/components/customs/PopoverAdvance";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
const listTech = [
  { value: "lt1", name: "Aspiring engineer (<1 year)" },
  { value: "1", name: "Entry-level (1 year)" },
  { value: "2-3", name: "Mid-level (2-3 years)" },
  { value: "4-5", name: "Experienced (4-5 years)" },
  { value: "6-10", name: "Highly experienced (6-10 years)" },
  { value: "10+", name: "I've suffered enough (10+ years)" },
  { value: "not", name: "I'm not an engineer" },
];
const AccountInfo = () => {
  const [langSelected, setLangSelected] = React.useState<string>(
    listTech[0].value
  );
  const [showDrawer, setShowDrawer] = React.useState<boolean>(false);
  return (
    <ContentSection header="Account Information" className="mt-10">
      <FlexLayout direction="col" className="w-full gap-6 mt-6 max-w-sm">
        <DailyInputComplex
          placeholder="Name"
          id={"name"}
          titleInput={"Name"}
          prefixComp={
            <UserRound className="size-5 text-black dark:text-white" />
          }
        />
        <DailyInputComplex
          placeholder="Username"
          id={"username"}
          titleInput={"Username"}
          prefixComp={<AtSign className="size-5 text-black dark:text-white" />}
        />
        <div className="hidden sm:block">
          <PopoverAdvance
            contentClassName="!w-full rounded-[12px] !p-0 max-w-sm min-w-sm -ml-7 top-0"
            buttonCustom={
              <DailyInputComplex
                value={
                  listTech.filter((item) => item.value === langSelected)[0].name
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
            <div className="flex flex-col w-full overflow-y-scroll !p-1">
              {listTech.map((item, index) => (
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
                  {item.name}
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
            {listTech.filter((item) => item.value === langSelected)[0].name}
            <ChevronDown className="size-5" />
          </Button>
          <Drawer open={showDrawer} onOpenChange={setShowDrawer}>
            <DrawerContent className="!w-full h-[464px]">
              <DrawerHeader>
                <DrawerTitle className="text-base font-medium text-gray-500 dark:text-gray-400 "><></>
                </DrawerTitle>
              </DrawerHeader>
              <div className="flex flex-col w-full h-[400px] gap-2 px-4 py-4 overflow-y-scroll ">
                {listTech.map((item, index) => (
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
                    {item.name}
                    {langSelected === item.value && (
                      <CheckIcon className="size-5 text-black dark:text-white" />
                    )}
                  </div>
                ))}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </FlexLayout>
    </ContentSection>
  );
};

export default AccountInfo;
