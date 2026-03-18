import React from 'react';

import { Tag } from '@/configs/full_tag_data';
import { cn } from '@/lib/utils';

interface TableProps {
  title: string;
  items: Tag[];
  onShowMore?: () => void;
  onViewAll?: () => void;
  className?: string;
}
const renderItem = (item: Tag, index: number) => {
  const baseItemClass =
    "text-sm rounded-none transition-all duration-200 hover:!bg-muted-foreground/10";

  return (
    <li key={item.slug} className="py-1.5 pr-2 !text-[17px]">
      <a
        
        className={cn(
          baseItemClass,
          "flex w-full flex-row items-center rounded-lg px-2 hover:bg-muted !text-[17px] h-[22px]"
        )}
      >
        <span className="inline-flex min-w-14 justify-center text-muted-foreground !text-[17px]">
          {index + 1}
        </span>
        <p className="pl-4">{item.name}</p>
      </a>
    </li>
  );
};
const Table = ({ title, items, className }: TableProps) => {
  const visibleItems = items.slice(0, 10); // Hiển thị tối đa 3 item nếu không expand

  return (
    <div className={cn("bg-muted sm:rounded-[16px] sm:border p-4 ", className)}>
      <h3
        className={cn(
          "flex items-center text-foreground font-bold text-xl mb-2"
        )}
      >
        {title}
      </h3>
      <ol>{visibleItems.map((item, index) => renderItem(item, index))}</ol>
    </div>
  );
};

export default Table;
