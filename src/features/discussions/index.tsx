import React from 'react';

import { FlexLayout } from '@/components/customs';
import { CardComments } from '@/components/customs/CardRaws';
import { Separator } from '@/components/ui/separator';
import PageContainer from '@/providers/page-container';

export const Discussions = () => {
  return (
    <PageContainer className='w-full h-full flex flex-col gap-4 max-w-[678px] min-h-screen mx-auto'>
      <FlexLayout direction='col' className='w-full gap-0 border-l border-r border-border'>
      {
        Array.from({length: 10}, (_, i) => (
          <><CardComments containerClassName='hover:bg-muted transition-colors cursor-pointer w-full' key={i} title={'Motion Highlights: Rive Special'} username={'Jonh Smith'} handle={'john1234'} modifiedTime={'1w'} likes={10} avatarSrc={'https://picsum.photos/200/300'} avatarFallback={'https://picsum.photos/200/300'} commentText={'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'}  />
          {i !== 9 && <Separator className='h-1 border-border' />}
          </>
        ))
      }
    </FlexLayout>
    </PageContainer>
  )
}
