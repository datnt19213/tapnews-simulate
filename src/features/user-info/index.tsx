import React from 'react';

import { FlexLayout } from '@/components/customs';
import PageContainer from '@/providers/page-container';

import { LeftSide } from './components/left-side';
import { RightSide } from './components/right-side';

export const UserInfo = () => {
  return (
    <PageContainer className="w-full !pt-0 md:!pt-16 max-w-[1020px] min-h-screen mx-auto border-l border-r border-border pb-4">
      <FlexLayout className='w-full flex-col-reverse md:flex-row'>
        <LeftSide />
        <RightSide />
      </FlexLayout>
    </PageContainer>
  )
}
