"use client";
import React from "react";

import { cn } from "@/lib/utils"; // Giả sử cn được định nghĩa trong file utils hoặc cùng file với DailyButton

export interface DailyInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant?: "primary" | "secondary" | "tertiary" | "ghost" | "floating";
  size?: "sm" | "md" | "lg";
}

export interface DailyLabelProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  classNameContainer?: string;
  className?: string;
  titleInput: string;
  titleInputClassName?: string;
  prefixComp?: React.ReactNode;
  suffixComp?: React.ReactNode;
  forceShowLabel?: boolean;
  forceAllowTriggerLabel?: boolean;
}
export interface DailyLabelTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  classNameContainer?: string;
  className?: string;
  titleTextarea: string;
  titleTextareaClassName?: string;
  prefixComp?: React.ReactNode;
  suffixComp?: React.ReactNode;
}

const DailyInput = React.forwardRef<HTMLInputElement, DailyInputProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    // Base styles common to all inputs
    const baseStyles =
      "w-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 placeholder:text-muted-foreground";

    // Variant styles based on Daily.dev design
    const variantStyles = {
      primary:
        "bg-background text-foreground border border-primary hover:border-primary/90 rounded-lg",
      secondary:
        "bg-secondary text-secondary-foreground border border-border hover:border-secondary/80 rounded-lg",
      tertiary:
        "bg-background text-foreground border border-border hover:bg-muted rounded-lg",
      ghost:
        "bg-transparent text-foreground border-none hover:bg-muted/50 rounded-lg",
      floating:
        "bg-card text-card-foreground shadow-lg border border-border hover:shadow-xl rounded-xl backdrop-blur-sm",
    };

    // Size styles
    const sizeStyles = {
      sm: "h-8 px-3 text-xs",
      md: "h-9 px-4 text-sm",
      lg: "h-10 px-6 text-base",
    };

    return (
      <input
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

const DailyInputComplex = React.forwardRef<HTMLInputElement, DailyLabelProps>(
  (
    {
      className,
      classNameContainer,
      titleInput,
      prefixComp,
      suffixComp,
      id,
      disabled,
      forceShowLabel = false,
      forceAllowTriggerLabel = true,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);

    const inputContent = disabled ? (
      <div className={cn("border-none outline-none bg-transparent", className)}>
        {props.value || props.placeholder}
      </div>
    ) : (
      <input
        id={id}
        className={cn(
          "border-none outline-none bg-transparent",
          isFocused && "placeholder:opacity-0",
          className
        )}
        ref={ref}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
        {...props}
      />
    );

    return (
      <label
        htmlFor={disabled ? undefined : id}
        className={cn(
          "w-full flex items-center py-0.5 h-12 border border-transparent rounded-[12px] bg-muted focus:bg-muted dark:bg-white/5 px-3 gap-2 border-l-[3px] hover:border-l-black dark:hover:border-l-white",
          isFocused && " !border-black dark:!border-white !bg-transparent",
          disabled &&
            "opacity-60 cursor-not-allowed hover:border-l-transparent ",
          classNameContainer
        )}
      >
        {prefixComp && <>{prefixComp}</>}
        <div
          className={cn(
            "w-full h-full flex flex-col gap-1 relative",
            (isFocused && forceAllowTriggerLabel)
              ? "justify-end"
              : "justify-center"
          )}
        >
          {(((isFocused && !disabled && forceAllowTriggerLabel) ||
            forceShowLabel)) && (
            <span
              className={cn(
                "text-xs top-0.5 absolute transition-all duration-200",
                props.titleInputClassName
              )}
            >
              {titleInput}
            </span>
          )}
          {inputContent}
        </div>
        {suffixComp && <>{suffixComp}</>}
      </label>
    );
  }
);
DailyInputComplex.displayName = "DailyInputComplex";
const DailyTextareaComplex = React.forwardRef<
  HTMLTextAreaElement,
  DailyLabelTextareaProps
>(
  (
    {
      className,
      classNameContainer,
      titleTextarea,
      prefixComp,
      suffixComp,
      id,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);

    return (
      <label
        htmlFor={id}
        className={cn(
          "w-full relative flex items-center h-fit py-0.5 border border-transparent rounded-[12px] bg-muted focus:bg-muted dark:bg-white/5 pl-3 overflow-hidden gap-2 border-l-[3px] hover:border-l-black",
          isFocused && " !border-black dark:!border-white !bg-transparent",
          classNameContainer
        )}
      >
        {prefixComp && <>{prefixComp}</>}
        <div
          className={cn(
            "w-full h-full flex flex-col gap-1 relative",
            isFocused ? "justify-end" : "justify-center"
          )}
        >
          {isFocused && (
            <span
              className={cn(
                "text-xs  top-0.5 absolute transition-all duration-200",
                props.titleTextareaClassName
              )}
            >
              {titleTextarea}
            </span>
          )}
          <textarea
            id={id}
            className={cn(
              "border-none !transition-none outline-none bg-transparent min-h-36 scrollbar-thin",
              isFocused && "placeholder:opacity-0 pt-4",
              className
            )}
            ref={ref}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </div>
        {suffixComp && <>{suffixComp}</>}
      </label>
    );
  }
);
DailyTextareaComplex.displayName = "DailyTextareaComplex";

export { DailyInput, DailyInputComplex, DailyTextareaComplex };
