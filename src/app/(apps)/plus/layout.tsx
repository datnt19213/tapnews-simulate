import React from "react";

import { plus_bg_image } from "@/assets/images";
import Link from "next/link";
import { ChevronLeft, Sparkle } from "lucide-react";
import { FlexLayout } from "@/components/customs";
type Props = {
  children: React.ReactNode;
};

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <div className="relative">
      <div
        className="z-3 top-0 flex max-h-dvh h-screen w-full flex-1 flex-col items-center overflow-x-hidden absolute"
        style={{
          backgroundImage: `url(${plus_bg_image.src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Layout;
