"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";
import BlockContent from "./components/block-content";

const BlockedSetting = () => {
  const header = () => {
    return <>Blocked content</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <BlockContent />
      </div>
    </SettingSection>
  );
};

export default BlockedSetting;
