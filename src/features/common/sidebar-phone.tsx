"use client";

import * as React from "react";

import { Atom, Bell, Home, Plus, Search } from "lucide-react";
import Link from "next/link";

import { DailyButton } from "@/components/customs/DailyButton";
import { GridLayout } from "@/components/customs/GridLayout";
import { Sidebar } from "@/components/ui/sidebar";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { useSidebarStore } from "@/store/state";

type Props = React.ComponentProps<typeof Sidebar> & { pathName: string };

const pathNameToDisable = ["/squads/new"];

export default function TheSidebarPhone(props: Props) {
  const { isOpen, toggle } = useSidebarStore();
  const isPhone = useIsMobile(656);

  return (
    !pathNameToDisable.includes(props.pathName) && (
      <GridLayout className="!grid-cols-5 z-[51] gap-0 w-[calc(100%-24px)] h-[60px] !text-muted-foreground bottom-4 place-items-center fixed bg-white dark:bg-background border border-gray-300 dark:border-gray-700 shadow-down-dark dark:shadow-down mx-auto left-1/2 -translate-x-1/2 rounded-[12px]">
        <Link
          href={"/"}
          className="flex flex-col items-center justify-center w-full px-[8px] gap-1 group dark:hover:text-white"
        >
          <Home
            strokeWidth={1.3}
            className="w-7 h-7 text-gray-600 dark:group-hover:text-white transition-all"
          />
          <span className="text-xs font-light text-">Home</span>
        </Link>
        <Link
          href={"/"}
          className="flex flex-col items-center justify-center w-full px-[8px] gap-1 group dark:hover:text-white"
        >
          <Search
            strokeWidth={1.3}
            className="w-7 h-7 text-gray-600 dark:group-hover:text-white transition-all"
          />
          <span className="text-xs font-light text-">Search</span>
        </Link>
        <DailyButton
          variant="secondary"
          className={cn("border-none flex items-center !p-0 !size-10 ")}
        >
          <Plus className={"w-5 h-5 "} />
        </DailyButton>
        <Link
          href={"/notifications"}
          className="flex flex-col group items-center justify-center w-full px-[8px] gap-1 group dark:hover:text-white"
        >
          <Bell
            strokeWidth={1.3}
            className="w-7 h-7 text-gray-600 dark:group-hover:text-white transition-all rounded-[6px] p-[1px] group-hover:text-black "
          />
          <span className="text-xs font-light text-">Activity</span>
        </Link>
        <Link
          href={"/squads"}
          className="flex flex-col items-center justify-center w-full px-[8px] gap-1 group dark:hover:text-white"
        >
          <Atom
            strokeWidth={1.3}
            className="w-7 h-7 text-gray-600 dark:group-hover:text-white transition-all"
          />
          <span className="text-xs font-light text-">Squads</span>
        </Link>
      </GridLayout>
    )
  );
}
