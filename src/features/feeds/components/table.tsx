import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AlignLeft, ChevronRight } from 'lucide-react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

interface TableItem {
    title: string;
    comments?: number;
    hot?: boolean;
    reads?: number;
    source?: string;
    avatar?: string;
    upVotes?: number;
}

interface TableProps {
    title: string;
    items: TableItem[];
    type: 'toc' | 'mightLike' | 'best' | 'morePosts';
    onShowMore?: () => void;
    onViewAll?: () => void;
}

const Table = ({ title, items, type, onShowMore, onViewAll }: TableProps) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const visibleItems = isExpanded ? items : items.slice(0, 3); // Hiển thị tối đa 3 item nếu không expand

    const renderItem = (item: TableItem, index: number) => {
        const baseItemClass = 'text-sm p-2 rounded-none transition-all duration-200 hover:!bg-muted-foreground/10';

        switch (type) {
            case 'toc':
                return (
                    <div
                        key={index}
                        className={cn(
                            baseItemClass,
                            'text-foreground bg-background hover:bg-muted cursor-pointer flex-1 truncate px-4 !py-2 text-[15px]'
                        )}
                    >
                        {item.title}
                    </div>
                );
            case 'mightLike':
                return (
                    <Link
                        href={`/post/${item.title}`}
                        key={index}
                        className={cn(
                            baseItemClass,
                            "group relative flex items-start py-2 pl-4 pr-2 bg-background hover:bg-muted cursor-pointer"
                        )}
                    >
                        {item.avatar && (
                            <Avatar className="w-7 h-7 rounded-full mt-1 relative overflow-hidden">
                                <AvatarImage src={item.avatar} className="size-7" />
                            </Avatar>
                        )}

                        <div className="flex flex-col ml-3 mr-2 flex-1">
                            <div className='text-[15px]'>
                                {item.title}

                            </div>
                            {item.hot == true ?
                                <div className='flex items-center gap-2 text-muted-foreground text-[13px]'>
                                    {item.hot && (
                                        <span className="bg-red-500 text-white text-xs px-1 rounded">HOT</span>
                                    )}
                                    {item.reads && <span className="text-xs">{item.reads} devs read it last hour</span>}
                                </div> :
                                <div className='flex items-center gap-x-1 text-muted-foreground text-[13px]'>
                                    {item.upVotes && <span className="text-[13px]">{item.upVotes} upvotes </span>}
                                    {item.comments && <span className="text-[13px]">• {item.comments} comments</span>}
                                </div>
                            }
                        </div>
                    </Link>
                );
            case 'best':
                return (
                    <Link
                        href={`/post/${item.title}`}
                        key={index}
                        className={cn(
                            baseItemClass,
                            "group relative flex items-start py-2 pl-4 pr-2 bg-background hover:bg-muted cursor-pointer"
                        )}
                    >
                        <div className="flex flex-col flex-1 text-[15px]">
                            <div className='line-clamp-2'>
                                {item.title}

                            </div>
                            <div className='flex items-center gap-x-1 text-muted-foreground'>
                                {item.comments && <span className="text-[13px]">{item.comments} comments</span>}
                            </div>
                        </div>
                    </Link>
                );
            case 'morePosts':
                return (
                    <div
                        key={index}
                        className={cn(
                            baseItemClass,
                            'text-foreground bg-background hover:bg-muted text-[15px] cursor-pointer px-4 flex items-center'
                        )}
                    >
                        {item.title}

                    </div>
                );
            default:
                return null;
        }
    };

    const handleToggle = () => {
        if (onShowMore) onShowMore();
        setIsExpanded(!isExpanded);
    };

    return (
        <div className={cn("bg-background rounded-[16px] border border-foreground/10 ", type === 'toc' ? "pb-3" : "")}>
            <h3 className={cn("flex items-center py-3 px-4 text-muted-foreground border-b font-semibold ", type === 'toc' ? "mb-3" : "")}>
                {type === 'toc' && <AlignLeft className='size-5 mr-2' />}
                {title}
            </h3>
            {visibleItems.map((item, index) => renderItem(item, index))}
            {type === 'morePosts' && items.length > 0 && (
                <div className='!border-t text-[15px]'>
                    <Button
                        variant="ghost"
                        className="!text-[15px] justify-center font-bold h-8 !px-3 !pr-1 rounded-10 bg-background hover:!bg-muted text-muted-foreground hover:text-foreground my-2 ml-2 self-start"
                        onClick={onViewAll}
                    >
                        Show more<ChevronRight className="size-6" />
                    </Button>
                </div>
            )}
            {type === 'mightLike' && items.length > 0 && (
                <div className='!border-t text-[15px]'>
                    <Button
                        variant="ghost"
                        className="!text-[15px] justify-center font-bold h-8 !px-3 !pr-1 rounded-10 bg-background hover:!bg-muted text-muted-foreground hover:text-foreground my-2 ml-2 self-start"
                        onClick={onViewAll}
                    >
                        View all<ChevronRight className="size-6" />
                    </Button>
                </div>
            )}
            {type === 'best' && items.length > 0 && (
                <div className='border-t '>
                    <Button
                        variant="ghost"
                        className="!text-[15px] justify-center font-bold h-8  !px-3 !pr-1 rounded-10 bg-background hover:!bg-muted text-muted-foreground hover:text-foreground my-2 ml-2 self-start"
                        onClick={onViewAll}
                    >
                        I'm feeling lucky<ChevronRight className="size-6" />
                    </Button>
                </div>
            )}
        </div>
    );
};


export default Table;