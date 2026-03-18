import * as React from 'react';

import { X } from 'lucide-react';

import {
  Avatar,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

import { CardConfigProps } from './FeedCard';

interface CardData {
    type: "feature" | "promo" | "info";
    id: string; // Added id field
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
    squads?: string;
}

function FeedReportHeader({ cardData, setIsReport }: { cardData: CardData, setIsReport: React.Dispatch<React.SetStateAction<boolean>> }) {
    return (
        <CardHeader className="w-full flex flex-row items-center justify-between px-4">
            <div className="flex flex-col w-full ">
                <div className="flex justify-between w-full">
                    <div className="line-clamp-1 text-lg font-bold">
                        Don't show me post from {cardData.squads}
                    </div>
                    <div>
                        <Button size="icon" className="size-8 hover:!bg-foreground/10 text-foreground/70" variant="ghost" onClick={() => setIsReport(false)}>
                            <X strokeWidth={3} />
                        </Button>
                    </div>
                </div>
                <div className="text-sm font-light">
                    Pick all topics you are not interested to see on your feed
                </div>
            </div>
        </CardHeader>
    )
}

function FeedReportBody({ cardData }: { cardData: CardData }) {
    const { tags, squads, techIcon } = cardData
    return (
        <CardContent className="w-full px-3 mt-5">
            {tags && tags.length > 0 && (
                <div className="flex flex-wrap gap-2 w-full items-center mb-5 ">
                    <Button
                        variant="ghost"
                        className="text-base font-bold !rounded-sm text-foreground/70 !bg-foreground/5 px-3 py-1 whitespace-nowrap"

                    >
                        <Avatar className="size-6">
                            <AvatarImage
                                src={techIcon}
                                alt="Avatar"
                                className="rounded-sm object-cover aspect-square"
                            />
                        </Avatar>{squads}
                    </Button>
                    {tags.map((tag, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            className="text-base font-bold !rounded-sm text-foreground/70 !bg-foreground/5 px-3 py-1 whitespace-nowrap hover:text-foreground"
                        >
                            {tag.toLocaleLowerCase()}
                        </Button>
                    ))}
                </div>
            )
            }
        </CardContent>
    )
}

function FeedReportFooter() {
    const active = false
    return (
        <CardFooter className="border-t !p-3 !pb-0">
            <div className="flex justify-end w-full gap-x-2">
                <Button
                    size="lg"
                    variant="ghost"
                    className="h-10 px-4 font-bold text-base text-foreground/70 hover:!bg-foreground/8 hover:!text-foreground"
                >
                    Report
                </Button>
                <Button
                    size="lg"
                    disabled={!active}
                    className={cn(
                        "h-10 px-5 font-bold text-base ",
                        !active ? "text-background" : "text-foreground"
                    )}
                >
                    Block
                </Button>
            </div>
        </CardFooter>
    );
}

function FeedCardReport({ cardData, setIsReport, config }: { cardData: CardData, setIsReport: React.Dispatch<React.SetStateAction<boolean>>, config: CardConfigProps }) {
    return (
        <Card
            className={cn("w-full max-h-[272px] h-full md:max-h-fit overflow-hidden animate-fade-up lg:max-w-xs md:max-w-sm bg-background rounded-xl shadow-md transition-all hover:border-foreground/40 hover:shadow-xl py-3 gap-2 group relative", config.isHorizontal && "!max-w-full")}
        >
            <div className="flex flex-col justify-between h-full">
                <div>
                    <FeedReportHeader cardData={cardData} setIsReport={setIsReport} />
                    <FeedReportBody cardData={cardData} />
                </div>
                <div>
                    <FeedReportFooter />
                </div>
            </div>
        </Card>
    )
}

export { FeedCardReport, FeedReportBody, FeedReportFooter, FeedReportHeader };