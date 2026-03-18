"use client";

import { ChevronDown } from "lucide-react";

import { Accordion } from "@/components/customs";
import { cn } from "@/lib/utils";
import Link from "next/link";

const faqData = [
  {
    id: 1,
    title: "Can I cancel anytime?",
    content:
      "Yes! You can cancel your subscription at any time, and your Plus benefits will remain active until the end of your billing cycle.",
  },
  {
    id: 2,
    title: "Can I get a refund if I didn’t like it?",
    content:
      "Absolutely. If daily.dev Plus isn’t for you, we offer a 30-day hassle-free refund, no questions asked. To get a refund, please first cancel your subscription and then email us at support@daily.dev. You can learn more about our refund policy here.",
  },
  {
    id: 3,
    title: "Can I use my Plus membership on multiple devices?",
    content:
      "Yes! Your Plus benefits are tied to your account, so you can use them across all your devices (desktop, mobile, or tablet) just by logging in.",
  },
  {
    id: 4,
    title: "How does billing work?",
    content:
      "We offer monthly and yearly plans. Your subscription automatically renews, but you can cancel anytime before your next billing cycle.",
  },
  {
    id: 5,
    title: "What forms of payment do you accept?",
    content:
      "We accept all major credit and debit cards, as well as PayPal, Apple Pay, and Google Pay. Payments are securely processed through Paddle, our payment provider. Additional local payment methods may be available in some countries.",
  },
  {
    id: 6,
    title: "What happens to my data if I cancel?",
    content:
      "Your preferences and bookmarks will stay in your account, but some premium features (like custom feeds, advanced filtering, and bookmark folders) will no longer be accessible.",
  },
];

export function FAQSection() {
  return (
    <div className="max-w-[768px] mx-auto !pb-10 !text-white">
      <h2 className="text-xl font-semibold text-center !my-10">
        Frequently asked questions
      </h2>
      <div className="space-y-2 !text-white">
        <Accordion
          items={faqData}
          title={(item) => item.title}
          content={(item) => <div className="p-4">{item.content}</div>}
          icon={({ selected }) => (
            <ChevronDown
              className={cn(
                "h-4 w-4 !text-white transition-all",
                selected && "rotate-180"
              )}
            />
          )}
          triggerClassName="h-[72px] p-4 flex items-center justify-between w-full rounded-[12px] border-none"
          contentClassName="  overflow-hidden !border-none"
          className="gap-3 flex flex-col w-full border-none"
          itemClassName=" !bg-muted-foreground/10 rounded-[12px] overflow-hidden border-none"
        />
      </div>
      <div className="mt-10 text-center text-[15px] text-muted-foreground">
        For technical or product related questions
        <Link
          href=""
          className="underline me-1
        "
        >
          {" "}
          click here
        </Link>
        or email us at
        <Link href="" className="ms-1 underline">
          support@daily.dev
        </Link>
      </div>
    </div>
  );
}
