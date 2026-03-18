import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, EllipsisVertical, ExternalLink, X } from 'lucide-react';
import React from 'react';

interface Props {
    closeFeedModal: () => void;
    showPostNavigation: boolean;
}

const PostNavigation: React.FC<Props> = ({ closeFeedModal, showPostNavigation }) => {
    return (
        <div className={`h-11 rounded-t-[16px] flex-row justify-between items-center gap-2 sticky z-[10] top-0 left-0 w-full border-b  bg-muted px-6 py-4 max-w-full transition-all ${showPostNavigation ? 'flex' : 'hidden'}`}>
            <div className="flex gap-x-2 py-6">
                <Button className="!bg-muted hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                    <ChevronLeft className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="!bg-muted hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
                    <ChevronRight className="size-7" strokeWidth={1.2} />
                </Button>
            </div>
            <div className='gap-2 flex ml-auto flex-row items-center'>
                <Button className="bg-muted text-muted-foreground hover:bg-muted-foreground/10 size-10 rounded-lg !shadow-none">
                    <ExternalLink className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="bg-muted text-muted-foreground hover:bg-muted-foreground/10 size-10 rounded-lg !shadow-none">
                    <EllipsisVertical className="size-7" strokeWidth={1.2} />
                </Button>
                <Button className="bg-muted text-muted-foreground hover:bg-muted-foreground/10 size-10 rounded-lg !shadow-none" onClick={() => closeFeedModal()}>
                    <X className="size-7" strokeWidth={1.2} />
                </Button>
            </div>
        </div>
    );
};

export default PostNavigation;