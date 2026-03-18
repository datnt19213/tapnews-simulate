import React from 'react';

import {
  Atom,
  ChevronLeft,
} from 'lucide-react';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';
import Image from '@/components/customs/Image';
import { Button } from '@/components/ui/button';
import PageContainer from '@/providers/page-container';

import {
  SquadDetail,
  SquadModerate,
  SquadType,
} from './components/new-squad-blocks';

export const NewSquad = () => {
  return (
    <PageContainer className="w-full !pt-0 md:!pt-16 max-w-[678px] min-h-screen mx-auto border-l border-r border-border pb-4">
      <FlexLayout direction='row' align='center' justify='between' className='w-full h-14 px-4'>
        <Button className='!w-10 h-10 sm:!w-fit rounded-[10px] shadow-none p-1 flex items-center justify-center bg-transparent hover:bg-black/5 dark:hover:bg-white/5'>
          <ChevronLeft strokeWidth={1.5} className='size-7 text-black/80 dark:text-white sm:hidden' />
          <span className='hidden sm:inline font-medium !text-base text-muted-foreground'>Cancel</span>
        </Button>
        <DailyButton className='!bg-primary/20 hover:!bg-primary/20 !h-10 !font-semibold !text-base !text-gray-500'>
          Create Squad
        </DailyButton>
      </FlexLayout>
      <FlexLayout className='flex-col-reverse sm:flex-row w-full mt-3 gap-5 sm:gap-0'>
        <FlexLayout className='flex-col w-full sm:w-3/5 gap-4 p-5'>
          <FlexLayout className='text-3xl font-bold text-black dark:text-white gap-1'><Atom size={32} className='text-black dark:text-white' /> Create a Squad</FlexLayout>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Create a group where you can learn and interact privately with other developers around topics that matter to you
          </p>
        </FlexLayout>
        <Image
          src="https://media.daily.dev/image/upload/s--POqnH7nQ--/f_auto/v1722253758/Create_new_Squad_xe4jvz"
          alt="Avatar Grid"
          
          className="w-full sm:w-2/5 max-h-[243px]"
        />
      </FlexLayout>
      <SquadDetail />
      <SquadType />
      <SquadModerate />
    </PageContainer>
  )
}


