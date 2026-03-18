"use client";

import React from "react";
import { SettingSection } from "../../components/setting-section";
import { AiPower } from "./components/ai-power";

const AISetting = () => {
  const header = () => {
    return <>AI superpowers</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden gap-4">
        <AiPower />
      </div>
    </SettingSection>
  );
};

export default AISetting;
