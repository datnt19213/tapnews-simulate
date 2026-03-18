import React from "react";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const RadioItem = ({
  value,
  currentValue,
  label,
  className,
  labelClassName,
  sale,
  price,
  isTeam = false,
}: {
  value: string;
  currentValue: string;
  label?: string;
  className?: string;
  labelClassName?: string;
  sale?: boolean;
  price?: string;
  isTeam?: boolean;
}) => {
  return (
    <label
      htmlFor={value}
      className={cn(
        "flex items-center justify-between w-full cursor-pointer select-none flex-row px-2",
        "text-gray-400 hover:text-blue-500 focus-within:text-blue-500",
        "font-bold text-sm",
        currentValue === value && "border !border-white rounded-[10px]",
        labelClassName
      )}
    >
      <div
        className={cn(
          "relative flex items-center min-h-12 w-8 rounded-[10px] p-1.5 ml-1.5 group-hover:bg-muted",
          className
        )}
      >
        <RadioGroupItem
          value={value}
          id={value}
          className={cn(
            "h-full w-full rounded-full border-2 mr-2",
            currentValue === value
              ? "border-primary bg-primary/10"
              : "border-gray-300",
            "relative"
          )}
        >
          {/* Custom inner dot for checked state */}
          {currentValue === value && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="!h-8 !w-8 rounded-full bg-primary" />
            </span>
          )}
        </RadioGroupItem>
      </div>
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-row flex-wrap items-center gap-x-3 gap-y-1">
          {label && (
            <div className="font-bold text-white text-[15px]">{label}</div>
          )}
          {sale && (
            <div className="rounded-[10px] px-2 py-1 text-green-500 bg-green-500/10 font-bold">
              Save 20%
            </div>
          )}
        </div>
        <div>
          {price && (
            <div className="ml-auto mr-1 flex items-center gap-1 flex-row">
              <p className="font-bold text-white text-[17px]">${price} </p>
              <p className="font-normal text-muted-foreground text-[17px]">
                USD
              </p>
              <span className="font-normal text-muted-foreground text-[13px]">
                {isTeam ? "/user/month" : "/month"}
              </span>
            </div>
          )}
        </div>
      </div>
    </label>
  );
};

export default RadioItem;
