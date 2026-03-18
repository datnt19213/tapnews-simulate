"use client";
import React, { FC } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSideNavStore } from "@/store/state/sidenav";

interface Props {
  header: React.ReactNode;
  children: React.ReactNode;
}
export const SettingSection: FC<Props> = ({ header, children }) => {
  const { close, open, status } = useSideNavStore();

  return (
    <div className="relative flex flex-col sm:border flex-1 rounded-[16px] !h-fit">
      <div className="sticky flex h-14 w-full flex-row items-center border-b px-4 font-bold sm:px-6 text-[20px]">
        <Button
          onClick={() => open()}
          variant="ghost"
          className="flex sm:hidden hover:!text-foreground cursor-pointer flex-row items-center shadow-none
                   transition duration-200 ease-in-out justify-center font-bold iconOnly size-6
                    !p-0 rounded-[8px] hover:!bg-foreground/15 mr-2"
        >
          <ChevronLeft className="size-5 mx-auto text-center" />
        </Button>
        {header}
      </div>
      <div className="">{children}</div>
    </div>
  );
};
