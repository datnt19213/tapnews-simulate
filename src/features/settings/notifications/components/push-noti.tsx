import { FlexLayout } from "@/components/customs";
import React from "react";
import ContentSection from "../../components/content-section";
import Switch from "../../components/switch";
import { miniImage } from "@/assets/lotties";
import Lottie from "lottie-react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
const PushNoti = () => {
  return (
    <FlexLayout direction="col">
      <FlexLayout direction="row" className="items-center justify-between">
        <ContentSection
          className="flex flex-col"
          header="Push notifications"
          description="Receive notifications for mentions, replies, comments and more, keeping you connected with the community."
        >
          <></>
        </ContentSection>
        <div className="w-20">
          <Switch status={true} />
        </div>
      </FlexLayout>
      <div className="relative mt-6 w-full rounded-[16px] border border-primary">
        <div className="relative flex flex-row overflow-hidden p-4">
          <p className="flex-1 break-words text-sm font-normal">
            Switch on push notifications so you never miss exciting discussions,
            upvotes, replies or mentions on daily.dev!
          </p>
          <Lottie
            animationData={miniImage}
            loop={true}
            className="absolute right-14 w-30 h-[82px] top-4 hidden min-[1360px]:flex"
          />
          <Button
            size={"icon"}
            variant={"ghost"}
            className="inline-flex cursor-pointer flex-row
        items-center shadow-none transition
        duration-200 ease-in-out justify-center font-bold 
         h-6 w-6 !p-0 rounded-[8px] ml-auto min-[1360px]:ml-32 hover:bg-foreground/15 text-muted-foreground hover:text-foreground "
          >
            <X className="size-5" />
          </Button>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-2">
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            disabled
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Activity (mentions, replies, upvotes, etc.)
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Notify me before my streak expires
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Reading reminder (Mon-Fri)
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Updates from followed users
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-1 pr-3">
          <Checkbox
            id="terms-1"
            defaultChecked
            className="relative z-1 flex h-5 w-5 items-center justify-center rounded-[6px] border-2 !text-foreground"
          />
          <div className="grid gap-2">
            <Label htmlFor="terms-1 " className="text-[13px]">
              Transactions (Cores earnings & rewards)
            </Label>
          </div>
        </div>
      </div>
    </FlexLayout>
  );
};

export default PushNoti;
