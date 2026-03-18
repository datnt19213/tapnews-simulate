import { DailyButton, FlexLayout } from '@/components/customs';
import Image from '@/components/customs/Image';
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button';
import { EllipsisVertical, LucideZap } from 'lucide-react'
import React from 'react'
interface CardData {
    type: 'feature' | 'promo' | 'info';
    id: string;
    title?: string;
    description?: string;
    imageUrl?: string;
    tags?: string[];
    timestamp?: string;
    readTime?: string;
    interactions?: number;
    avatar?: string;
    techIcon?: string;
    promoCode?: string;
    discount?: string;
    ctaText?: string;
    isPromoted?: boolean;
    isReport?: boolean;
    squads?: string;
    username?: string;
    fullName?: string,

}
const UserSection = ({ data }: { data: CardData }) => {
    return (
        <FlexLayout
            className="!hidden sm:!flex  !rounded-[16px] bg-background border"
            direction="col"
        >
            <FlexLayout
                direction="row"
                align="center"
                className="flex w-full gap-4 bg-transparent py-4 rounded-lg p-3 cursor-pointer"
            >
                <FlexLayout direction="row" align="center" className="gap-2 w-full">
                    {
                        data.techIcon && <Image src={data.techIcon} className="rounded-full min-w-[40px] max-w-[40px] h-[40px] object-cover" />
                    }
                    <FlexLayout direction="col" className="w-full">
                        <h3 className="text-base font-bold text-black dark:text-white text-[15px] line-clamp-1">{data.squads}</h3>
                        <p className="text-[13px] text-gray-600 dark:text-muted-foreground line-clamp-1">
                            {data.squads}
                        </p>
                    </FlexLayout>
                </FlexLayout>
                <DailyButton className="min-w-fit border border-black dark:border-white !font-bold !text-foreground bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong  !h-8 px-4">
                    Follow
                </DailyButton>
                <Button className='bg-muted text-foreground shadow-none hover:bg-muted size-8 rounded-lg'>
                    <EllipsisVertical className='size-6' strokeWidth={1.2} />
                </Button>
            </FlexLayout>
            <FlexLayout
                direction="row"
                align="center"
                className="flex w-full gap-4 bg-transparent py-4 rounded-lg p-3  cursor-pointer"
            >
                <FlexLayout direction="row" align="center" className="gap-2 w-full">
                    {
                        data.avatar && <Image src={data.avatar} className="rounded-[12px] min-w-[40px] max-w-[40px] h-[40px] object-cover" />
                    }
                    <FlexLayout direction="col" className="w-full">
                        <h3 className="text-base font-bold text-black dark:text-white text-[15px] line-clamp-1">{data.fullName}</h3>
                        <p className="text-[13px] text-gray-600 dark:text-muted-foreground line-clamp-1">
                            {data.username}
                        </p>
                    </FlexLayout>
                </FlexLayout>
                <DailyButton className="min-w-fit border border-black dark:border-white !font-bold !text-foreground bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong  !h-8 px-4">
                    Follow
                </DailyButton>
            </FlexLayout>
        </FlexLayout>
    )
}
export default UserSection