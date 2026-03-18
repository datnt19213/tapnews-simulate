import { cn } from "@/lib/utils";
import React from "react";
interface Props {
  header?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}
const ContentSection: React.FC<Props> = ({
  header,
  description,
  children,
  className,
}) => {
  return (
    <div className={cn("", className)}>
      <h2 id="profilepicture" className="mt-0 font-bold text-[17px]">
        {header}
      </h2>
      {description && (
        <p className="mt-1 text-[15px] text-muted-foreground">{description}</p>
      )}
      {children}
    </div>
  );
};

export default ContentSection;
