import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

function ButtonGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="button-group"
            className={cn("flex items-center gap-1 bg-foreground/10 rounded-lg", className)}
            {...props}
        />
    );
}

interface ButtonGroupItemProps extends React.ComponentProps<"button"> {
    asChild?: boolean;
    variant?: "upvote" | "downvote";
    count?: number;
    active?: boolean;
    isMobile?: boolean;
    iconClassName?: string;
}

function ButtonGroupItem({
    asChild,
    variant = "upvote",
    className,
    count,
    active,
    children,
    iconClassName,
    isMobile,
    ...props
}: ButtonGroupItemProps) {
    const Comp = asChild ? Slot : "button";

    let Icon;
    switch (variant) {
        case "upvote":
            Icon = ArrowBigUp;
            break;
        case "downvote":
            Icon = ArrowBigDown;
            break;
        default:
            Icon = ArrowBigUp;
    }

    return (
        <Comp
            data-slot={`button-group-item-${variant}`}
            className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "flex items-center gap-1 text-foreground/80 font-bold",
                {
                    "hover:text-green-500 hover:bg-green-300/50 dark:hover:text-green-400 dark:hover:bg-green-600/10": variant === "upvote",
                    "text-green-500 dark:text-green-500": active && variant === "upvote",
                    "hover:text-red-500 hover:bg-red-300/50 dark:hover:text-red-400 dark:hover:bg-red-600/10": variant === "downvote",
                    "text-red-500 dark:text-red-400": active && variant === "downvote",
                },
                className
            )}
            {...props}
        >
            {children ? (
                children
            ) : (
                <>
                    <Icon className={cn(isMobile ? "size-8" : "size-6", iconClassName)} strokeWidth={1.7} />
                    {count !== undefined && count > 0 && (
                        <span className="text-sm" >{count}</span>
                    )}
                </>
            )}
        </Comp>
    );
}

export { ButtonGroup, ButtonGroupItem };