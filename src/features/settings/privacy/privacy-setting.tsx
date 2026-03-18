"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import ContentSection from "../components/content-section";
import Link from "next/link";
import Switch from "../components/switch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PrivacySetting = () => {
  const header = () => {
    return <>Privacy</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <ContentSection
          header="Your privacy, our priority"
          description="We are committed to protecting your data and ensuring transparency in how we handle your information. Our approach prioritizes user control, minimal data collection, and secure practices to provide a seamless and privacy-conscious experience."
        >
          <Link href="/privacy" className="text-blue-600 text-[15px]">
            Learn more about our Privacy Policy →
          </Link>
        </ContentSection>
        <ContentSection
          header="Cookie preferences"
          description="We use cookies to personalize content, improve performance, and provide a better experience. Manage your preferences below."
          className="mt-10"
        >
          <Link href="/privacy" className="text-blue-600 text-[15px]">
            Learn more about our Cookie Policy →
          </Link>
          <Accordion
            type="multiple"
            className="mt-4 flex flex-col gap-4 w-full"
          >
            {/* Strictly necessary cookies */}
            <AccordionItem value="necessary" className="border-none">
              <div className="flex items-center gap-4 px-2">
                <Switch className="!w-fit" />
                <AccordionTrigger>
                  <span className="text-[14px] font-semibold text-muted-foreground">
                    Strictly necessary cookies
                  </span>
                </AccordionTrigger>
              </div>
              <AccordionContent className="px-2 text-sm text-muted-foreground">
                These cookies are used for activities that are strictly
                necessary to operate or deliver the service you requested from
                us and, therefore, do not require you to consent.
              </AccordionContent>
            </AccordionItem>

            {/* Marketing cookies */}
            <AccordionItem value="marketing">
              <div className="flex items-center gap-4 px-2 !w-full justify-start">
                <Switch className="!w-fit " />
                <AccordionTrigger className="!w-full">
                  <span className="text-[14px] font-semibold text-foreground w-full">
                    Marketing cookies
                  </span>
                </AccordionTrigger>
              </div>
              <AccordionContent className="px-2 text-sm text-muted-foreground">
                Marketing cookies are used to deliver content and advertisements
                that are more relevant to you and your interests. These cookies
                track your online activity across websites and devices to create
                a profile of your preferences, enabling personalized experience.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ContentSection>
        <ContentSection
          header="More links"
          className="gap-4 flex flex-col mt-10"
        >
          <Link href="/privacy" className="text-blue-600 text-[15px]">
            Terms of Service →
          </Link>
          <Link href="/privacy" className="text-blue-600 text-[15px]">
            Content guidelines →
          </Link>
          <Link href="/privacy" className="text-blue-600 text-[15px]">
            Contact us →
          </Link>
        </ContentSection>
      </div>
    </SettingSection>
  );
};

export default PrivacySetting;
