"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";

import ContentSource from "./components/content-sources";

const SourcesSetting = () => {
  const header = () => {
    return <>Content sources</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <ContentSource />
      </div>
    </SettingSection>
  );
};

export default SourcesSetting;
