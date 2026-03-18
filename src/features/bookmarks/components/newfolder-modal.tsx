import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { LucideSparkle, Plus } from 'lucide-react';
import Modal from '@/components/customs/Modal';
import { DailyInput } from '@/components/customs';
import { useNewFolderStore } from '@/store/state/newfolder-modal';
interface Props {
    isPhone: boolean;
}
const NewFolderModal = ({ isPhone }: Props) => {
    const { status, close } = useNewFolderStore()
    const [folderName, setFolderName] = useState('');
    const [selectedIcon, setSelectedIcon] = useState<string>("📁");
    const title =
        <div className='flex items-center gap-x-3 border-b p-4 px-6'>
            <span className='font-bold text-xl'>
                New Folder
            </span>
            <div className='flex text-xs font-bold bg-chart-5/5 text-chart-5 p-[2px] px-2 w-fit items-center rounded-sm'>
                <LucideSparkle strokeWidth={1.5} className="size-3 text-chart-5 mr-1" />
                Plus
            </div>
        </div>

    const icons = [
        { id: 'folder', icon: '📁' },
        { id: 'cat', icon: '🐱' },
        { id: 'leaf', icon: '🍃' },
        { id: 'coffee', icon: '☕' },
        { id: 'fire', icon: '🔥' },
        { id: 'box', icon: '📦' },
        { id: 'gear', icon: '⚙️' },
        { id: 'octopus', icon: '🐙' },
        { id: 'lightbulb', icon: '💡' },
        { id: 'rocket', icon: '🚀' },
        { id: 'lightbulb2', icon: '💡' },
        { id: 'rocket2', icon: '🚀' },
    ];

    return (
        <>
            {!isPhone && <Modal
                isOpen={status}
                onClose={() => close()}
                className=' !max-w-[430px] px-0 gap-y-0 py-0 !rounded-2xl'
                title={title}
            >
                <div className='p-6 w-full'>
                    <span className='font-normal text-sm'>To keep your bookmarks perfectly organized in folders, <a className='underline text-chart-5'>Level Up with Plus</a></span>
                    <div className="my-4">
                        <DailyInput
                            type="text"
                            size='lg'
                            value={folderName}
                            onChange={(e) => setFolderName(e.target.value)}
                            placeholder="Give your folder a name..."
                            className="w-full !py-6 mb-4 !border-muted-foreground rounded-lg bg-muted text-foreground px-4"
                        />
                        <div className="mb-4">
                            <label className="text-lg text-foreground font-bold">Choose an icon</label>
                            <div className="flex flex-wrap gap-2 gap-y-4 mt-2 justify-between">
                                {icons.map((icon) => (
                                    <Button
                                        key={icon.id}
                                        onClick={() => setSelectedIcon(icon.icon)}
                                        className={cn(
                                            'size-12 rounded-lg flex items-center justify-center text-xl hover:bg-muted',
                                            selectedIcon === icon.icon ? 'border !border-chart-2 bg-background' : 'bg-muted-foreground/20'
                                        )}
                                    >
                                        <div className='text-3xl'>
                                            {icon.icon}
                                        </div>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Button className="mt-4 text-center bg-foreground w-full text-base font-bold hover:bg-foreground/85 " size="lg">
                        <LucideSparkle strokeWidth={1.5} className="size-5 text-chart-5" />
                        <span className='!text-background'>Upgrade to Plus</span>
                    </Button>
                </div>
            </Modal>}
        </>
    );
};

export default NewFolderModal;