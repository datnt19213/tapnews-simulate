import { cardDataList } from '@/configs/common'
import { DetailContent } from '@/features/feeds'
import React from 'react'

const page = () => {
    return (
        <DetailContent cardData={cardDataList[0]} detailType={'self'} type='page' />
    )
}

export default page