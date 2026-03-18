"use client";
import React from 'react';

import {
  LucideBell,
  LucideFlame,
  LucideSparkle,
  LucideWalletMinimal,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import { SearchBar } from '@/components/customs/SearchBar';
import { useIsMobile } from '@/hooks/common/useMobile';

import Avartar from './components/avartar';

const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

const Header = () => {
	const isMobile = useIsMobile(1020);
	const router = useRouter();
	function handleNavigate(arg0: string): void {
		router.push(arg0);
	}

	return (
		<FlexLayout
			style={{
				height: isMobile ? "56px" : "64px",
				zIndex: isMobile ? 1 : 10,
			}}
			justify="between"
			align="center"
			className="border-b bg-white dark:bg-background fixed top-0 left-0 border-gray-300 dark:border-gray-700 w-full px-4"
		>
			<div className="flex items-center justify-start min-w-[105px] w-fit lg:w-[400px]">
				<Link href="/" className="flex items-center justify-start">
					<Image
						src={sampleLogo}
						alt="logo"
						className="h-[38px]  w-fit object-contain overflow-hidden"
					/>
				</Link>
			</div>
			<FlexLayout
				direction="row"
				align="start"
				className="relative max-w-[560px] h-12 w-full lg:mx-auto"
			>
				<SearchBar placeholder="Search Daily.dev" onSearch={() => Promise.resolve([])} />
			</FlexLayout>
			<FlexLayout direction="row" align="center" className="max-w-fit gap-3 w-full">
				<DailyButton
					variant="primary"
					className="!bg-[#15CE5C] min-w-fit h-10 flex items-center justify-center hover:shadow-down-greeen"
				>
					<LucideSparkle strokeWidth={1.5} className="min-w-7 h-7 text-black" />
					<span className="text-black font-semibold text-[15px] flex items-center ">
						Level Up<span className="hidden xl:inline-block">&nbsp;with Plus</span>{" "}
					</span>
				</DailyButton>
				<DailyButton variant="secondary" size="icon" className="min-w-10 h-10 border-none group" onClick={() => handleNavigate("/notifications")}>
					<LucideBell className="min-w-7 h-7 text-gray-500 group-hover:text-black dark:group-hover:text-white transition-all" strokeWidth={1.5} />
				</DailyButton>
				<FlexLayout
					direction="row"
					align="center"
					className="gap-0 h-10 bg-gray-100 dark:bg-muted rounded-[12px] min-w-fit px-1"
				>
					<DailyButton
						variant="ghost"
						className="!h-8 !w-fit !rounded-[8px] flex items-center justify-center !px-2 hover:!bg-gray-200 dark:hover:!bg-border"
					>
						<LucideFlame className="!size-5 !text-destructive" />
						<span className="text-destructive font-bold pt-1.5 text-[15px]">5</span>
					</DailyButton>
					<DailyButton
						variant="ghost"
						className="!h-8 !w-fit !rounded-[8px] flex items-center justify-center !px-2 hover:!bg-gray-200 dark:hover:!bg-border"
					>
						<LucideWalletMinimal className="!size-5 !text-chart-4" />
						<span className="text-chart-4 font-bold pt-1.5 text-[15px]">5</span>
					</DailyButton>
					<Avartar src={sampleLogo} type="base" />
				</FlexLayout>
			</FlexLayout>
		</FlexLayout>
	);
};

export default Header;
