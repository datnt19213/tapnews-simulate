import { ButtonGroupItem } from '@/components/customs'
import Image from '@/components/customs/Image'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { EllipsisVertical } from 'lucide-react'
import React from 'react'
interface Props {
    section: {
        date: string;
        items: {
            id: number;
            title: string;
            avatar: string;
            image: string;
            readTime: string;
            upvotes: string;
        }[];
    }
    isPhone: boolean;
}
function HistoryCard({ section, isPhone }: Props) {
    return (
        <div className="mb-4 w-full">
            <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide px-4">{section.date}</h2>
            {
                section.items.map((item) => (
                    <div
                        key={item.id}
                        className={"animate-fade duration-800 flex items-center justify-between p-3 px-10 hover:bg-muted w-full transition-all "}
                    >
                        <div className="flex lex-row space-x-3 w-full">
                            <div className='flex !w-3/12 !h-2/12 relative'>
                                <AspectRatio ratio={isPhone ? 1 : 11 / 6} className="mr-3 overflow-hidden relative rounded-lg w-full">
                                    <Image
                                        src={item.image}
                                        alt={item.title || "Card image"}
                                        className="w-full h-full object-cover rounded-lg"
                                    />

                                </AspectRatio>
                                <Avatar className={cn("size-8 absolute top-1/2 -translate-y-1/2 -left-4 !border-4 !border-white z-10", isPhone ? "!size-7" : "")}>
                                    <AvatarImage src={item.avatar}
                                        alt="Tech icon" />
                                </Avatar>

                            </div>
                            <div className={cn('flex flex-row justify-between w-full items-center', isPhone ? "flex-col items-start" : "flex-row")}>
                                <div className="flex-row min-w-0">
                                    <h3 className="text-sm font-medium text-foreground text-clip">{item.title}</h3>
                                    <p className="text-xs text-muted-foreground">
                                        {item.readTime} • {item.upvotes}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <ButtonGroupItem
                                        variant="upvote"
                                        className='!p-0 !size-8'
                                    />
                                    <ButtonGroupItem
                                        variant='downvote'
                                        className='!p-0 !size-8'
                                    >
                                    </ButtonGroupItem>
                                    <Button
                                        variant="default"
                                        size="icon"
                                        className={`hover:bg-muted-foreground/10 bg-transparent text-foreground/80 size-8 shadow-none`}
                                    >
                                        <EllipsisVertical size={16} />
                                    </Button>
                                </div>
                            </div>
                        </div>

                    </div>
                ))
            }
        </div >
    )
}

export default HistoryCard