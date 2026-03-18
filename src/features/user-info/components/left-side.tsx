"use client"
import React from 'react';

import { FlexLayout } from '@/components/customs';
import { ButtonUnderLine } from '@/components/customs/ButtonCustom';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';

import { PostContent } from './post-content';
import { ReadmeContent } from './readme-content';
import { RepliesContent } from './replies-content';
import { UpvotedContent } from './upvoted-content';

const tabs = [
  {
    label: 'Readme',
    value: 'readme',
    comp: <ReadmeContent />,
  },
  {
    label: 'Posts',
    value: 'posts',
    comp: <PostContent />,
  },
  {
    label: 'Replies',
    value: 'replies',
    comp: <RepliesContent />,
  },
  {
    label: 'Upvoted',
    value: 'upvoted',
    comp: <UpvotedContent />,
  },
]
export const LeftSide = () => {
  const [currentTab, setCurrentTab] = React.useState(tabs[0].value);
  return (
    <FlexLayout className='md:max-w-[678px] w-full border-r border-border'>
      <Tabs defaultValue={tabs[0].value} value={currentTab} onValueChange={setCurrentTab} className="w-full">
        <TabsList className='w-full border-b border-border p-0 border-t-0 flex items-center justify-start overflow-visible border-l-0 border-r-0 bg-transparent rounded-none h-10'>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} asChild >
              <ButtonUnderLine activeClassName='!bottom-0' className='max-w-fit !shadow-none font-semibold text-[15px] ' active={currentTab === tab.value}>{tab.label}</ButtonUnderLine>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} >
            {tab.comp}
          </TabsContent>
        ))}
      </Tabs>
    </FlexLayout>
  )
}
