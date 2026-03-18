import { FlexLayout } from "@/components/customs";
import { SquareSwitch } from "@/components/customs/SquareSwitch";
import { cn } from "@/lib/utils";
import React from "react";
interface SwitchProps {
  label?: string;
  status?: boolean;
  className?: string;
}
const Switch: React.FC<SwitchProps> = ({
  label,
  status = false,
  className,
}) => {
  const [checked, setChecked] = React.useState<boolean>(false);

  return (
    <FlexLayout
      direction="row"
      className={cn("w-full items-center gap-3 justify-between h-5", className)}
    >
      <span className="font-normal text-muted-foreground text-[15px]">
        {label}
      </span>

      <SquareSwitch
        checked={checked}
        onCheckedChange={setChecked}
        className="w-10"
      />
      {status && (
        <span className="!text-[13px] !font-bold text-black dark:text-white">
          {checked ? "On" : "Off"}
        </span>
      )}
    </FlexLayout>
  );
};

export default Switch;
