import React from 'react';

import {
  ArrowUp,
  Eye,
} from 'lucide-react';

import {
  DailyInputComplex,
  FlexLayout,
  SelectionsBase,
} from '@/components/customs';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  RadioGroup,
  RadioGroupItem,
} from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

const filter = [
	{
		label: "All time",
		value: "all-time",
	},
	{
		label: "Past 24 hours",
		value: "past-24-hours",
	},
	{
		label: "Past week",
		value: "past-week",
	},
	{
		label: "Past month",
		value: "past-month",
	},
];

const selection = [
  {
    label: "Recommend",
    value: "recommend",
  },
  {
    label: "Date",
    value: "date",
  },
  {
    label: "Upvotes",
    value: "upvotes",
  },
  {
    label: "Downnvotes",
    value: "downvotes",
  },
  {
    label: "Clicks",
    value: "clicks",
  }
]
export const FilterFeed = () => {
	const [value, setValue] = React.useState<string>("all-time");
	return (
		<FlexLayout direction="col" className="gap-4 p-4">
			<FlexLayout direction="col" className="gap-2">
				<h3 className="text-base font-semibold">Set default sorting</h3>
				<span className="text-sm text-muted-foreground">
					Choose how posts are ordered in your feed.
				</span>
        <SelectionsBase items={selection} triggerClassName='shadow-none max-w-[280px] w-full bg-muted' itemClassName={cn(' hover:bg-muted hover:!text-black dark:hover:!text-white')} />
			</FlexLayout>
			<FlexLayout direction="col" className="gap-2">
				<h3 className="text-base font-semibold">Filter by time range</h3>
				<span className="text-sm text-muted-foreground">
					Include only posts published within a specific time range.
				</span>
				<RadioGroup defaultValue="all-member" value={value} onValueChange={setValue}>
					{filter.map((item) => (
						<Label key={item.value} htmlFor={item.value} className="flex items-center space-x-2 cursor-pointer">
							<RadioGroupItem value={item.value} id={item.value} />
							<span className="!text-sm font-medium text-muted-foreground">{item.label}</span>
						</Label>
					))}
				</RadioGroup>
			</FlexLayout>
			<FlexLayout direction="col" className="gap-2 ">
				<h3 className="text-base font-semibold ">Set content thresholds</h3>
				<span className="text-sm text-muted-foreground">
					Define the minimum upvotes or views posts need to appear in your feed.
				</span>
				<FlexLayout className="gap-3">
					<DailyInputComplex
						prefixComp={<ArrowUp className="min-w-5 h-5 text-muted-foreground" />}
						titleInput="Min upvotes"
						className="max-w-[280px] w-full"
						placeholder="No limit"
						id={"min-upvotes"}
					/>
					<DailyInputComplex
						prefixComp={<Eye className="min-w-5 h-5 text-muted-foreground" />}
						titleInput="Min views"
						className="max-w-[280px] w-full"
						placeholder="No limit"
						id={"min-views"}
					/>
				</FlexLayout>
				<Label
					htmlFor="include-post-interacted"
					className="cursor-pointer group w-fit mt-2 flex items-start text-sm font-medium text-black dark:text-white"
				>
					<Checkbox
						id="include-post-interacted"
						className="min-w-5 h-5 border-border accent-primary-foreground group-hover:!bg-primary"
					/>
					<FlexLayout direction="col" className="gap-1">
						<span>Include posts I've interacted with before</span>
					</FlexLayout>
				</Label>
			</FlexLayout>
		</FlexLayout>
	);
};
