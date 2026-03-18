import React from "react";
import ContentSection from "../../components/content-section";
import {
  FlexLayout,
  DailyInputComplex,
  DailyTextareaComplex,
} from "@/components/customs";

const About = () => {
  const [countLetters, setCountLetters] = React.useState<number>(0);

  function handleTextAreaChange(
    e: React.ChangeEvent<HTMLTextAreaElement>
  ): void {
    const text = e.target.value.slice(0, 100);
    setCountLetters(text.length);
    e.target.value = text;
  }
  return (
    <ContentSection header="About" className="mt-10">
      <FlexLayout direction="col" className="w-full gap-6 mt-6 max-w-sm">
        <DailyTextareaComplex
          placeholder="Bio"
          id={"bio"}
          titleTextarea={"Bio"}
          suffixComp={
            <span className="text-xs text-gray-500 dark:text-gray-400 absolute bottom-2 right-4">
              {countLetters}/100
            </span>
          }
          onChange={(e) => handleTextAreaChange(e)}
        />
        <DailyInputComplex
          placeholder="Company"
          id={"company"}
          titleInput={"Company"}
        />
        <DailyInputComplex
          placeholder="Job Title"
          id={"jobTitle"}
          titleInput={"Job Title"}
        />
      </FlexLayout>
    </ContentSection>
  );
};

export default About;
