import React from 'react';

import Link from 'next/link';

import Image from '@/components/customs/Image';
import { Source } from '@/configs/common';
import { cn } from '@/lib/utils';

interface TableProps {
	title: string;
	items: Source[];
	onShowMore?: () => void;
	onViewAll?: () => void;
	className?: string;
}
const renderItem = (item: Source, index: number) => {
	const baseItemClass =
		"text-sm rounded-none transition-all duration-200 hover:!bg-muted-foreground/10";

	return (
		<li key={item.slug} className="py-1.5 pr-2 !text-[17px]">
			<Link
				href={"/sources/" + item.slug}
				className={cn(
					baseItemClass,
					"flex w-full flex-row items-center rounded-lg px-2 hover:bg-muted !text-[17px]"
				)}
			>
				<span className="inline-flex min-w-14 justify-center text-muted-foreground !text-[17px]">
					{index + 1}
				</span>

				<div className="relative flex flex-row items-center gap-4 min-w-0 flex-shrink !p-2">
					<Image src={item.url} alt={item.name} className="size-8 rounded-full" />
					<div
						// href={"/sources/" + item.username}
						className="flex min-w-0 flex-1 flex-col !ml-2 justify-start items-start"
					>
						<p className="max-w-full shrink truncate text-[12px] font-bold">{item.name}</p>
						<p className="text-[11px] text-muted-foreground">{item.username}</p>
					</div>
				</div>
			</Link>
		</li>
	);
};
const Table = ({title, items, className}: TableProps) => {
	const visibleItems = items.slice(0, 10);

	return (
		<div className={cn("sm:bg-muted sm:rounded-[12px] sm:border p-4 ", className)}>
			<h3 className={cn("flex items-center text-foreground font-bold text-xl mb-2")}>{title}</h3>
			<ol>{visibleItems.map((item, index) => renderItem(item, index))}</ol>
		</div>
	);
};

export default Table;
