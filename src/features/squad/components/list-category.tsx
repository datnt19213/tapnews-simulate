"use client";
import React from 'react';

import { ChevronRight } from 'lucide-react';
import {
  usePathname,
  useRouter,
} from 'next/navigation';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';
import { ButtonUnderLine } from '@/components/customs/ButtonCustom';
import { Button } from '@/components/ui/button';
import { useHorizontalScroll } from '@/hooks/common/useScrollHorizonal';
import { cn } from '@/lib/utils';

interface ListCategoryProps {
	items: {title: string; url: string}[];
}
export const ListCategory: React.FC<ListCategoryProps> = ({items}) => {
	const router = useRouter();
	const pathName = usePathname();
	const {containerRef, scroll} = useHorizontalScroll();
	function navigationFunc(url: string): void {
		router.push(`/find-squads/${url}`);
	}

	const [showChevron, setShowChevron] = React.useState(false);

	React.useEffect(() => {
		const element = containerRef.current;
		if (!element) return;

		const checkScroll = () => {
			setShowChevron(element.scrollWidth > element.clientWidth);
		};

		checkScroll();
		window.addEventListener("resize", checkScroll);

		return () => window.removeEventListener("resize", checkScroll);
	}, []);

	return (
		<FlexLayout align='center' className="w-full gap-12 min-h-14">
			<FlexLayout align='center' className="w-full md:w-[calc(100%-200px)] gap-2 h-full">
				<FlexLayout ref={containerRef} align="center" className="overflow-x-scroll h-full w-full scrollbar-none relative gap-2">
					{items.map((item) => (
						<ButtonUnderLine
							key={item.title}
							className={cn(
								"bg-transparent relative !text-[15px] font-semibold border-none !h-8 !shadow-none flex items-center flex-nowrap !w-fit hover:!bg-black/5 dark:!hover:bg-white/10", pathName.includes(item.url) && "text-black dark:text-white bg-black/5 dark:bg-white/10",
							)}
							active={pathName.includes(item.url)}
							onClick={() => navigationFunc(item.url)}
						>
							{item.title}
						</ButtonUnderLine>
					))}
				</FlexLayout>
				{showChevron && (
					<Button size={"icon"} variant={"ghost"} className='hover:bg-muted dark:hover:bg-white/10 hidden md:flex rounded-[6px] p-0.5 size-fit' onClick={() => scroll("right")}>
						<ChevronRight className="size-4 text-gray-500" />
					</Button>
				)}
			</FlexLayout>
			<DailyButton
				className="bg-transparent !hidden md:!flex border border-black text-[15px] font-semibold !text-black dark:!text-white dark:border-white items-center flex-wrap h-10 min-w-[124px] hover:bg-white/10 rounded-md px-4 py-2 ml-auto hover:shadow-down-dark transition-all"
				onClick={() => navigationFunc("new")}
			>
				New Squad
			</DailyButton>
		</FlexLayout>
	);
};
