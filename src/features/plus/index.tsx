"use client";

import { ChevronLeft, ShieldUser, Sparkle, Star } from "lucide-react";

import PageContainer from "@/providers/page-container";

import { FAQSection } from "./components/faq";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PersonalSection from "./components/personal-section";
import TeamSection from "./components/team-section";
import { FlexLayout } from "@/components/customs";
import Link from "next/link";
import { useIsMobile } from "@/hooks/common";
import { cn } from "@/lib/utils";

export default function LevelUp() {
  const isPhone = useIsMobile(656);
  const isMobile = useIsMobile(1020);
  return (
    <PageContainer className="min-h-screen max-[1020px]:!pt-0 !pt-0">
      <header className="flex items-center justify-start p-4 border-b relative !text-white gap-4 w-full">
        <Link
          href="/"
          className="gap-2 flex items-center bg-muted/10 dark:bg-muted cursor-pointer flex-row shadow-none transition duration-200 ease-in-out justify-center font-bold h-10 px-5 rounded-[12px] absolute left-4 md:relative md:left-0"
        >
          <ChevronLeft className="h-4 w-4" />
          {!isPhone && "Back"}
        </Link>

        <div
          className={cn(
            "flex items-center gap-2 ",
            !isPhone && !isMobile ? "flex" : "hidden"
          )}
        >
          <div className="font-bold text-lg">daily.dev</div>
        </div>
        <FlexLayout className="flex items-center gap-1 text-chart-5 text-xs">
          <Sparkle strokeWidth={1.7} className="min-w-4 h-4 text-chart-5 " />
          Plus
        </FlexLayout>
      </header>
      <div className="container mx-auto px-4 pt-8">
        <div className="lg:hidden space-y-8">
          <Tabs defaultValue="personal" className="w-full gap-0">
            <TabsList className="!bg-transparent border p-1 h-fit rounded-[12px]">
              <TabsTrigger
                value="personal"
                className="data-[state=active]:bg-muted/10 !rounded-[10px] h-8 !px-3 font-bold text-white"
              >
                Personal
              </TabsTrigger>
              <TabsTrigger
                value="team"
                className="data-[state=active]:bg-muted/10 !rounded-[10px] h-8  !px-3 font-bold text-white"
              >
                Team
              </TabsTrigger>
            </TabsList>
            <div className="mb-6 flex items-center"></div>
            <TabsContent value="personal" className="w-full">
              <PersonalSection />
            </TabsContent>

            <TabsContent value="team">
              <TeamSection />
            </TabsContent>
            <div className="flex flex-col gap-2">
              <div className="flex gap-0.5 ">
                <Star className="w-6 h-6 text-yellow-300" />
                <Star className="w-6 h-6 text-yellow-300" />
                <Star className="w-6 h-6 text-yellow-300" />
                <Star className="w-6 h-6 text-yellow-300" />
                <Star className="w-6 h-6 text-yellow-300" />
              </div>
              <p className="text-white text-[13px]">
                <strong className="me-1">4.8/5</strong>
                based on 2,598+ Chrome Store reviews
              </p>
            </div>
          </Tabs>
          <div className="max-w-2xl mx-auto">
            <FAQSection />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-[1020px] mx-auto">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Tabs defaultValue="personal" className="w-full gap-0">
                  <TabsList className="!bg-transparent border p-1 h-fit rounded-[12px]">
                    <TabsTrigger
                      value="personal"
                      className="data-[state=active]:bg-muted/10 !rounded-[10px] h-8 !px-3 font-bold text-white"
                    >
                      Personal
                    </TabsTrigger>
                    <TabsTrigger
                      value="team"
                      className="data-[state=active]:bg-muted/10 !rounded-[10px] h-8  !px-3 font-bold text-white"
                    >
                      Team
                    </TabsTrigger>
                  </TabsList>
                  <div className="mb-6 flex items-center"></div>
                  <TabsContent value="personal" className="w-full">
                    <PersonalSection />
                  </TabsContent>

                  <TabsContent value="team">
                    <TeamSection />
                  </TabsContent>
                  <div className="flex flex-col gap-2">
                    <div className="flex gap-0.5 ">
                      <Star className="w-6 h-6 text-yellow-300" />
                      <Star className="w-6 h-6 text-yellow-300" />
                      <Star className="w-6 h-6 text-yellow-300" />
                      <Star className="w-6 h-6 text-yellow-300" />
                      <Star className="w-6 h-6 text-yellow-300" />
                    </div>
                    <p className="text-white text-[13px]">
                      <strong className="me-1">4.8/5</strong>
                      based on 2,598+ Chrome Store reviews
                    </p>
                  </div>
                </Tabs>
              </div>
            </div>

            {/* Right Column - Illustration */}
            <div className="flex flex-col gap-4">
              <div className="!min-h-[687px] rounded-[16px] border bg-black p-5"></div>
              <div className="flex justify-center">
                <div className="flex items-center gap-2 rounded-[10px] px-3 py-2 bg-muted-foreground/10">
                  <div className="grid size-8 place-items-center rounded-[10px] bg-cyan-200/10 ">
                    <ShieldUser className="h-7 w-7 !text-white" />
                  </div>
                  <p className="!text-white font-normal">
                    30 day hassle-free refund. No questions asked.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-2xl mx-auto">
            <FAQSection />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
