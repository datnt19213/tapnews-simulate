import React from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Facebook, MessageCircleCode, Plus, Twitter } from 'lucide-react';
import Image from '@/components/customs/Image';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const Recommend = () => {
  return (
    <div className="bg-backg rounded-[16px] p-3 border shadow-none">
      <p className="text-muted-foreground text-sm mb-4 text-[15px]">Would you recommend this post?</p>
      <div className="grid grid-cols-4 gap-2 gap-y-4">
        <div className='flex w-16 flex-col items-center'>
          <Button variant="ghost" className="size-10 rounded-xl !p-0 hover:!bg-muted  text-muted-foreground hover:!text-foreground">
            <Copy className="!size-6 h-7 w-7" />
          </Button>
          <span className='mt-1.5 max-w-16 text-[12px] text-center'>Copy link</span>
        </div>
        <div className='flex w-16 flex-col items-center'>
          <Button variant="ghost" className="size-10 rounded-xl !p-0 hover:!bg-muted text-muted-foreground hover:!text-foreground">
            <MessageCircleCode className="!size-6 h-7 w-7" />
          </Button>
          <span className='mt-1.5 max-w-16 text-[12px] text-center'>WhatsApp</span>
        </div>
        <div className='flex w-16 flex-col items-center'>
          <Button variant="ghost" className="size-10 rounded-xl !p-0 hover:!bg-muted text-muted-foreground hover:!text-foreground">
            <Facebook className="!size-6 h-7 w-7" />
          </Button>
          <span className='mt-1.5 max-w-16 text-[12px] text-center'>Facebook</span>
        </div>
        <div className='flex w-16 flex-col items-center'>
          <Button variant="ghost" className="size-10 rounded-xl !p-0 hover:!bg-muted text-muted-foreground hover:!text-foreground">
            <Twitter className="!size-6 h-7 w-7 " />
          </Button>
          <span className='mt-1.5 max-w-16 text-[12px] text-center'>Twitter</span>
        </div>
        <div className='flex w-16 flex-col items-center'>
          <Button variant="ghost" className="size-10 bg-primary !text-background hover:!bg-primary/80 rounded-full !p-0">
            <Plus className="!size-6 h-7 w-7 text-background hover:!text-foreground">+</Plus>
          </Button>
          <span className='mt-1.5 max-w-16 text-[12px] text-center'>New Squad</span>
        </div>
      </div>
    </div >
  );
};

export default Recommend;