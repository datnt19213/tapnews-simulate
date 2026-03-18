"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import TimeSection from "./components/time-section";
import EmailSection from "./components/email-section";
import PushNoti from "./components/push-noti";

const NotificationsSetting = () => {
  const header = () => {
    return <>Notifications</>;
  };
  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <TimeSection />
        <div className="my-4 border-t"></div>
        <EmailSection />
        <div className="my-4 border-t"></div>
        <PushNoti />
      </div>
    </SettingSection>
  );
};

export default NotificationsSetting;
