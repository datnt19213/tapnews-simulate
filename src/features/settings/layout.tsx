"use client";
import React from "react";

import PageContainer from "@/providers/page-container";
import SettingsList from "./components/settings-list";

interface Props {
  children: React.ReactNode;
}

const SettingLayout: React.FC<Props> = ({ children }) => {
  return (
    <PageContainer className="pt-0 sm:pt-0 md:pt-16 w-full">
      <div className="mx-auto flex w-full max-w-5xl gap-4 sm:p-6">
        <SettingsList />
        {children}
      </div>
    </PageContainer>
  );
};

export default SettingLayout;
