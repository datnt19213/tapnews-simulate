"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";
import { ContentPreference } from "./components/content-preference";

const PreferencesSetting = () => {
  const header = () => {
    return <>Content preferences</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <ContentPreference />
      </div>
    </SettingSection>
  );
};

export default PreferencesSetting;
