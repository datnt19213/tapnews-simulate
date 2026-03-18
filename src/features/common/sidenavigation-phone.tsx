"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useSideNavStore } from "@/store/state/sidenav";
import React from "react";
import {
  LucideUser,
  LucideMail,
  LucideBell,
  LucideUsers,
  LucideWalletMinimal,
  Plus,
  ChevronLeft,
  LayoutPanelLeft,
  IdCard,
  Pencil,
  Hash,
  UserRoundPlus,
  Blocks,
  Sparkles,
  CircleSlash2,
  Flame,
  IdCardLanyard,
  ChevronsLeftRightEllipsis,
  ShieldUser,
  Zap,
  Megaphone,
  Smartphone,
  FileText,
  MessageSquareWarning,
  LogOut,
  Building2,
} from "lucide-react";
import { DailyButton } from "@/components/customs/DailyButton";
import { FlexLayout } from "@/components/customs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Props {
  isPhone?: boolean;
}

function SideNavigationPhone({ isPhone }: Props) {
  const { close, open, status } = useSideNavStore();

  const menuItems = [
    {
      items: [
        {
          icon: LucideUser,
          label: "Profile details",
          href: "/settings/profile",
        },
        { icon: LucideMail, label: "Account", href: "/settings/security" },
        {
          icon: LayoutPanelLeft,
          label: "Appearance",
          href: "/settings/appearance",
        },
        {
          icon: LucideBell,
          label: "Notifications",
          href: "/settings/notifications",
        },
        {
          icon: LucideUsers,
          label: "Invite Friends",
          href: "/settings/invite",
        },
      ],
    },
    {
      section: "Billing and Monetization",
      items: [
        {
          icon: IdCard,
          label: "Subscriptions",
          href: "/settings/subscription",
        },
        {
          icon: Building2,
          label: "Organizations",
          href: "/settings/organization",
        },
        {
          icon: LucideWalletMinimal,
          label: "Core Wallet",
          href: "/core",
          showExternal: true, // 👈 đánh dấu để hiển thị ExternalLink
        },
      ],
    },
    {
      section: "Feed Settings",
      items: [
        { icon: Pencil, label: "General", href: "/settings/feed/general" },
        { icon: Hash, label: "Tags", href: "/settings/feed/tags" },
        {
          icon: UserRoundPlus,
          label: "Content sources",
          href: "/settings/feed/sources",
        },
        {
          icon: Blocks,
          label: "Content preferences",
          href: "/settings/feed/preferences",
        },
        { icon: Sparkles, label: "AI superpowers", href: "/settings/feed/ai" },
        {
          icon: CircleSlash2,
          label: "Blocked content",
          href: "/settings/feed/blocked",
        },
      ],
    },
    {
      section: "Customization",
      items: [
        {
          icon: Flame,
          label: "Streaks",
          href: "/settings/customization/streaks",
        },
        {
          icon: IdCardLanyard,
          label: "DevCard",
          href: "/settings/customization/devcard",
        },
        {
          icon: ChevronsLeftRightEllipsis,
          label: "Integrations",
          href: "/settings/customization/integrations",
        },
      ],
    },
    {
      section: "Help Center",
      items: [
        { icon: ShieldUser, label: "Privacy", href: "/settings/privacy" },
        {
          icon: Zap,
          label: "Reputation",
          href: "/settings/reputation",
          showExternal: true,
        },
        {
          icon: Megaphone,
          label: "Advertise",
          href: "/settings/advertise",
          showExternal: true,
        },
        {
          icon: Smartphone,
          label: "Apps",
          href: "/settings/apps",
          showExternal: true,
        },
        {
          icon: FileText,
          label: "Docs",
          href: "/settings/docs",
          showExternal: true,
        },
        {
          icon: MessageSquareWarning,
          label: "Support",
          href: "/settings/support",
          showExternal: true,
        },
      ],
    },
  ];

  const router = useRouter();
  function handleNavigate(href: string) {
    close();
    router.push(href);
  }

  return (
    <>
      {isPhone && (
        <Sheet open={status} onOpenChange={() => close()}>
          <SheetContent
            side="left"
            className="w-full bg-background text-white overflow-y-auto gap-y-0 [data-slot=sheet-close]:!hidden px-1"
          >
            <SheetClose className="!hidden" />

            <SheetHeader className="p-3 border-b flex flex-row items-center justify-between">
              <div
                className="flex items-center gap-x-2 text-muted-foreground "
                onClick={() => close()}
              >
                <ChevronLeft strokeWidth={0.8} />
                <SheetTitle className="text-base font-bold">
                  Settings
                </SheetTitle>
              </div>
              <FlexLayout
                direction="row"
                align="center"
                className="gap-0 h-10 bg-gray-100 dark:bg-muted rounded-[12px] min-w-fit px-1 z-10"
              >
                <DailyButton
                  variant="ghost"
                  className="!h-8 !w-fit !rounded-[8px] flex items-center justify-center !px-2 hover:!bg-gray-200 dark:hover:!bg-border"
                >
                  <LucideWalletMinimal className="!size-5 !text-chart-4" />
                  <span className="text-chart-4 font-bold pt-1.5 text-[15px]">
                    5
                  </span>
                </DailyButton>
                <Button
                  variant="ghost"
                  size="icon"
                  className="!px-0-0 !py-0 hover:!bg-foreground/5 hover:text-foreground text-muted-foreground !rounded-l-none rounded-md size-7"
                >
                  <Plus className="border-l rounded-none size-5" />
                </Button>
              </FlexLayout>
            </SheetHeader>
            <nav className="p-2">
              {menuItems.map((section, sectionIndex) => (
                <div key={sectionIndex} className="pb-2">
                  {sectionIndex > 0 && <div className="border-t my-2"></div>}
                  <div className="text-xs text-gray-500 font-bold px-2 py-1">
                    {section.section}
                  </div>
                  {section.items.map((item, itemIndex) => (
                    <div
                      onClick={() => handleNavigate(item.href)}
                      key={itemIndex}
                      className="flex items-center p-2 text-sm hover:bg-foreground/5 rounded cursor-pointer !text-foreground"
                    >
                      <item.icon className="w-5 h-5 mr-2 " />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              ))}
              <div className="border-t py-1 w-full">
                <Link
                  href="/onboarding"
                  className="flex items-center text-sm p-2 hover:bg-foreground/5 rounded !text-foreground"
                >
                  <LogOut className="min-w-5 h-5" /> <span>Log out</span>
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
}

export default SideNavigationPhone;
