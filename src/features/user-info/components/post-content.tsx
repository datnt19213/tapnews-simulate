import React from 'react';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';

export const PostContent = () => {
  return (
    <FlexLayout direction='col' className='w-full gap-6 p-6'>
      <p className='text-center text-muted-foreground'>Hardest part of being a developer? Where do we start – it’s everything. Go on, share with us your best rant.</p>
      <DailyButton className='mx-auto !font-semibold !text-base' >New Post</DailyButton>
    </FlexLayout>
  )
}
