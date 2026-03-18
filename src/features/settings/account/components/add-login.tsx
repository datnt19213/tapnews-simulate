import React from "react";
import ContentSection from "../../components/content-section";
import { FlexLayout } from "@/components/customs";
import { Button } from "@/components/ui/button";
import useSvgFill from "@/hooks/common/useSvgFill";

const AddLogin = () => {
  const svgFill = useSvgFill("normal");

  const loginOptions = [
    {
      text: "Connect with Facebook",
      viewBox: "-6 0 24 24",
      path: "m12.462.173v3.808h-2.265c-.079-.011-.171-.017-.264-.017-.542 0-1.036.203-1.411.538l.002-.002c-.275.384-.439.863-.439 1.381 0 .062.002.124.007.185v-.008 2.726h4.229l-.56 4.27h-3.663v10.946h-4.417v-10.947h-3.68v-4.269h3.68v-3.145c-.007-.102-.011-.222-.011-.342 0-1.478.575-2.822 1.513-3.82l-.003.003c.972-.92 2.288-1.485 3.735-1.485.09 0 .18.002.27.007h-.013c.118-.002.256-.003.395-.003 1.02 0 2.025.064 3.011.188l-.117-.012z",
    },
    {
      text: "Connect with Github",
      viewBox: "0 0 24 24",
      path: "M12 2C6.475 2 2 6.475 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.697-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.448-1.27.098-2.647 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.377.202 2.394.1 2.647.64.698 1.028 1.591 1.028 2.682 0 3.841-2.337 4.687-4.565 4.935.359.308.678.915.678 1.846 0 1.332-.012 2.406-.012 2.734 0 .267.18.578.687.479C19.138 20.161 22 16.416 22 12c0-5.525-4.475-10-10-10z",
    },
    {
      text: "Connect with Apple",
      viewBox: "0 0 24 24",
      path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.054 2.09-1.01 3.93-1.01 1.83 0 2.35.956 3.96.982 1.637.027 2.676-1.532 3.678-2.971 1.15-1.65 1.62-3.238 1.656-3.316-.037-.027-3.177-1.216-3.215-4.83-.027-3.037 2.48-4.464 2.62-4.543-1.784-2.625-4.51-2.92-5.508-2.956-1.55-.028-3.01.91-3.511 1.541zm2.173-2.627c.714-.908 1.19-2.172 1.01-3.44-1.07.054-2.37.714-3.138 1.622-.69.807-1.3 2.107-1.13 3.374.81.04 2.48-.346 3.258-1.556z",
    },
  ];

  return (
    <ContentSection
      header="Add login account"
      description="Add more accounts to ensure you never lose access to your daily.dev profile and to make logging in quick and easy across devices"
      className="mt-10"
    >
      <FlexLayout direction="col" className="mt-6 grid w-64 grid-cols-1 gap-4">
        {loginOptions.map((option, index) => (
          <Button
            key={index}
            variant="ghost"
            className="inline-flex cursor-pointer flex-row items-center shadow-none transition duration-200 ease-in-out justify-center font-bold h-10 px-5 rounded-[12px] bg-foreground text-background hover:!bg-foreground/80 hover:text-background hover:shadow-down-dark-strong text-[15px] gap-0"
          >
            <svg
              fill={svgFill}
              viewBox={option.viewBox}
              xmlns="http://www.w3.org/2000/svg"
              className="size-6 mr-1 -ml-2"
            >
              <path d={option.path} />
            </svg>
            {option.text}
          </Button>
        ))}
      </FlexLayout>
    </ContentSection>
  );
};

export default AddLogin;
