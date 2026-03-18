import React from "react";
import ContentSection from "../../components/content-section";
import {
  FlexLayout,
  DailyInputComplex,
} from "@/components/customs";
import { Lock, Mail } from "lucide-react";

const AccountEmail = () => {
  return (
    <ContentSection
      header="Account email"
      description="The email address associated with your daily.dev account"
    >
      <FlexLayout direction="col" className="w-full gap-6 mt-6 max-w-sm">
        <DailyInputComplex
          placeholder="Work email"
          id={"email"}
          titleInput={"Work email"}
          prefixComp={<Mail className="size-5 text-black dark:text-white" />}
          suffixComp={<Lock  className="size-5"/>}
        />
      </FlexLayout>
    </ContentSection>
  );
};

export default AccountEmail;
