"use client";
import React from "react";

import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

import ScrollTopButton from "@/components/customs/ScrollTop";
import NewFolderModal from "@/features/bookmarks/components/newfolder-modal";
import { CustomFeed } from "@/features/common/components/custom-feed";
import { SubmitLinkDialog } from "@/features/common/components/submit-link-dialog";
import Header from "@/features/common/header";
import HeaderMobile from "@/features/common/header-mobile";
import TheSidebar from "@/features/common/sidebar";
import TheSidebarMobile from "@/features/common/sidebar-mobile";
import TheSidebarPhone from "@/features/common/sidebar-phone";
import SideNavigationPhone from "@/features/common/sidenavigation-phone";
import FeedModal from "@/features/feeds";
import { DialogNewSquad } from "@/features/squad/components/dialog-new-squad";
import { useIsMobile } from "@/hooks/common/useMobile";
import { cn } from "@/lib/utils";
import { useFeedModalStore } from "@/store/state/feed-modal";
import { useWrapperRefStore } from "@/store/state/wrapper";

import { useSidebarStore } from "../store/state/sidebar";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export const Wrapper: React.FC<Props> = ({ children, className }) => {
  const isMobile = useIsMobile(1260);
  const isSwap = useIsMobile(1020);
  const isPhone = useIsMobile(656);
  const { setTheme, theme } = useTheme();
  const ref = React.useRef<HTMLDivElement | any>(null);
  const { setContainerRef } = useWrapperRefStore();
  const { isOpen } = useSidebarStore();
  const pathName = usePathname();
  const { cardData, status } = useFeedModalStore();

  React.useEffect(() => {
    if (ref.current) {
      setContainerRef(ref);
    }
  }, [ref.current]);
  return (
    <>
      {(pathName !== "/onboarding" && pathName !== "/plus") && (
        <div
          className={cn("w-full h-dvh flex relative items-start", className)}
        >
          {!isSwap && <Header />}
          {/* <Button
          className="fixed bottom-4 right-4 z-50"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          Toggle Theme
        </Button> */}
          <div className={cn("flex w-full h-full")}>
            {!isPhone && !pathName.startsWith("/settings") && (
              <div
                style={{
                  maxWidth: isSwap ? "64px" : "240px",
                  minWidth: "44px",
                  width: isOpen ? "100%" : "fit-content",
                }}
                className={cn(
                  " fixed left-0 top-0 h-full border-r bg-white dark:bg-background border-gray-300 dark:border-gray-700 overflow-y-scroll scrollbar-none pb-4",
                  isMobile ? "pt-0 flex justify-center" : "pt-16",
                  isSwap ? "z-[10]" : "z-[1]"
                )}
              >
                {isSwap && <TheSidebarMobile />}
                {!isSwap && <TheSidebar isCollapsed={isMobile} />}
              </div>
            )}
            {isPhone && <TheSidebarPhone pathName={pathName} />}
            {isSwap && <HeaderMobile />}
            <div
              style={{
                paddingLeft:
                  isOpen && !isSwap && !isPhone
                    ? "240px"
                    : isSwap && !isPhone
                      ? "64px"
                      : isPhone
                        ? "0px"
                        : "44px",
              }}
              className={cn(
                "transition-all w-full",
                pathName.startsWith("/settings") && "!p-0"
              )}
            >
              {children}
            </div>
          </div>
          <ScrollTopButton />
          <SideNavigationPhone isPhone={isPhone} />
          <NewFolderModal isPhone={isPhone} />
          <DialogNewSquad />
          <SubmitLinkDialog />
          <CustomFeed />
          {status && cardData && (
            <FeedModal cardData={cardData} detailType={cardData.detailType} />
          )}
        </div>
      )}
      {pathName === "/onboarding" && children}
      {pathName === "/plus" && children}
    </>
    // <div className={cn("w-full h-dvh", className)}>
    // 	{!isSwap && <Header />}
    // 	<Button className='fixed bottom-4 right-4 z-10' onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>Toggle Theme</Button>
    // 	<SmartLayout direction="horizontal" className={cn("w-full")}>
    // 		{!isPhone && (
    // 			<SmartLayout.Header
    // 				maxSize="240px"
    // 				minSize="44px"
    // 				className={cn(
    // 					"border-r bg-white dark:bg-background border-gray-300 dark:border-gray-700",
    // 					isMobile ? "pt-0 flex justify-center" : "pt-16",
    // 					isSwap ? "z-[10]" : "z-[0]"
    // 				)}
    // 			>
    // 				{isSwap && <TheSidebarMobile />}
    // 				{!isSwap && <TheSidebar isCollapsed={isMobile} />}
    // 			</SmartLayout.Header>
    // 		)}
    // 		<SmartLayout.Body ref={ref} scroll={{
    // 			y: true
    // 		}} className={cn("w-full")}>
    // 			{isPhone && <TheSidebarPhone />}
    // 			{isSwap && <HeaderMobile />}
    // 			{children}
    // 		</SmartLayout.Body>
    // 	</SmartLayout>
    // 	<SideNavigationPhone isPhone={isPhone} />
    // </div>
  );
};

// <div className={cn("w-full h-dvh flex items-start", className)}>
// 			{!isSwap && <Header />}
// 			<Button
// 				className="fixed bottom-4 right-4 z-10"
// 				onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
// 			>
// 				Toggle Theme
// 			</Button>
// 			<div className={cn("flex w-full h-full sticky")}>
// 				{!isPhone && (
// 					<div
// 						style={{
// 							maxWidth: "240px",
// 							minWidth: "44px",
// 							width: !isMobile ? "100%" : "fit-content",
// 						}}
// 						className={cn(
// 							" border-r bg-white dark:bg-background border-gray-300 dark:border-gray-700",
// 							isMobile ? "pt-0 flex justify-center" : "pt-16",
// 							isSwap ? "z-[10]" : "z-[0]"
// 						)}
// 					>
// 						{isSwap && <TheSidebarMobile />}
// 						{!isSwap && <TheSidebar isCollapsed={isMobile} />}
// 					</div>
// 				)}
// 				{isPhone && <TheSidebarPhone />}
// 				{isSwap && <HeaderMobile />}
// 				{children}
// 			</div>
// 			<SideNavigationPhone isPhone={isPhone} />
// 		</div>
