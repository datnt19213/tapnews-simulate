import { DailyInput, FlexLayout } from '@/components/customs'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils';
import { useNewFolderStore } from '@/store/state/newfolder-modal';
import { BookmarkPlus, ChevronRight, ClockPlus, FileText, Forward, Plus, User, Wallet } from 'lucide-react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

interface Props {
    isMobile: boolean;
}

const SearchBar = ({ isMobile }: Props) => {
    const { open } = useNewFolderStore();
    const pathName = usePathname();
    const isLater = pathName === "/bookmarks/later";
    return (
        <FlexLayout
            direction="row"
            justify="start"
            align="center"
            className="w-full gap-3 col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 2xl:col-span-5 3xl:col-span-6 "
        >
            <FlexLayout direction='col'
                justify='start'
                align='start'
                className='w-full'
            >
                {!isMobile && <span className='align-start text-xl font-bold pb-6'>Bookmarks</span>}
                <div className={cn('flex w-full gap-x-2', isMobile ? "px-4" : "")}>
                    <div className="flex mb-6 h-11 w-full">
                        <DailyInput placeholder="Search bookmarks" className="w-full border rounded-lg bg-background !border-muted-foreground/40 !p-5 text-base" />
                    </div>
                    <Button
                        variant="outline"
                        size="lg"
                        className={cn("!bg-background text-foreground font-bold text-md border !border-foreground !px-3 rounded-lg", isMobile ? "!px-2" : "", isLater ? "hidden" : "")}
                    >
                        <Forward strokeWidth={1.8} className="size-7" /> {!isMobile && <span>Share bookmarks</span>}
                    </Button>
                </div>
                {isMobile &&
                    <ul className="space-y-0 w-full !text-muted-foreground mb-4">
                        <li>
                            <Link href="/bookmarks" className="flex items-center h-10 hover:bg-muted rounded pl-2 justify-between w-full hover:!text-foreground">
                                <div className='flex items-center pl-3'>
                                    <BookmarkPlus className="!size-5 mr-3" /> Quick saves
                                </div>
                                <ChevronRight />
                            </Link>
                        </li>
                        <li>
                            <Link href="/bookmarks/later" className="flex items-center h-10 hover:bg-muted rounded pl-2 justify-between w-full hover:!text-foreground">
                                <div className='flex items-center pl-3'>
                                    <ClockPlus className="!size-5 mr-3" /> Read it later
                                </div>
                                <ChevronRight />
                            </Link>
                        </li>
                        <li>
                            <div
                                className="flex items-center h-10 hover:bg-muted rounded px-4 w-full hover:!text-foreground pl-2"
                                onClick={() => open()}
                            >
                                <div className='pl-3 flex'>
                                    <Plus className="!size-5 bg-muted px-1 !rounded-sm mr-3" />
                                    <span>New folder</span>
                                </div>
                            </div>
                        </li>
                    </ul>
                }
            </FlexLayout>
        </FlexLayout>
    )
}

export default SearchBar