import React from "react";
import ContentSection from "../../components/content-section";
import { FlexLayout, DailyInputComplex } from "@/components/customs";
import { Eye, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const SetPassword = () => {
  return (
    <ContentSection
      header="Set your password"
      description="Please enter your new password"
      className="mt-10"
    >
      <FlexLayout direction="col" className="w-full gap-6 mt-6 max-w-sm">
        <DailyInputComplex
          placeholder="Password"
          id={"password"}
          titleInput={"Password"}
          prefixComp={<Lock className="size-5 text-black dark:text-white" />}
          suffixComp={<Eye className="size-5" />}
        />
        <Button
          variant={"outline"}
          className="inline-flex cursor-pointer flex-row items-center shadow-none
            transition duration-200 ease-in-out justify-center font-bold h-8 px-3 !border-foreground 
            rounded-[10px] bg-background text-foreground hover:!bg-background/80
            hover:text-foreground hover:shadow-down-dark-strong text-[15px] gap-0 w-fit"
        >
          Set password
        </Button>
      </FlexLayout>
    </ContentSection>
  );
};

export default SetPassword;
