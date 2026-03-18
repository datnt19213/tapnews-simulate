import React from "react";
import { Check, Gift, Info, Minus, Plus, Star } from "lucide-react";
import { RadioGroup } from "@/components/ui/radio-group";
import RadioItem from "./radio";
import { DailyInputComplex } from "@/components/customs";
import { set } from "lodash";
const premiumFeatures = [
  "All premium features for every seat",
  "Boost engagement with shared learning",
  "Centralized billing & user management",
  "Get insights on team activity",
  "Onboard easily with team invites",
  "Priority support for your team",
];
const TeamSection = () => {
  const [valueBilling, setValueBilling] = React.useState<string>("annual");
  const [memberCount, setMemberCount] = React.useState<number>(1);
  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold mb-2 text-white">
          Give your engineering team an unfair advantage
        </h1>
        <p className="text-muted-foreground mb-4">
          Equip your engineers with AI tools, personalized content, and
          distraction-free experience so they can move faster and build better.
          All the benefits of daily.dev Plus, now built for teams.
        </p>
      </div>
      <div className="mb-4">
        <p className="h-5 text-[15px] text-muted-foreground font-bold">
          Team size
        </p>
        <div className="flex flex-row items-center justify-start gap-1 h-12">
          <DailyInputComplex
            id="memberCount"
            min={0}
            value={memberCount}
            onChange={(e) => setMemberCount(Number(e.target.value))}
            titleInput=""
            className="!bg-transparent "
            classNameContainer="!bg-transparent border !border-white sm:!max-w-60"
            forceAllowTriggerLabel={false}
          />

          <div
            onClick={(e) => {
              e.preventDefault;

              setMemberCount(memberCount - 1);
            }}
            className="rounded-[14px] cursor-pointer w-12 h-12 !bg-transparent border border-white hover:!bg-muted/50 flex items-center justify-center"
          >
            <Minus className="w-8 h-8" />
          </div>
          <div
            onClick={(e) => {
              e.preventDefault;
              setMemberCount(memberCount + 1);
            }}
            className="rounded-[14px] cursor-pointer w-12 h-12 !bg-transparent border border-white hover:!bg-muted/50 flex items-center justify-center"
          >
            <Plus className="w-8 h-8" />
          </div>
        </div>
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
            price={"15.00"}
            isTeam={true}
          />
          <RadioItem
            value="monthly"
            currentValue={valueBilling}
            label="Monthly"
            isTeam={true}
            price={"20.00"}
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

export default TeamSection;
