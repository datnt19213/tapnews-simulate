import React from 'react';

import { FlexLayout } from '@/components/customs';
import { CardComments } from '@/components/customs/CardRaws';
import { Separator } from '@/components/ui/separator';

export const RepliesContent = () => {
  return (
    <FlexLayout direction='col' className='w-full gap-0'>
      {
        Array.from({length: 10}, (_, i) => (
          <><CardComments key={i} title={'Motion Highlights: Rive Special'} username={'Jonh Smith'} handle={'john1234'} modifiedTime={'1w'} likes={10} avatarSrc={'https://picsum.photos/200/300'} avatarFallback={'https://picsum.photos/200/300'} commentText={'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}  />
          {i !== 9 && <Separator className='h-1 border-border' />}
          </>
        ))
      }
    </FlexLayout>
  )
}
