import {
  useEffect,
  useRef,
} from 'react';

import {
  AnimatePresence,
  motion,
} from 'framer-motion';
import {
  Bell,
  BookOpen,
  Contrast,
  FileText,
  HelpCircle,
  LogOut,
  LucideSparkle,
  Moon,
  Settings,
  Sun,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';

import Image from '@/components/customs/Image';
import {
  Avatar,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useSideNavStore } from '@/store/state/sidenav';

const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

function SideNavigation() {
  const { setTheme, theme } = useTheme();
  const { close, status } = useSideNavStore();
  const navRef = useRef<HTMLDivElement>(null); // 1️⃣ Tạo ref

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        close(); // 2️⃣ Nếu click ngoài vùng nav thì đóng
      }
    }

    if (status) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [status, close]); // 3️⃣ Dependencies: status, close

  return (
    <AnimatePresence>
      {status && (
        <motion.div
          ref={navRef} // 4️⃣ Gắn ref vào motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.2 }}
          className="absolute right-5 rounded-[12px] shadow border-gray-200/50 w-64 top-15 p-2 !bg-background"
        >
          <div className="w-full h-full overflow-y-scroll  scrollbar-none  max-h-[calc(100vh-5rem)]">
            <div className="w-full flex-col text-sm gap-y-0 font-normal z-50 !text-muted-foreground">
              <div className="mb-0 w-full">
                <div className="flex items-center gap-x-2 mt-0">
                  <Avatar className="size-10 rounded-lg">
                    <AvatarImage
                      src="https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H"
                      alt="Profile"
                    />
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">ThuanNguyen</p>
                    <p className="text-xs text-gray-400">@katz_thuan</p>
                  </div>
                </div>
                <Button className="w-full mt-2 bg-green-500 text-sm text-black py-0 rounded-lg font-bold hover:bg-green-600 transition">
                  <LucideSparkle strokeWidth={1.5} className="size-6" />
                  Level Up
                </Button>
              </div>

              <nav className="flex-1 mt-3 text-[14px] ">
                <ul className="space-y-0">
                  <div className="border-t py-1">
                    <li className="">
                      <Link
                        href="/user132456798"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <User className="!size-5 mr-3" /> Your profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/core-wallet"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Wallet className="!size-5 mr-3" /> Core wallet
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/settings/devcard"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <FileText className="!size-5 mr-3" /> DevCard
                      </Link>
                    </li>
                  </div>
                  <li className="flex flex-row items-center border-t !box-content py-1 h-[34px]">
                    <div className="w-full flex items-center px-2">Theme</div>
                    <Card className="rounded-lg shadow-none flex flex-row items-center gap-x-1 !h-8 !p-0 !px-1">
                      <Button
                        size="icon"
                        variant={theme === "dark" ? "outline" : "ghost"}
                        onClick={() => setTheme("dark")}
                        className={cn(
                          "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-[30%] size-6 !p-0",
                          theme === "dark"
                            ? "!bg-foreground/10 text-foreground"
                            : ""
                        )}
                      >
                        <Moon size={14} />
                      </Button>
                      <Button
                        size="icon"
                        variant={theme === "light" ? "outline" : "ghost"}
                        onClick={() => setTheme("light")}
                        className={cn(
                          "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-[30%] size-6",
                          theme === "light"
                            ? "!bg-foreground/10 text-foreground"
                            : ""
                        )}
                      >
                        <Sun size={14} />
                      </Button>
                      <Button
                        size="icon"
                        variant={theme === "system" ? "outline" : "ghost"}
                        onClick={() => setTheme("system")}
                        className={cn(
                          "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-[30%] size-6",
                          theme === "system"
                            ? "!bg-foreground/10 text-foreground"
                            : ""
                        )}
                      >
                        <Contrast size={14} />
                      </Button>
                    </Card>
                  </li>
                  <div className="border-t py-1">
                    <li>
                      <Link
                        href="/settings/profile"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Settings className="!size-5 mr-3" /> Settings
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/settings/subscription"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Bell className="!size-5 mr-3" /> Subscriptions
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/settings/organization"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Users className="!size-5 mr-3" /> Organizations
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/settings/invite"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Users className="!size-5 mr-3" /> Invite friends
                      </Link>
                    </li>
                  </div>
                  <div className="border-t py-1">
                    <li>
                      <Link
                        href="/squads/1"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <BookOpen className="!size-5 mr-3" /> Changelog
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/advertise"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <Bell className="!size-5 mr-3" /> Advertise
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/docs"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <FileText className="!size-5 mr-3" /> Docs
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/support"
                        className="flex items-center px-2 h-8 hover:bg-muted rounded"
                      >
                        <HelpCircle className="!size-5 mr-3" /> Support
                      </Link>
                    </li>
                  </div>
                  <li className="border-t py-1">
                    <Link
                      href="/onboarding"
                      className="flex items-center px-2 h-8 hover:bg-muted rounded"
                    >
                      <LogOut className="!size-5 mr-3" /> Log out
                    </Link>
                  </li>
                </ul>
              </nav>

              <div className="mt-auto text-xs text-gray-500 flex gap-x-1 items-center">
                <div className="w-full flex flex-row gap-x-1">
                  <p>Terms</p>
                  <p>Privacy</p>
                  <p>Guidelines</p>
                </div>
                <div>
                  <Image
                    src={sampleLogo}
                    alt="logo"
                    className="size-5 object-contain overflow-hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SideNavigation;
