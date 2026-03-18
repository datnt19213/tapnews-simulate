"use client"

import { ChevronDown } from 'lucide-react';

import { Accordion } from '@/components/customs';
import { cn } from '@/lib/utils';

const faqData = [
  {
    id: 1,
    title: "What are Cores?",
    content:
      "Cores are digital tokens used within the daily.dev ecosystem to reward valuable contributions, engage with content, and unlock premium features.",
  },
  {
    id: 2,
    title: "What can I do with Cores?",
    content:
      "You can use Cores to tip other developers, highlight your posts, unlock premium features, and participate in the daily.dev community rewards program.",
  },
  {
    id: 3,
    title: "How do I earn Cores?",
    content:
      "You can earn Cores by creating valuable content, receiving tips from other users, participating in community activities, and engaging with the daily.dev platform.",
  },
  {
    id: 4,
    title: "How do I buy Cores?",
    content:
      "You can purchase Cores directly through this page using various payment methods including credit cards and digital wallets.",
  },
  {
    id: 5,
    title: "Do Cores expire?",
    content: "No, Cores do not expire. Once you purchase or earn them, they remain in your account indefinitely.",
  },
]

export function FAQSection() {


  return (
    <div className="max-w-[768px] mx-auto">
      <h2 className="text-xl font-semibold text-center">Frequently asked questions</h2>
      <div className="space-y-2">
        <Accordion 
        items={faqData} title={(item) => item.title} 
        content={(item) => <div className='p-4'>{item.content}</div>} 
        icon={({ selected }) => (
          <ChevronDown className={cn("h-4 w-4 text-black dark:text-white transition-all", selected && "rotate-180")} />
        )}
        triggerClassName='h-[72px] p-4 flex items-center justify-between w-full bg-muted rounded-[12px] border-none' 
        contentClassName='bg-muted overflow-hidden !border-none' 
        className='gap-3 flex flex-col w-full border-none'
        itemClassName='bg-muted rounded-[12px] overflow-hidden border-none'
         />
      </div>
    </div>
  )
}
