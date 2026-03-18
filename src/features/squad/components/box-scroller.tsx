"use client";
import React, { FC } from 'react';

import {
  Atom,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import { FlexLayout } from '@/components/customs';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/common/useMobile';
import { useHorizontalScroll } from '@/hooks/common/useScrollHorizonal';

import { Card } from './card';

interface BoxScrollerProps {
	boxLabel: string | React.ReactNode;
	type: "simple" | "complex";
	navigateSeeAll?: () => void;
	rt: ReturnType<typeof useRouter>;
} 

const cardData = [
	{
		title: "Svelte Developers",
		subtitle: "svelte_developers",
		description:
			"Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "2.6K",
		},
		membersCount: "2.6K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "MongoDB_Official",
		subtitle: "mongodb_official",
		description:
			"Official account for MongoDB to share updates, discussions, and just about everything happening in and around our products! Building something cool with MongoDB? Wrote something...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"/avatars/m1.png",
				"/avatars/m2.png",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "1K",
		},
		membersCount: "1K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "DevOps",
		subtitle: "joindevops",
		description:
			"The official daily.dev DevOps community. Led by thought leaders and DevOps experts. Join the Squad!",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "6.3K",
		},
		membersCount: "6.3K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "Node.js developers",
		subtitle: "@nodejsdevelopers",
		description: "News, updates, and discussions about everything happening in and around the...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [],
			numbers: "31.3K",
		},
		membersCount: "31.3K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "PHP Dev",
		subtitle: "@phpdev",
		description: "Welcome to PHP Dev, a dedicated space for sharing knowledge about PHP and it...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "17.4K",
		},
		membersCount: "17.4K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "Learn Python",
		subtitle: "@lpython",
		description: "Welcome to Learn Python Community, created by Sophia Iroegbu, a Python...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [],
			numbers: "16.0K",
		},
		membersCount: "16.0K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "Svelte Developers",
		subtitle: "svelte_developers",
		description:
			"Join a vibrant community of Svelte developers, where collaboration sparks creativity, and skill-building happens through shared knowledge and support. Connect, learn, and grow...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww", // thay bằng đường dẫn thực tế
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "2.6K",
		},
		membersCount: "2.6K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "MongoDB_Official",
		subtitle: "mongodb_official",
		description:
			"Official account for MongoDB to share updates, discussions, and just about everything happening in and around our products! Building something cool with MongoDB? Wrote something...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "1K",
		},
		membersCount: "1K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "DevOps",
		subtitle: "joindevops",
		description:
			"The official daily.dev DevOps community. Led by thought leaders and DevOps experts. Join the Squad!",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "6.3K",
		},
		membersCount: "6.3K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "Node.js developers",
		subtitle: "@nodejsdevelopers",
		description: "News, updates, and discussions about everything happening in and around the...",
		image:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "31.3K",
		},
		membersCount: "31.3K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "PHP Dev",
		subtitle: "@phpdev",
		description: "Welcome to PHP Dev, a dedicated space for sharing knowledge about PHP and it...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
			],
			numbers: "17.4K",
		},
		membersCount: "17.4K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
	{
		title: "Learn Python",
		subtitle: "@lpython",
		description: "Welcome to Learn Python Community, created by Sophia Iroegbu, a Python...",
		image:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		bgImage:
			"https://images.unsplash.com/photo-1591280063444-d3c514eb6e13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2VzfGVufDB8fDB8fHww",
		userList: {
			images: [
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
				"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2F0fGVufDB8fDB8fHww",
			],
			numbers: "16.0K",
		},
		membersCount: "16.0K members",
		accessTag: "@technical",
		button: "Join Squad",
		buttonSmall: "Join",
	},
];

export const BoxScroller: FC<BoxScrollerProps> = ({boxLabel, type, navigateSeeAll, rt}) => {
	const {containerRef, scroll, canScrollLeft, canScrollRight} = useHorizontalScroll();
	const isPhone = useIsMobile(656)

		function navigate(url: string): void {
		rt.push(url);
	}

	
	return (
		<FlexLayout direction="col" className="w-full gap-4 px-4 sm:px-0">
			<FlexLayout direction="row" align="center" justify="between" className="gap-2">
				{typeof boxLabel === "string" && <FlexLayout direction="row" align="center" className="gap-2">
					<Atom size={32} className="text-black dark:text-white" />
					<h2 className="text-2xl font-bold text-black dark:text-white">{boxLabel}</h2>
				</FlexLayout> || boxLabel}
				<FlexLayout direction="row" align="center" className="gap-2">
					<Button
						variant="ghost"
						disabled={!canScrollLeft}
						className="text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/10 hidden sm:flex"
						onClick={() => scroll("left")}
					>
						<ChevronLeft size={24} />
					</Button>
					<Button
						variant="ghost"
						disabled={!canScrollRight}
						className="text-black dark:text-white hover:bg-white/10 dark:hover:bg-white/10 hidden sm:flex"
						onClick={() => scroll("right")}
					>
						<ChevronRight size={24} />
					</Button>
					<Button
						onClick={() => navigateSeeAll && navigateSeeAll()}
						variant="ghost"
						className="text-gray-600 dark:text-white hover:text-black font-semibold text-base  hover:bg-black/5 dark:hover:bg-white/10"
					>
						See All
					</Button>
				</FlexLayout>
			</FlexLayout>
			<FlexLayout ref={containerRef} className="overflow-visible flex-col w-full sm:flex-row sm:overflow-x-scroll scrollbar-none gap-0 sm:gap-4">
				{isPhone && cardData.slice(0, 5).map((card, index) => (
					<Card key={index} type={type} {...card} onClick={() => navigate(`/squads/${card.title}`)} />
				))}
				{!isPhone && cardData.map((card, index) => (
					<Card key={index} type={type} {...card} onClick={() => navigate(`/squads/${card.title}`)} />
				))}
			</FlexLayout>
		</FlexLayout>
	);
};
