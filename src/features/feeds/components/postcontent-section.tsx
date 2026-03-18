import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { FileInput, Loader, ChevronDown, Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PostContent } from '../../user-info/components/post-content';
interface Props {
    content: string
    tags?: string[]
    type: 'self' | 'share' | 'video'
}
const ContentSection: React.FC<Props> = ({ content, tags, type }) => {
    const [active, setActive] = React.useState<string>("tldr");
    const [isShowmore, setIsShowmore] = useState<boolean>(false);
    const [showMore, setShowMore] = React.useState<boolean>(false);
    const [splited, setSplited] = useState<string>(content);

    const handleSwitch = (type: string) => {
        setActive(type);
    };

    const toggleShowMore = () => {
        setShowMore(!showMore);
    };
    const toggleShowMoreContent = () => {
        setIsShowmore(!isShowmore);
    };
    const WORD_LIMIT = 46;

    useEffect(() => {
        const words = content.split(' ');
        if (words.length > WORD_LIMIT && !isShowmore) {
            setSplited(words.slice(0, WORD_LIMIT).join(' '));
        } else {
            setSplited(content);
        }
    }, [isShowmore]);

    return (
        <div className=' flex flex-col mx-4 !gap-y-3 mb-6'>
            <div className="flex flex-wrap gap-1 gap-y-2 max-w-full">
                <Button
                    className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                        active === "tldr" ? "bg-primary text-background hover:!shadow-lg hover:bg-primary" : "")}
                    onClick={() => handleSwitch("tldr")}
                >
                    <FileInput className={cn("size-5 mr-[1px]", active !== "tldr" ? "!text-primary" : "")} strokeWidth={2.5} />
                    TLDR
                </Button>
                <Button
                    className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                        active === "remove" ? "bg-chart-5 text-background hover:!shadow-lg hover:bg-chart-5" : "")}
                    onClick={() => handleSwitch("remove")}
                >
                    <Loader className={cn("size-5 mr-[1px]", active !== "remove" ? "!text-chart-5" : "")} strokeWidth={2.5} />
                    Remove fluff
                </Button>
                <Button
                    className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                        active === "simplify" ? "bg-chart-2 text-black hover:!shadow-lg hover:bg-chart-2" : "")}
                    onClick={() => handleSwitch("simplify")}
                >
                    <Loader className={cn("size-5 mr-[1px]", active !== "simplify" ? "!text-chart-2" : "")} strokeWidth={2.5} />
                    Simplify it
                </Button>
                <Button
                    className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                        active === "challenge" ? "bg-chart-3 text-black hover:!shadow-lg hover:bg-chart-3" : "")}
                    onClick={() => handleSwitch("challenge")}
                >
                    <Loader className={cn("size-5 mr-[1px]", active !== "challenge" ? "!text-chart-3" : "")} strokeWidth={2.5} />
                    Challenge this
                </Button>
                {showMore && (
                    <>
                        <Button
                            className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                                active === "practical" ? "bg-[#bdf849] text-black hover:!shadow-lg hover:bg-[#bdf849]" : "")}
                            onClick={() => handleSwitch("practical")}
                        >
                            <Loader className={cn("size-5 mr-[1px]", active !== "practical" ? "!text-[#bdf849]" : "")} strokeWidth={2.5} />
                            Practical examples
                        </Button>
                        <Button
                            className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                                active === "actionable" ? "bg-[#427ef7] text-background hover:!shadow-lg hover:bg-[#427ef7]" : "")}
                            onClick={() => handleSwitch("actionable")}
                        >
                            <Loader className={cn("size-5 mr-[1px]", active !== "actionable" ? "!text-[#427ef7]" : "")} strokeWidth={2.5} />
                            Actionable steps
                        </Button>
                        <Button
                            className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                                active === "skills" ? "bg-primary text-white hover:!shadow-lg hover:bg-primary" : "")}
                            onClick={() => handleSwitch("skills")}
                        >
                            <Loader className={cn("size-5 mr-[1px]", active !== "skills" ? "!text-primary" : "")} strokeWidth={2.5} />
                            Skills needed
                        </Button>
                        <Button
                            className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                                active === "compare" ? "bg-chart-4 text-black hover:!shadow-lg hover:bg-chart-4" : "")}
                            onClick={() => handleSwitch("compare")}
                        >
                            <Loader className={cn("size-5 mr-[1px]", active !== "compare" ? "!text-chart-4" : "")} strokeWidth={2.5} />
                            Compare alternatives
                        </Button>
                        <Button
                            className={cn('rounded-sm h-6 font-bold !px-2 text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0',
                                active === "custom" ? "bg-[#f33163] text-background hover:!shadow-lg hover:bg-[#f33163]" : "")}
                            onClick={() => handleSwitch("custom")}
                        >
                            <Pencil className={cn("size-5 mr-[1px]", active !== "custom" ? "!text-[#f33163]" : "")} strokeWidth={2.5} />
                            Custom prompt
                        </Button>
                    </>
                )}
                {!showMore && <Button
                    className={cn('rounded-sm h-6 font-bold text-base bg-background text-muted-foreground border border-foreground/30 hover:bg-muted gap-x-0 !px-0 !pl-2',
                        'flex items-center gap-1')}
                    onClick={toggleShowMore}
                >
                    {'5+ More'}
                    <ChevronDown className="size-5" strokeWidth={2.5} />
                </Button>}
            </div>
            <div className="relative">
                <span className='text-[17px] text-foreground/75'>
                    {splited}
                    <span
                        className="text-blue-500 hover:underline p-0 h-auto inline ml-1 cursor-pointer"

                        onClick={toggleShowMoreContent}
                    >
                        {isShowmore ? "Show less" : "Show more"}
                    </span>
                </span>
            </div>
            {type == "self" && <>
                {tags && tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {tags.map((tag, index) => (
                            <Button
                                key={index}
                                variant="outline"
                                className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground/30 dark:border-foreground px-2 py-0 whitespace-nowrap"
                                disabled
                            >
                                #{tag.toLocaleLowerCase()}
                            </Button>
                        ))}

                    </div>
                )}</>}
        </div>
    );
};

export default ContentSection;