import React from 'react';

import {
  FeedCard,
  FlexLayout,
} from '@/components/customs';
import {
  CardData,
  cardDataList,
} from '@/configs/common';

export const UpvotedContent = () => {
  return (
    <FlexLayout direction='col' className='w-full gap-6'>
      {
        cardDataList.map((cardData: CardData, i: number) => (
          <FeedCard key={i} cardData={cardData} isPhone={true} isMobile={true} isHorizontal />
        ))
      }
    </FlexLayout>
  )
}
