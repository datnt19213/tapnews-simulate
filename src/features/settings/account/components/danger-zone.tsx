import React from "react";
import ContentSection from "../../components/content-section";
import { FlexLayout, DailyInputComplex } from "@/components/customs";
import { Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import useSvgFill from "@/hooks/common/useSvgFill";

const DangerZone = () => {
  const svgFill = useSvgFill("reverse");

  return (
    <ContentSection header="🚨 Danger zone" className="mt-10">
      <FlexLayout
        direction="col"
        className="relative flex flex-col overflow-hidden rounded-[26px] border border-chart-5 px-6 py-4 mt-6"
      >
        <div className="bg-chart-5 absolute inset-0 -z-1 w-full h-full opacity-5"></div>
        <div className="text-[15px] font-normal">
          Deleting your account will:
          <br />
          <br />
          <ol>
            <li>
              1. Permanently delete your profile, along with your authentication
              associations.
            </li>
            <li>
              2. Permanently delete all your content, including your posts,
              bookmarks, comments, upvotes, etc.
            </li>
            <li>3. Allow your username to become available to anyone.</li>
          </ol>
          <br />
          <p>
            Important: deleting your account is unrecoverable and cannot be
            undone. Feel free to contact
            <a
              className="mx-1 underline text-blue-500"
              href="mailto:support@daily.dev?subject=I have a question about deleting my account"
              target="_blank"
            >
              support@daily.dev
            </a>
            with any questions.
          </p>
        </div>
        <Button
          variant={"outline"}
          className="inline-flex cursor-pointer flex-row items-center shadow-none
            transition duration-200 ease-in-out justify-center font-bold h-8 px-3 
            rounded-[10px] !bg-chart-5 text-background hover:!bg-chart-5
            hover:text-background hover:shadow-down-dark-strong text-[15px] gap-0 w-fit mt-6"
        >
          Remove Google
        </Button>
      </FlexLayout>
    </ContentSection>
  );
};

export default DangerZone;
