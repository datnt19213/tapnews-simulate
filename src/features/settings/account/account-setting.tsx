"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import AccountEmail from "./components/account-email";
import AddLogin from "./components/add-login";
import ConnectedAccount from "./components/connected-account";
import SetPassword from "./components/set-password";
import DangerZone from "./components/danger-zone";

const AccountSetting = () => {
  const header = () => {
    return <>Account access</>;
  };
  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <form id="submit-profile">
          <AccountEmail />
          <AddLogin />
          <ConnectedAccount />
          <SetPassword />
          <DangerZone />
        </form>
      </div>
    </SettingSection>
  );
};

export default AccountSetting;
