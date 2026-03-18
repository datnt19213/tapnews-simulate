"use client";

import React from 'react';

import {
  Eye,
  Flame,
  Zap,
} from 'lucide-react';

import {
  CardBody,
  CardContainer,
} from '@/components/ui/3d-card';
import { cn } from '@/lib/utils';

import Image from './Image';

type TiltCardProps = {
	mode: "vertical" | "horizontal";
	data: Data;
	id: number;
};
type Data = {
	reputation: number;
	longestStreak: number;
	postsRead: number;
	imgUrl?: string;
	avatarUrl: string;
	name: string;
	userName: string;
	datetime: string;
	tags: string[];
	avatars: string[];
	logoBottomRight: string;
};

export const sampleDataTiltCard: TiltCardProps = {
	mode: "vertical",
	id: 1,
	data: {
		reputation: 1250,
		longestStreak: 15,
		postsRead: 342,
		imgUrl: "https://picsum.photos/400/300",
		avatarUrl: "https://picsum.photos/200/300",
		name: "John Doe Sala",
		userName: "@johndoe",
		datetime: "2024-01-20",
		tags: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Prisma", "MongoDB"],
		avatars: [
			"https://api.dicebear.com/7.x/avataaars/svg?seed=2",
			"https://api.dicebear.com/7.x/avataaars/svg?seed=3",
			"https://api.dicebear.com/7.x/avataaars/svg?seed=4",
			"https://api.dicebear.com/7.x/avataaars/svg?seed=4",
			"https://api.dicebear.com/7.x/avataaars/svg?seed=4",
		],
		logoBottomRight: "https://api.dicebear.com/7.x/bottts/svg?seed=1",
	},
};

export const TiltCard: React.FC<TiltCardProps> = ({mode, data = sampleDataTiltCard.data, id}) => {
	return (
		<CardContainer>
			<CardBody
				className={cn(
					mode === "vertical" ? "w-[324px] h-[457px] rounded-[40px] " : "w-[620px] h-[320px] rounded-[32px]  p-2 flex",
					"overflow-hidden p-0 bg-white"
				)}
			>
				{mode === "vertical" && <PartOne data={data} />}
				{mode === "vertical" && <PartTwo data={data} />}
				{mode === "horizontal" && <PartLeft data={data} />}
				{mode === "horizontal" && <PartRight data={data} />}
			</CardBody>
		</CardContainer>
	);
};

const PartOne: React.FC<{data: Data}> = ({data}) => {
	return (
		<div className="relative h-[224px] ">
			<Image
				src={data.imgUrl || ""}
				className="relative w-full h-[224px] object-cover border-8 rounded-[40px] border-muted-foreground/50"
			/>
			<Image
				src={data.avatarUrl || ""}
				className="h-[168px] aspect-square !absolute top-4 left-4 transform -rotate-3 border-white border-8 rounded-[30%]"
			/>
			<div className="absolute w-[calc(100%-16px)] -bottom-[31px] left-1/2 -translate-x-1/2 rounded-[20px] px-4 py-3 bg-gray-900 h-[62px] grid grid-cols-3 gap-2 shadow-md">
				<div className="flex flex-col items-start">
					<span className="text-white font-semibold">{data.reputation}</span>
					<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
						<Zap className="h-3 w-3 text-purple-700" />
						Reputation
					</div>
				</div>
				<div className="flex flex-col items-start">
					<span className="text-white font-semibold">{data.longestStreak}</span>
					<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
						<Flame className="h-3 w-3 text-pink-600" />
						Longest Streak
					</div>
				</div>
				<div className="flex flex-col items-start">
					<span className="text-white font-semibold">{data.postsRead}</span>
					<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
						<Eye className="h-3 w-3 text-shadow-violet-500" />
						Posts Read
					</div>
				</div>
			</div>
		</div>
	);
};

