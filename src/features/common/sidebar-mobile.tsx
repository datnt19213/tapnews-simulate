"use client";

import * as React from 'react';

import {
  Atom,
  Home,
  LucideSparkle,
  Plus,
  Search,
} from 'lucide-react';
import Link from 'next/link';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import { Sidebar } from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/state';

const sampleUser = "https://avatars.githubusercontent.com/u/10708982?v=4";
const sampleLogo = "https://avatars.githubusercontent.com/u/10708982?v=4";

const mainNavItems = [
	{
		title: "Home",
		icon: <Home strokeWidth={1.3} className="w-7 h-7 text-gray-600" />,
		url: "#",
	},
	{
		title: "Explore",
		icon: <Search strokeWidth={1.3} className="w-7 h-7 text-gray-600" />,
		url: "#",
	},
	{
		title: "Squads",
		icon: <Atom strokeWidth={1.3} className="w-7 h-7 text-gray-600" />,
		url: "#",
	},
	{
		title: "Profile",
		icon: <Atom strokeWidth={1.3} className="w-7 h-7 text-gray-600" />,
		url: "#",
	},
];

type ItemSidebar = {
	title: string;
	icon: string | React.ReactNode;
	url: string;
};

type Props = React.ComponentProps<typeof Sidebar>;

export default function TheSidebarMobile(props: Props) {
	const {isOpen, toggle} = useSidebarStore();
	const isPhone = useIsMobile(656);
	
	return (
		<FlexLayout
			style={{
				width: isPhone ? "90%" : "64px",
				marginLeft: isPhone ? "auto" : "0",
				marginRight: isPhone ? "auto" : "0",
				transition: "0.2s ease-in-out",
				overflow: "hidden",
				minWidth: isPhone ? "0" : "64px" ,
				position: isPhone ? "fixed" : "relative",
			}}
			direction="col"
			className="gap-4"
		>
			<FlexLayout direction="col" justify="center" align="center" className="gap-5 w-full pt-4">
				<Link href="/" className="flex items-center justify-center w-full">
					<Image
						src={sampleLogo}
						alt="logo"
						className="h-[38px]  w-fit object-contain overflow-hidden"
					/>
				</Link>
			</FlexLayout>
			<DailyButton
					variant="primary"
					size='icon'
					className="!bg-[#15CE5C] min-w-10 mx-auto h-10 flex items-center justify-center hover:shadow-down-greeen"
				>
					<LucideSparkle strokeWidth={1.5} className="min-w-7 h-7 text-black" />
				</DailyButton>
			<FlexLayout direction="col" align="center" className="gap-4">
				{mainNavItems.map((item: ItemSidebar) => (
					<Link
						href={item.url}
						key={item.title}
						className="flex flex-col items-center justify-center w-full px-[8px] gap-1"
					>
						{item.icon}
						<span className='text-xs font-light'>{item.title}</span>
					</Link>
				))}
			</FlexLayout>
			<FlexLayout direction="col" align='center' className={cn("w-full gap-2 mb-4", isOpen ? "px-3" : "px-1")}>
				<DailyButton
					variant="secondary"
					className={cn("border-none flex items-center !p-0 !size-10 ")}
				>
					<Plus className={"w-5 h-5 "}  />
				</DailyButton>
			</FlexLayout>
		</FlexLayout>
	);
}
