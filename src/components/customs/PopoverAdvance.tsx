"use client";

import * as React from "react";
import { useCallback } from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface PopoverAdvanceProps {
  triggerText?: React.ReactNode;
  buttonClassName?: string;
  contentClassName?: string;
  children?: React.ReactNode | React.ReactNode[];
  buttonCustom?: React.ReactNode;
}

export default function PopoverAdvance({
  triggerText = "Open menu",
  buttonClassName = "w-[250px] justify-between font-normal",
  contentClassName = "p-4 bg-white",
  children,
  buttonCustom,
}: PopoverAdvanceProps) {
  const [open, setOpen] = React.useState(false);
  const [width, setWidth] = React.useState(0);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  const handleClick = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  React.useEffect(() => {
    const node = triggerRef.current;
    if (!node) return;

    const updateWidth = () => {
      setWidth(node.offsetWidth);
    };

    updateWidth(); // set width immediately

    const observer = new ResizeObserver(() => {
      updateWidth();
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, [open]);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {buttonCustom ? (
          buttonCustom
        ) : (
          <Button
            ref={triggerRef}
            onClick={() => handleClick()}
            className={buttonClassName}
          >
            {triggerText}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent
        style={{ minWidth: `${width}px overflow-y-auto` }}
        className={contentClassName}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