const PartTwo: React.FC<{data: Data}> = ({data}) => {
	return (
		<div className="p-2 flex justify-center w-full overflow-hidden rounded-b-[40px] ">
			<div className="relative border-r border-b border-muted-foreground/50 rounded-b-[32px] px-4 pt-10 flex flex-col gap-2 h-[217px] overflow-hidden">
				<div className="flex flex-col items-start pb-4 pt-2 border-b border-border relative">
					<span className="font-bold text-black text-lg">{data.name}</span>
					<span className="text-muted-foreground !text-sm font-semibold">
						{data.userName}&nbsp;·&nbsp;<span className='font-medium'>{data.datetime}</span>
					</span>
				</div>
				<div className="flex flex-wrap gap-2 relative text-black">
					{data.tags.slice(0, 5).map((tag, index) => (
						<span
							key={index}
							className="border border-black rounded-md text-[11px] px-1 py-0.5 font-bold"
						>
							#{tag}
						</span>
					))}
				</div>
				<div className="flex gap-1 relative">
					{data.avatars.slice(0, 5).map((avatar, index) => (
						<Image
							key={index}
							src={avatar}
							className="w-7 h-7 rounded-full border-2 border-white"
						/>
					))}
				</div>
				<div className="absolute bottom-0 right-0 rounded-tl-3xl bg-gray-900 text-white flex items-center justify-center h-[42px] w-[137px]">
					DAILY CHẤM DEV
				</div>
			</div>
		</div>
	);
};
const PartLeft: React.FC<{data: Data}> = ({data}) => {
	return (
		<div className="flex min-w-[272px] max-w-[272px] h-full w-full p-4 justify-center items-center border-b border-muted-foreground/50 rounded-bl-[32px]">
			<div className="flex flex-col items-start border-b border-muted-foreground/50 my-auto w-full relative">
				<span className="font-bold text-lg text-black">{data.name}</span>
				<span className="text-muted-foreground !text-sm font-semibold">
					@{data.userName}&nbsp;·&nbsp;<span className='font-medium'>{data.datetime}</span>
				</span>
			</div>
		</div>
	);
};

const PartRight: React.FC<{data: Data}> = ({data}) => {
	return (
		<div className="flex flex-col w-full h-full">
			<div className="relative min-h-[160px] max-h-[160px] ">
				<Image
					src={data.imgUrl || ""}
					className="relative w-full h-full object-cover border-8 !rounded-[32px] border-muted-foreground/50"
				/>
				<Image
					src={data.avatarUrl || ""}
					className="h-[100px] aspect-square !absolute top-4 left-4 transform -rotate-3 border-white border-8 rounded-[30%]"
				/>
				<div className="absolute w-[calc(100%-16px)] -bottom-[31px] left-1/2 -translate-x-1/2 rounded-[20px] px-4 py-3 bg-gray-900 h-[62px] grid grid-cols-3 gap-2 shadow-md">
					<div className="flex flex-col items-start">
						<span className="text-white font-semibold">{data.reputation}</span>
						<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
							<Zap className="h-3 w-3 text-purple-700" />
							Reputation
						</div>
					</div>
					<div className="flex flex-col items-start">
						<span className="text-white font-semibold">{data.longestStreak}</span>
						<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
							<Flame className="h-3 w-3 text-pink-600" />
							Longest Streak
						</div>
					</div>
					<div className="flex flex-col items-start">
						<span className="text-white font-semibold">{data.postsRead}</span>
						<div className="flex items-center gap-1 text-muted-foreground text-[10px]">
							<Eye className="h-3 w-3 text-shadow-violet-500" />
							Posts Read
						</div>
					</div>
				</div>
				<span className="border-r border-muted-foreground/50 absolute -bottom-0 right-0 h-[33px] w-[2px] z-10"></span>
			</div>

			<div className="relative border-r border-b border-muted-foreground/50 h-full rounded-br-[32px] px-4 pt-10 flex flex-col gap-2 overflow-hidden w-full">
				<div className="flex w-full  items-start  py-2 relative flex-wrap gap-2 text-black">
					{data.tags.slice(0, 5).map((tag, index) => (
						<span
							key={index}
							className="border w-fit border-black rounded-md text-[11px] px-1 py-0.5 font-bold"
						>
							#{tag}
						</span>
					))}
				</div>
				<div className="flex gap-1 relative">
					{data.avatars.slice(0, 5).map((avatar, index) => (
						<Image
							key={index}
							src={avatar}
							className="w-7 h-7 rounded-full border-2 border-white"
						/>
					))}
				</div>
				<div className="absolute bottom-0 right-0 rounded-tl-3xl bg-gray-900 text-white flex items-center justify-center h-[42px] w-[137px]">
					DAILY CHẤM DEV
				</div>
			</div>
		</div>
	);
};
