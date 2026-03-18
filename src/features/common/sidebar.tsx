"use client";

import * as React from 'react';

import {
  Atom,
  Bookmark,
  ChevronDown,
  Clock,
  Compass,
  FolderPlus,
  Globe,
  Hash,
  History,
  LinkIcon,
  MessageSquare,
  Plus,
  SidebarClose,
  SidebarOpen,
  Trophy,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { DailyButton } from '@/components/customs/DailyButton';
import { FlexLayout } from '@/components/customs/FlexLayout';
import Image from '@/components/customs/Image';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Sidebar } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useSidebarStore } from '@/store/state';
import { useCustomFeedModalStore } from '@/store/state/custom-feed-modal';
import { useNewSquadModalStore } from '@/store/state/new-squad-modal';
import { useNewFolderStore } from '@/store/state/newfolder-modal';
import { useSubmitLinkModalStore } from '@/store/state/submit-link-modal';

const sampleUser = "https://avatars.githubusercontent.com/u/10708982?v=4";

const mainNavItems:ItemSidebar[] = [
	{title: "My feed", icon: sampleUser, url: "/"},
	{
		title: "Following",
		icon: (
			<Users
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/following",
	},
	{
		title: "Explore",
		icon: (
			<Compass
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/explore",
	},
	{
		title: "History",
		icon: (
			<History
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/history",
	},
];

const customFeedsItems: ItemSidebar[] = [
	{
		title: "Custom feed",
		icon: (
			<Plus
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/custom-feed",
	},
];

const networkItems: ItemSidebar[] = [
	{
		title: "Find Squads",
		icon: (
			<Atom
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/squads",
	},
];

const bookmarksItems: ItemSidebar[] = [
	{
		title: "Quick saves",
		icon: (
			<Bookmark
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/bookmarks",
	},
	{
		title: "Read it later",
		icon: <Clock strokeWidth={1.5} className="!w-5 h-5 text-gray-600" />,
		url: "/bookmarks/later",
	},
];

const discoverItems: ItemSidebar[] = [
	{
		title: "Tags",
		icon: (
			<Hash
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/tags",
	},
	{
		title: "Sources",
		icon: (
			<Globe
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/sources",
	},
	{
		title: "Leaderboard",
		icon: (
			<Trophy
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/leaderboard",
	},
	{
		title: "Discussions",
		icon: (
			<MessageSquare
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/discussions",
	},
	{
		title: "Submit a link",
		icon: (
			<LinkIcon
				strokeWidth={1.5}
				className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
			/>
		),
		url: "/submit-a-link",
	},
];

const buttonFnc = ["/submit-a-link", "/custom-feed"];

type ItemSidebar = {
	title: string;
	icon: string | React.ReactNode;
	url: string;
	onClick?: () => void;
};

type Props = React.ComponentProps<typeof Sidebar> & {
	isCollapsed?: boolean;
};

export default function TheSidebar(props: Props) {
	const {isOpen, open, close} = useSidebarStore();

	const {isCollapsed} = props;
	React.useEffect(() => {
		if (isCollapsed) {
			close();
		} else {
			open();
		}
	}, [isCollapsed]);

	return (
		<FlexLayout
			style={{
				width: isOpen ? "240px" : "44px",
				overflow: "hidden",
				paddingTop: isCollapsed ? "64px" : "0",
			}}
			direction="col"
			align="start"
			className={cn(
				"w-full transition-all",
				isCollapsed || (!isCollapsed && "animate-in fade-in-0 slide-in-from-bottom-0")
			)}
		>
			<Header />
			<FlexLayout direction="col" align="start" className="gap-5 w-full">
				<NavGroup items={mainNavItems} />
				<CollapseItems title="Custom feeds" items={customFeedsItems} />
				<CollapseItems type="network" title="Network" items={networkItems} />
				<CollapseItems type="bookmarks" title="Bookmarks" items={bookmarksItems} />
				<CollapseItems title="Discover" items={discoverItems} />
			</FlexLayout>
		</FlexLayout>
	);
}

function Header() {
	const {isOpen, toggle} = useSidebarStore();
	const router = useRouter();
	const handleNewPost = () => {
		router.push("/squads/create");
	};
	return (
		<FlexLayout
			direction="col"
			align="start"
			className={cn("w-full flex-nowrap gap-2 mb-4", isOpen ? "px-3" : "px-1")}
		>
			<FlexLayout
				style={{
					justifyContent: isOpen ? "space-between" : "start",
				}}
				direction="row"
				align="center"
				className={cn("w-full h-12")}
			>
				{isOpen && <h2 className="transition-all text-lg font-semibold">Menu</h2>}
				{isOpen ? (
					<DailyButton
						variant="ghost"
						size="icon"
						className={cn(
							"!rounded-[8px] !shadow-none !aspect-square min-w-8",
							!isOpen && "ml-0.5"
						)}
						onClick={() => toggle()}
					>
						<SidebarClose strokeWidth={1.5} className="w-5 h-5" />
					</DailyButton>
				) : (
					<DailyButton
						variant="ghost"
						size="icon"
						className={cn(
							"!rounded-[8px] !shadow-none !aspect-square min-w-8",
							!isOpen && "ml-0.5"
						)}
						onClick={() => toggle()}
					>
						<SidebarOpen strokeWidth={1.5} className="w-5 h-5" />
					</DailyButton>
				)}
			</FlexLayout>
			<DailyButton
				variant="primary"
				className={cn(
					"hover:!shadow-down dark:hover:!shadow-down-white !bg-black dark:!bg-white dark:text-black flex items-center gap-2 h-8",
					isOpen ? "w-full !pl-0" : "ml-0.5 !size-8 !rounded-[8px] !p-0 aspect-square !pl-2"
				)}
				onClick={() => handleNewPost()}
			>
				<Plus className={"w-5 h-5"} />
				<span
					className={cn(
						"w-0 text-[15px] pt-1 text-nowrap overflow-hidden font-bold",
						isOpen ? "w-fit" : "transition-all duration-500 delay-300 pt-0.5"
					)}
				>
					Create Post
				</span>
			</DailyButton>
		</FlexLayout>
	);
}

function NavGroup({items}: {items: ItemSidebar[]}) {
	const {isOpen, toggle} = useSidebarStore();
	return (
		<FlexLayout
			direction="col"
			align="start"
			className={cn(
				"!font-medium !text-muted-foreground !text-sm",
				isOpen ? "w-full " : "w-fit ml-1.5"
			)}
		>
			{mainNavItems.map((item) => (
				<Link
					key={item.title}
					href={item.url}
					className={cn(
						"flex items-center group gap-2 mx-auto hover:bg-hover h-8 dark:hover:text-white dark:hover:bg-muted ",
						isOpen ? "px-3 w-full" : "px-1 w-fit aspect-square justify-center rounded-[8px]"
					)}
				>
					{typeof item.icon === "string" ? (
						<Image src={item.icon} alt={item.title} className="w-5 h-5 rounded-[4px]" />
					) : (
						item.icon
					)}
					{isOpen && <span>{item.title}</span>}
				</Link>
			))}
		</FlexLayout>
	);
}

function CollapseItems({
	title,
	items,
	type,
}: {
	title: string;
	items: ItemSidebar[];
	type?: "network" | "bookmarks";
}) {
	const {isOpen, toggle} = useSidebarStore();
	const {open} = useNewFolderStore();
	const {setIsOpen} = useNewSquadModalStore();
	const {setIsOpen:setIsOpenSubmitLink} = useSubmitLinkModalStore();
	const {setIsOpen:setIsOpenCustomFeed} = useCustomFeedModalStore();
	function handleOpenDialogNewSquad(): void {
		setIsOpen(true);
	}


	function handleDialog(url: string): void {
		if(url === "/submit-a-link"){
			setIsOpenSubmitLink(true);
		}else if(url === "/custom-feed"){
			setIsOpenCustomFeed(true);
		}
	}

	return (
		<Collapsible defaultOpen className="w-full">
			{isOpen && (
				<CollapsibleTrigger className="flex items-center justify-between px-3 w-full font-bold text-muted-foreground">
					<span className="text-nowrap">{title}</span>
					<ChevronDown className="ml-auto h-4 w-4 transition-transform data-[state=open]:rotate-180" />
				</CollapsibleTrigger>
			)}
			<CollapsibleContent>
				<FlexLayout
					direction="col"
					align="start"
					className="w-full !font-medium !text-muted-foreground !text-sm animate-"
				>
					{items.map((item) => buttonFnc.includes(item.url) ? <div
							key={item.title}
							onClick={() => handleDialog(item.url)}
							className={cn(
								"flex items-center gap-2 cursor-pointer group hover:bg-hover h-8 relative transition-all flex-nowrap dark:hover:text-white dark:hover:bg-muted",
								isOpen ? " px-3 w-full" : "ml-1.5 w-8 aspect-square justify-center rounded-[8px]"
							)}
						>
							<div className="min-w-5 min-h-5 flex items-center justify-center">{item.icon}</div>
							{isOpen && (
								<div
									className={cn(
										"text-nowrap overflow-hidden",
										isOpen ? "opacity-100 w-[150px] relative" : "absolute w-0 opacity-0"
									)}
								>
									{item.title}
								</div>
							)}
						</div> : (
						<Link
							key={item.title}
							href={item.url}
							className={cn(
								"flex items-center gap-2 group hover:bg-hover h-8 relative transition-all flex-nowrap dark:hover:text-white dark:hover:bg-muted",
								isOpen ? " px-3 w-full" : "ml-1.5 w-8 aspect-square justify-center rounded-[8px]"
							)}
						>
							<div className="min-w-5 min-h-5 flex items-center justify-center">{item.icon}</div>
							{isOpen && (
								<div
									className={cn(
										"text-nowrap overflow-hidden",
										isOpen ? "opacity-100 w-[150px] relative" : "absolute w-0 opacity-0"
									)}
								>
									{item.title}
								</div>
							)}
						</Link>
					))}
					{type === "network" && (
						<div
							onClick={() => handleOpenDialogNewSquad()}
							className={cn(
								"cursor-pointer flex items-center gap-2 group hover:bg-hover h-8 relative transition-all flex-nowrap dark:hover:text-white dark:hover:bg-muted",
								isOpen ? " px-3 w-full" : "ml-1.5 w-8 aspect-square justify-center rounded-[8px]"
							)}
						>
							<div className="min-w-5 min-h-5 flex items-center justify-center">
								<Plus
									strokeWidth={1.8}
									className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
								/>
							</div>
							{isOpen && (
								<div
									className={cn(
										"text-nowrap overflow-hidden",
										isOpen ? "opacity-100 w-[150px] relative" : "absolute w-0 opacity-0"
									)}
								>
									New Squad
								</div>
							)}
						</div>
					)}
					{type === "bookmarks" && (
						<DailyButton
							onClick={() => open()}
							className={cn(
								"flex items-center gap-2 text-left !shadow-none !text-muted-foreground !bg-background justify-start rounded-none border-x !px-0 group hover:!bg-hover !h-8 relative transition-all flex-nowrap dark:hover:!text-white dark:hover:!bg-muted",
								isOpen
									? " !px-3 w-full"
									: "ml-1.5 w-8 aspect-square justify-center !rounded-[8px] border-none"
							)}
						>
							<div className="min-w-5 min-h-5 flex items-center justify-center">
								<FolderPlus
									strokeWidth={1.5}
									className="bg-transparent dark:bg-[#1c1f26] rounded-[6px] p-[1px] group-hover:text-black dark:group-hover:text-white !w-5 h-5 transition-all text-gray-600"
								/>
							</div>
							{isOpen && (
								<div
									className={cn(
										"text-nowrap overflow-hidden",
										isOpen ? "opacity-100 w-[150px] relative" : "absolute w-0 opacity-0"
									)}
								>
									New Folder
								</div>
							)}
						</DailyButton>
					)}
				</FlexLayout>
			</CollapsibleContent>
		</Collapsible>
	);
}
