"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";
import TagSearch from "./components/taglist";

const TagsSetting = () => {
  const header = () => {
    return <>Tags</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <TagSearch />
      </div>
    </SettingSection>
  );
};

export default TagsSetting;
