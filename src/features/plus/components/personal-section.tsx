import React from "react";
import { Check, Gift, Info, Star } from "lucide-react";
import { RadioGroup } from "@/components/ui/radio-group";
import RadioItem from "./radio";
const premiumFeatures = [
  "Run prompts on any post",
  "Advanced custom feeds",
  "AI-powered clean titles",
  "Bookmark folders",
  "Ad-free experience",
  "Auto-translate your feed",
  "Keyword filters",
  "Members-only Squad",
  "Support the team and make us smile",
];
const PersonalSection = () => {
  const [valueBilling, setValueBilling] = React.useState<string>("annual");

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold mb-2 text-white">
          Fast-track your growth
        </h1>
        <p className="text-muted-foreground mb-4">
          Work smarter, learn faster, and stay ahead with AI tools, custom
          feeds, and pro features. Because copy-pasting code isn’t a long-term
          strategy.
        </p>
      </div>
      <div className="mb-4 flex h-6 flex-row items-center justify-between">
        <p className="font-bold text-muted-foreground text-[15px]">
          Billing cycle
        </p>
        <div className="flex flex-row items-center font-bold text-muted-foreground text-[15px] bg-muted-foreground/10 !px-2 h-6 rounded-[8px]">
          <Gift className="w-5 h-5 pointer-events-none text-base mr-1 -ml-2" />
          <span>Buy as a gift</span>
        </div>
      </div>
      <div className="rounded-[10px] border !border-muted-foreground/50 p-0 min-h-[6.125rem]">
        <RadioGroup
          defaultValue="annual"
          value={valueBilling}
          onValueChange={setValueBilling}
          className="w-full gap-0"
        >
          <RadioItem
            value="annual"
            currentValue={valueBilling}
            label="Annual"
            sale={true}
            price={"3.99"}
          />
          <RadioItem
            value="monthly"
            currentValue={valueBilling}
            label="Monthly"
            price={"4.99"}
          />
        </RadioGroup>
      </div>
      <ul className="flex flex-col gap-0.5 !py-6 text-[17px] !text-white">
        {premiumFeatures.map((feature, index) => (
          <li
            key={index}
            className="-mx-1 h-[29px] flex items-center justify-between rounded-[6px] hover:bg-muted/10 p-1 transition"
          >
            <div className="flex items-center gap-2">
              <Check className="text-white w-4 h-4" />
              <span>{feature}</span>
            </div>
            <Info className="text-white w-[15px] h-[15px] hover:text-foreground cursor-pointer" />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PersonalSection;
