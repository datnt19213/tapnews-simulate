"use client";
import * as React from 'react';
import {
  useEffect,
  useState,
} from 'react';

import {
  LucideCommand,
  LucideSearch,
  LucideXCircle,
} from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import { Input } from '../ui/input';
import { FlexLayout } from './FlexLayout';

interface SearchBarProps {
	placeholder?: string;
	onSearch: (query: string) => Promise<string[]>;
	children?: ({hide}: {hide: () => void}) => React.ReactNode;
	className?: string;
	inputClassName?: string;
	panelClassName?: string;
}

export function SearchBar({placeholder = "Search...", onSearch, children, className, inputClassName, panelClassName}: SearchBarProps) {
	const [searchValue, setSearchValue] = useState("");
	const [results, setResults] = useState<string[]>([]);
	const [loading, setLoading] = useState(false);
	const [focused, setFocused] = useState(false);
	const [isShowResult, setShowResult] = useState(false);
	const containerRef = React.useRef<HTMLDivElement>(null);

	// Handle search
	useEffect(() => {
		const trimmed = searchValue.trim();
		if (trimmed === "") {
			setResults([]);
			setLoading(false);
			setShowResult(false);
			return;
		}

		setLoading(true);
		const timeout = setTimeout(() => {
			onSearch(trimmed).then((res) => {
				setResults(res);
				setLoading(false);
				setShowResult(true);
			});
		}, 300);

		return () => clearTimeout(timeout);
	}, [searchValue, onSearch]);

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setShowResult(false);
				setFocused(false);
			}
		}

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<FlexLayout
			ref={containerRef}
			direction="col"
			justify="start"
			className={cn(
				"w-full relative md:max-w-[420px] z-20  transition-all border border-transparent min-h-[48px] bg-muted rounded-[12px]",
				focused ? "border-gray-300 dark:border-gray-700 absolute top-0 left-0 shadow-down-dark dark:shadow-down" : "",
				className
			)}
			onKeyDown={(e) => {
				if ((e.metaKey || e.ctrlKey) && e.key === "k") {
					e.preventDefault();
					setFocused(true);
					if (searchValue.trim() !== "") {
						setShowResult(true);
					}
				}
			}}
		>
			<FlexLayout direction="row" align="center" className={cn("relative w-full", inputClassName)}>
				<FlexLayout className="relative w-full">
					<Input
						value={searchValue}
						onChange={(e) => setSearchValue(e.target.value)}
						placeholder={placeholder}
						onFocus={() => {
							setFocused(true);
							if (searchValue.trim() !== "") {
								setShowResult(true);
							}
						}}
						className="h-12 rounded-[12px] pl-12 pr-10 shadow-none border-none"
					/>
	
					<LucideSearch
						className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
						size={24}
					/>
					{isShowResult && (
						<LucideXCircle
							className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
							size={24}
							onClick={() => {
								setSearchValue("");
								setShowResult(false);
								setFocused(false);
							}}
						/>
					)}
					{!focused && (
						<div className="absolute hidden md:flex items-center justify-center w-fit pointer-events-none select-none right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
							<LucideCommand size={16} />
							<span className="font-semibold pt-0.5">&nbsp;+&nbsp;K</span>
						</div>
					)}
				</FlexLayout>
				{children?.({
					hide: () => {
						setShowResult(false);
						setFocused(false);
					},
				})}
			</FlexLayout>
			{isShowResult && (
				<FlexLayout direction="col" className={cn("overflow-hidden", panelClassName)}>
					<FlexLayout
						direction="col"
						className="h-[480px] overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-800 px-3 py-1"
					>
						<FlexLayout direction="col" className="h-fit">
							{loading && (
								<div className="p-2 text-center text-sm text-muted-foreground">Loading...</div>
							)}
							{!loading && results.length === 0 && (
								<span className="p-2 text-center text-sm text-muted-foreground">
									No results found.
								</span>
							)}
							{results.map((item) => (
								<Link
									key={item}
									href="#"
									onClick={() => {
										setSearchValue(item);
										setShowResult(false);
										setFocused(false);
									}}
									className="cursor-pointer px-4 py-2 hover:bg-accent hover:text-accent-foreground"
								>
									{item}
								</Link>
							))}
						</FlexLayout>
					</FlexLayout>
				</FlexLayout>
			)}
		</FlexLayout>
	);
}
