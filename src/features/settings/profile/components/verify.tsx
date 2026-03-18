import React from "react";
import ContentSection from "../../components/content-section";
import { FlexLayout, DailyInputComplex } from "@/components/customs";
import {
  UserRound,
  AtSign,
  Mail,
  ChevronRight,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Verify = () => {
  return (
    <ContentSection
      header="Verified company badge"
      description="Verify your work email and get a verified company badge on your profile. We won’t require any ID or personal information, just a verification code to complete the process."
      className="mt-10"
    >
      <FlexLayout direction="col" className="w-full gap-6 mt-6 max-w-sm">
        <DailyInputComplex
          placeholder="Work email"
          id={"email"}
          titleInput={"Work email"}
          prefixComp={<Mail className="size-5 text-black dark:text-white" />}
          suffixComp={
            <Button className="size-8 bg-foreground text-background hover:bg-foreground/90 hover:text-background hover:shadow-down-dark-strong">
              <ChevronRight />
            </Button>
          }
        />
        <DailyInputComplex
          placeholder="We can only verify unique company domains"
          id={"squad-handle"}
          titleInput={""}
          forceAllowTriggerLabel={false}
          disabled
          prefixComp={
            <TriangleAlert className="size-6 !text-chart-5" />
          }
          
          classNameContainer="!border-chart-5"
          className="text-[15px] !text-foreground"
        />
      </FlexLayout>
    </ContentSection>
  );
};

export default Verify;
