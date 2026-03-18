"use client";

import React from "react";
import { SettingSection } from "../components/setting-section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Moon, Sun, Contrast } from "lucide-react";
import { useTheme } from "next-themes";
import { RadioGroup } from "@/components/ui/radio-group";
import RadioItem from "../components/radio";
import { Label } from "@/components/ui/label";
import { FlexLayout } from "@/components/customs";
import { SquareSwitch } from "@/components/customs/SquareSwitch";
import Switch from "../components/switch";

const AppearanceSetting = () => {
  const { setTheme, theme } = useTheme();
  const [valueLayout, setValueLayout] = React.useState<string>("card");
  const [valuaDensity, setValueDensity] = React.useState<string>("eco");

  const header = () => {
    return <>Appearance</>;
  };

  return (
    <SettingSection header={header()}>
      <div className="flex flex-col p-6 w-full overflow-x-hidden">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="w-full flex items-center px-2 h-[18px] text-[14px] font-normal">
              Theme
            </div>
            <Card className="rounded-lg shadow-none flex flex-row gap-x-1 p-1">
              <Button
                size="icon"
                variant={theme === "dark" ? "outline" : "ghost"}
                onClick={() => setTheme("dark")}
                className={cn(
                  "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-md size-7",
                  theme === "dark" ? "!bg-foreground/10 text-foreground" : ""
                )}
              >
                <Moon />
              </Button>
              <Button
                size="icon"
                variant={theme === "light" ? "outline" : "ghost"}
                onClick={() => setTheme("light")}
                className={cn(
                  "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-md size-7",
                  theme === "light" ? "!bg-foreground/10 text-foreground" : ""
                )}
              >
                <Sun />
              </Button>
              <Button
                size="icon"
                variant={theme === "system" ? "outline" : "ghost"}
                onClick={() => setTheme("system")}
                className={cn(
                  "flex items-center hover:!bg-foreground/5 hover:text-foreground text-muted-foreground rounded-md size-7",
                  theme === "system" ? "!bg-foreground/10 text-foreground" : ""
                )}
              >
                <Contrast />
              </Button>
            </Card>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[14px] font-bold">Layout</p>
            <div className="flex flex-col items-start">
              <RadioGroup
                defaultValue="card"
                value={valueLayout}
                onValueChange={setValueLayout}
                className="w-full gap-0"
              >
                <RadioItem
                  value="card"
                  currentValue={valueLayout}
                  label="Cards"
                />
                <RadioItem
                  value="list"
                  currentValue={valueLayout}
                  label="List"
                />
              </RadioGroup>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="text-[14px] font-bold">Density</p>
            <RadioGroup
              defaultValue="eco"
              value={valuaDensity}
              onValueChange={setValueDensity}
              className="w-full gap-0"
            >
              <RadioItem value="eco" currentValue={valuaDensity} label="Eco" />
              <RadioItem
                value="roomy"
                currentValue={valuaDensity}
                label="Roomy"
              />
              <RadioItem
                value="cozy"
                currentValue={valuaDensity}
                label="Cozy"
              />
            </RadioGroup>
          </div>
          <div className="flex flex-col items-start gap-5">
            <p className="text-[14px] font-bold">Preferences</p>
            <Switch label="Show feed sorting menu" />
            <Switch label="Open links in new tab" />
            <Switch label="Enable companion" />
          </div>
          <div className="flex flex-col items-start gap-5">
            <p className="text-[14px] font-bold">Accessibility</p>
            <Switch label="Automatically dismiss notifications" />
          </div>
        </div>
      </div>
    </SettingSection>
  );
};

export default AppearanceSetting;
