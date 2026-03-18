'use client';
import PageContainer from '@/providers/page-container';
import React from 'react';
import { Bookmark, Share2, ArrowUp, ArrowBigUp, ArrowBigDown, EllipsisVertical } from 'lucide-react';
import { ButtonGroupItem, DailyInput, FlexLayout } from '@/components/customs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import Image from '@/components/customs/Image';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import HistoryCard from './components/historycard';
import { useIsMobile } from '@/hooks/common/useMobile';
import HeaderMobile from '../common/header-mobile';

const HistoryPage = () => {
    const historyItems = [
        {
            date: 'Today',
            items: [
                { id: 1, title: 'daily dev now powered by Claude Sonnet 4i', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '4m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '447 upvotes' },
                { id: 2, title: 'My Favourite Tech Stack for 2025', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '5m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '80 upvotes' },
                { id: 3, title: "It's time to move to Linux", image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '10m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '150 upvotes' },
            ],
        },
        {
            date: 'Yesterday',
            items: [
                { id: 4, title: 'Next.js Full-Stack SaaS Starter Kit - Free & Open Source', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '6m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '42 upvotes' },
            ],
        },
        {
            date: 'Sat, Jun 7',
            items: [
                { id: 5, title: 'Overqualified or just uncomfortable for others?', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '15m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '35 upvotes' },
                { id: 6, title: 'Ultimate Web Development Resources', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '10m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '116 upvotes' },
            ],
        },
        {
            date: 'Fri, Jun 6',
            items: [
                { id: 7, title: 'New Awards just dropped', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '12m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '70 upvotes' },
                { id: 8, title: 'How to Create a User-Friendly User Interface: A Beginner’s Guide', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '8m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '1 upvote' },
            ],
        },
        {
            date: 'Thu, Jun 5',
            items: [
                { id: 9, title: 'Performance and Stress Testing in Node.js', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '6m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '214 upvotes' },
                { id: 10, title: 'Building a Modern Portfolio', image: 'https://media.daily.dev/image/upload/s--KKvr2G0L--/f_auto/v1749043837/posts/UrrHDlv48?_a=BAMClqUq0', readTime: '4m read time', avatar: 'https://media.daily.dev/image/upload/s--vJBHs0AN--/f_auto/v1725372436/squads/33f80cec-bf85-40a3-b3e1-c34718b1b7d7', upvotes: '80 upvotes' },
            ],
        },
    ];
    const isPhone = useIsMobile(656);
    return (
        <PageContainer>
            <FlexLayout
                direction="col"
                align="stretch"
                justify="start"
                className="w-full relative pt-4 md:pt-6 gap-0 pb-6  max-w-4xl mx-auto bg-background text-foreground border-x shadow-md rounded-none"
            >
                <div className="mb-4 w-full px-4">
                    <DailyInput placeholder="Search reading history" className="w-full p-2 border rounded-xl bg-background !border-foreground/10 px-5 !py-6" />
                </div>
                {historyItems.map((section, index) => (
                    <HistoryCard key={index} section={section} isPhone={isPhone} />
                ))}
            </FlexLayout>
        </PageContainer>
    );
};

export default HistoryPage;