import React from "react";

import {
  Blocks,
  Building2,
  ChevronsLeftRightEllipsis,
  CircleSlash2,
  ExternalLink,
  FileText,
  Flame,
  Hash,
  IdCard,
  IdCardLanyard,
  LayoutPanelLeft,
  LogOut,
  LucideBell,
  LucideMail,
  LucideUser,
  LucideUsers,
  LucideWalletMinimal,
  Megaphone,
  MessageSquareWarning,
  Pencil,
  ShieldUser,
  Smartphone,
  Sparkles,
  UserRoundPlus,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Image from "@/components/customs/Image";
type MenuItem = {
  icon: React.ElementType;
  label: string;
  href: string;
  showExternal?: boolean;
};

type MenuSection = {
  section?: string;
  items: MenuItem[];
};
const SettingsList = () => {
  const menuItems: MenuSection[] = [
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
        { icon: Flame, label: "Streaks", href: "/settings/customization/streaks" },
        { icon: IdCardLanyard, label: "DevCard", href: "/settings/customization/devcard" },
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

  const pathname = usePathname();

  return (
    <div className="ml-auto hidden sm:flex min-h-full flex-col gap-2 self-start rounded-[16px] border p-2 sm:w-64">
      <Link href="/user132456798" className="w-full">
        <div className="relative flex items-center gap-2 rounded-[10px] px-1 hover:bg-muted ">
          <Image
            className="object-cover w-8 h-8 rounded-[10px]"
            alt="profile"
            src="https://lh3.googleusercontent.com/a/ACg8ocI6bUOY8KDJwgZGGHOlkDl2Q0VP5VJkmH2SeYyKVbZ2=s64-c"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1 ">
            <div className="flex items-center gap-1">
              <p className="min-w-0 font-bold max-w-full shrink truncate text-[14px] h-[18px]">
                Minh Thuan Nguyen
              </p>
            </div>
            <p className="max-w-full shrink truncate text-[13px] h-[18px] text-muted-foreground">
              @minhthuannguyen
            </p>
          </div>
          <ExternalLink
            strokeWidth={1.5}
            className="size-4 text-muted-foreground"
          />
        </div>
      </Link>
      <nav className="w-full">
        {menuItems.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            {sectionIndex > 0 ? (
              <div className="border-t my-2"></div>
            ) : (
              <div className="border-t"></div>
            )}
            <div className="text-[13px] !text-muted-foreground font-bold p-1">
              {section.section}
            </div>
            {section.items.map((item, itemIndex) => {
              const isActive = pathname === item.href;
              const showExternal =
                item.showExternal ||
                (section.section === "Help Center" && item.label !== "Privacy");

              return (
                <Link
                  key={itemIndex}
                  href={item.href}
                  className={`flex items-center justify-between px-1 text-[14px] h-10 sm:h-8 rounded-[10px] cursor-pointer !text-muted-foreground hover:bg-foreground/5 ${
                    isActive ? "bg-foreground/10 font-semibold" : ""
                  }`}
                >
                  <div className="flex gap-2 items-center">
                    <item.icon className="w-5 h-5" />
                    <span className="font-normal">{item.label}</span>
                  </div>
                  {showExternal && (
                    <ExternalLink
                      strokeWidth={1.5}
                      className="size-4 text-muted-foreground"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        ))}
        <div className="border-t w-full pt-2 mt-2 ">
          <Link
            href="/logout"
            className="gap-2 !px-1 flex items-center text-[14px]  hover:bg-foreground/5 rounded-[10px] !text-muted-foreground h-10 sm:h-8"
          >
            <LogOut className="w-5 h-5" />{" "}
            <span className="font-normal">Log out</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default SettingsList;
