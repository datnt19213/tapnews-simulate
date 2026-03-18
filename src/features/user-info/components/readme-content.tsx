import React from 'react';

import { Flame } from 'lucide-react';
import { useParams } from 'next/navigation';

import {
  DailyButton,
  FlexLayout,
  GridLayout,
} from '@/components/customs';
import {
  CalenderGraph,
  Contribution,
} from '@/components/customs/CalenderGraph';
import {
  CardStatusProgressLine,
  CardStstusRectangle,
} from '@/components/customs/CardRaws';

export const ReadmeContent = () => {
	const [showReadmee, setShowReadme] = React.useState(false);
	const [readCount, setReadCount] = React.useState(0);
	const params = useParams();

	const mockData: Contribution[] = Array.from({length: 365}, (_, i) => {
		const date = new Date();
		date.setDate(date.getDate() - i);
		return {
			date: date.toISOString().split("T")[0],
			count: Math.floor(Math.random() * 10),
		};
	});

	return (
		<FlexLayout direction="col" className="w-full gap-6 p-6">
			<FlexLayout direction="col" className="w-full gap-6">
				<p className="text-muted-foreground !text-sm">
					Do you love breaking production? Share with the world what has brought you so far
				</p>
				{!showReadmee && (
					<DailyButton
						onClick={() => setShowReadme(true)}
						className="!bg-black dark:!bg-white !text-white dark:!text-black w-fit !font-semibold !text-base"
					>
						Add readme
					</DailyButton>
				)}
				{showReadmee && "show editor here"}
			</FlexLayout>
			<FlexLayout direction="col" className="w-full gap-6">
				<h1 className="flex items-center gap-2 text-black dark:text-white !font-bold !text-lg">
					<Flame className="text-white bg-pink-500/80 !size-8 p-1 rounded-full" /> Reading streak
				</h1>
				<FlexLayout direction="row" className="gap-3 flex-wrap">
					{Array.from({length: 5}).map((_, i) => (
						<CardStstusRectangle key={i} value={12} label={"Longest streak"} />
					))}
				</FlexLayout>
				<h1 className="flex items-center gap-2 text-black dark:text-white !font-bold !text-lg">
					Top tags by reading days
				</h1>
				<GridLayout
					breakpoints={[
						{minWidth: 0, columns: 1},
						{minWidth: 656, columns: 2},
					]}
					className="gap-x-10 gap-y-3 flex-wrap"
				>
					{Array.from({length: 6}).map((_, i) => (
						<CardStatusProgressLine key={i} percentage={12} name={"#react"} />
					))}
				</GridLayout>
			</FlexLayout>
			<FlexLayout direction="col" className="w-full gap-6">
				<h1 className="flex items-center gap-2 text-black dark:text-white !font-bold !text-lg">
					Posts read in the last year{" "}
					<span className="text-muted-foreground !text-[15px] !font-normal">({readCount})</span>
				</h1>
				<CalenderGraph
					data={mockData}
					className="scrollbar-none"
					showTooltip={true}
          cellGap={3}
          onRender={({summary}) => setReadCount(summary.yearCount)}
          tooltipContainerClassName='-top-10 h-8 !bg-black dark:!bg-white  shadow-md rounded-[8px] p-2 !text-white dark:!text-black'
					renderTooltip={({date, count}) => (
						<div className='flex w-fit !text-sm !font-normal'>
							<strong>{count}</strong>&nbsp;posts on&nbsp;{date}
						</div>
					)}
				/>
			</FlexLayout>
		</FlexLayout>
	);
};
