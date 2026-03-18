import React, {
  useEffect,
  useMemo,
} from 'react';

import clsx from 'clsx';

import { cn } from '@/lib/utils';

export type Contribution = {
	date: string;
	count: number;
};

export type CalenderGraphProps = {
	data: Contribution[];
	startDate?: string;
	endDate?: string;
	maxCount?: number;
	weekStartDay?: number;
	className?: string;
	cellGap?: number;
	showTooltip?: boolean;
	tooltipContainerClassName?: string;
	renderTooltip?: (info: {date: string; count: number; level: number}) => React.ReactNode;
	renderCell?: (info: {date: string; count: number; level: number}) => React.ReactNode;
	showMonthLabels?: boolean;
	showWeekdayLabels?: boolean;
	showColorLegend?: boolean;
	colorSchemaLevel?: [string, string, string, string, string];
	onRender?: ({
		summary,
	}: {
		summary: {yearCount: number; monthCount: number; dayCount: number; weekCount: number};
	}) => void;
};

const getDateArray = (start: Date, end: Date) => {
	const arr = [];
	let current = new Date(start);
	while (current <= end) {
		arr.push(new Date(current));
		current.setDate(current.getDate() + 1);
	}
	return arr;
};

const getWeekIndex = (date: Date, weekStart: number) => (date.getDay() + 7 - weekStart) % 7;

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const CalenderGraph: React.FC<CalenderGraphProps> = ({
	data,
	startDate,
	endDate,
	maxCount,
	weekStartDay = 0,
	className,
	cellGap = 5,
	showTooltip = true,
	showColorLegend = true,
	tooltipContainerClassName,
	onRender,
	renderTooltip,
	renderCell,
	showMonthLabels = true,
	showWeekdayLabels = true,
	colorSchemaLevel = ["#f1f1f1", "#d4d4d4", "#aaaaaa", "#5b5b5b", "#282828"],
}) => {
	const now = new Date();
	const start = useMemo(
		() => new Date(startDate || new Date(now.getFullYear() - 1, now.getMonth(), now.getDate())),
		[startDate]
	);
	const end = useMemo(() => new Date(endDate || now), [endDate]);

	const dateArray = useMemo(() => getDateArray(start, end), [start, end]);
	const dataMap = useMemo(() => new Map(data.map((d) => [d.date, d.count])), [data]);
	const max = useMemo(() => maxCount ?? Math.max(...data.map((d) => d.count), 1), [data, maxCount]);

	const weeks = useMemo(() => {
		const result: Date[][] = [];
		let currentWeek: Date[] = [];
		for (const date of dateArray) {
			if (getWeekIndex(date, weekStartDay) === 0 && currentWeek.length) {
				result.push(currentWeek);
				currentWeek = [];
			}
			currentWeek.push(date);
		}
		if (currentWeek.length) result.push(currentWeek);
		return result;
	}, [dateArray, weekStartDay]);

	const getColorLevel = (count: number) => {
		if (count === 0) return 0;
		if (count >= max) return 4;
		return Math.ceil((count / max) * 4);
	};
	const summary = useMemo(() => {
		let yearCount = 0;
		let monthCount = 0;
		let dayCount = 0;
		let weekCount = 0;

		data.forEach(({date, count}) => {
			const dateObj = new Date(date);
			const today = new Date();

			if (dateObj.getFullYear() === today.getFullYear()) {
				yearCount += count;
			}

			if (
				dateObj.getMonth() === today.getMonth() &&
				dateObj.getFullYear() === today.getFullYear()
			) {
				monthCount += count;
			}

			if (dateObj.toDateString() === today.toDateString()) {
				dayCount += count;
			}

			const weekDiff = Math.floor(
				(today.getTime() - dateObj.getTime()) / (1000 * 60 * 60 * 24 * 7)
			);
			if (weekDiff === 0) {
				weekCount += count;
			}
		});

		return {yearCount, monthCount, dayCount, weekCount};
	}, [data]);

	useEffect(() => {
		if (onRender) {
			onRender({summary});
		}
	}, []);

	return (
		<div className="flex flex-col w-full">
			<div className={clsx("overflow-x-auto w-full pt-6", className)}>
				<div className="flex gap-1">
					{/* Weekday Labels */}
					{showWeekdayLabels && (
						<div className="flex flex-col gap-1 mt-5 text-xs text-gray-500">
							{Array.from({length: 7}).map((_, i) => (
								<div key={i} className="w-6 h-3 text-[10px] leading-3">
									{dayLabels[(i + weekStartDay) % 7]}
								</div>
							))}
						</div>
					)}

					{/* Graph Weeks */}
					<div className="flex flex-col">
						{/* Month Labels */}
						{showMonthLabels && (
							<div className="flex text-[10px] text-gray-500 mb-1 ml-[2px]">
								{weeks.map((week, i) => {
									const firstDate = week[0];
									const showLabel = firstDate.getDate() <= 7;
									return (
										<div key={i} className="w-3 text-center mr-[4px]">
											{showLabel ? firstDate.toLocaleString("default", {month: "short"}) : ""}
										</div>
									);
								})}
							</div>
						)}

						{/* Week columns */}
						<div
							style={{
								gap: `${cellGap}px`,
							}}
							className="flex"
						>
							{weeks.map((week, i) => (
								<div
									style={{
										gap: `${cellGap}px`,
									}}
									key={i}
									className="flex flex-col"
								>
									{Array.from({length: 7}).map((_, dayIndex) => {
										const date = week.find((d) => getWeekIndex(d, weekStartDay) === dayIndex);
										if (!date) return <div key={dayIndex} className="w-3 h-3" />;
										const dateStr = date.toISOString().split("T")[0];
										const count = dataMap.get(dateStr) || 0;
										const level = getColorLevel(count);
										const defaultCell = (
											<div
												title={
													showTooltip && !renderTooltip
														? `${count} contributions on ${dateStr}`
														: undefined
												}
												style={{
													backgroundColor: colorSchemaLevel[level],
												}}
												className={clsx(
													"w-2.5 h-2.5 relative group rounded-[3px] transition-all duration-150",
													colorSchemaLevel[level]
												)}
											>
												{showTooltip && renderTooltip && (
													<div
														className={cn(
															"absolute z-10 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded shadow-lg -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap",
															tooltipContainerClassName
														)}
													>
														{renderTooltip({date: dateStr, count, level})}
													</div>
												)}
											</div>
										);

										return (
											<div key={dayIndex}>
												{renderCell ? renderCell({date: dateStr, count, level}) : defaultCell}
											</div>
										);
									})}
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			{/* Legend */}
			{showColorLegend && (
				<div className="flex mt-1 text-xs text-gray-500 justify-end items-center gap-2">
					Less{" "}
					<div className="flex gap-1">
						{colorSchemaLevel.map((color, i) => (
							<div key={i} className="w-2.5 h-2.5 rounded-[3px]" style={{backgroundColor: color}} />
						))}
					</div>{" "}
					More
				</div>
			)}
		</div>
	);
};
