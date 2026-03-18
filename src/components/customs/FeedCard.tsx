"use client";
import * as React from 'react';
import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  BookmarkPlus,
  EllipsisVertical,
  ExternalLink,
  Link,
  MessageSquareText,
  Repeat,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import {
  Avatar,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useFeedModalStore } from '@/store/state/feed-modal';

import { AspectRatio } from '../ui/aspect-ratio';
import {
  ButtonGroup,
  ButtonGroupItem,
} from './ButtonGroup';
import Image from './Image';
import { FeedCardReport } from './ReportCard';

export interface CardData {
	type: "feature" | "promo" | "info";
	id: string;
	title?: string;
	description?: string;
	imageUrl?: string;
	tags?: string[];
	timestamp?: string;
	readTime?: string;
	interactions?: number;
	avatar?: string;
	techIcon?: string;
	promoCode?: string;
	discount?: string;
	ctaText?: string;
	isPromoted?: boolean;
	isReport?: boolean;
	squads?: string;
	username?: string;
	fullName?: string;
	detailType: "self" | "share" | "video";
}

export interface FeedCardProps {
	cardData: CardData;
	config: CardConfigProps;
}

export interface CardConfigProps {
	isMobile: boolean;
	isPhone: boolean;
	isReport: boolean;
	setIsReport: React.Dispatch<React.SetStateAction<boolean>>;
	isHorizontal?: boolean;
}

function FeedCard({
	cardData,
	isPhone,
	isMobile,
	isHorizontal = false,
}: {
	cardData: CardData;
	isPhone: boolean;
	isMobile: boolean;
	isHorizontal?: boolean;
}) {
	const [isReport, setIsReport] = useState(false);
	const config = {isMobile, isPhone, isReport, setIsReport, isHorizontal};
	// if (cardData.type === "feature") {
	// 	return <RelevantCard cardData={cardData} isPhone={isPhone} isMobile={isMobile} config={config} />;
	// }

	return <FeedCardBlock cardData={cardData} config={config} />;
}
function FeedCardBlock({cardData, config}: FeedCardProps) {
	const {isMobile, isPhone, isReport, setIsReport, isHorizontal} = config;
	const {setCardData, setStatus} = useFeedModalStore();
	const handleClick = () => {
		setCardData(cardData);
		setStatus(true);
		window && typeof window !== "undefined" && window.history.pushState(null, "", "/posts/" + cardData.id);
	};
	return (
		<>
			{!isHorizontal && (
				<>
					{isReport ? (
						<FeedCardReport config={config} cardData={cardData} setIsReport={setIsReport} />
					) : (
						<Card
							className={cn(
								` block xs:hidden md:block w-full animate-fade-up lg:max-w-xs md:max-w-sm rounded-xl  py-3 gap-2 group relative`,
								isPhone
									? "bg-background border-0 border-t !shadow-none"
									: "bg-foreground/8 shadow-md transition-all hover:border-foreground/40 hover:shadow-xl min-h-full ",
								!isHorizontal && !isMobile ? "sm:block" : ""
							)}
						>
							<div className="flex flex-col justify-between !h-full">
								<div className="flex flex-col h-full cursor-pointer" onClick={() => handleClick()}>
									{cardData.type !== "promo" && (
										<FeedCardHeader cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
									)}
									<FeedTitle cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
								</div>
								<CardFooter
									className={cn(
										"flex flex-col items-start justify-between mt-1 gap-y-1",
										isMobile ? "px-2" : "px-3",
										cardData.imageUrl ? "" : "h-full"
									)}
								>
									<div className="w-full">
										<div className="flex flex-col gap-y-1 px-1">
											{cardData.imageUrl && <FeedTagList cardData={cardData} />}
											{!isMobile && <FeedTimeStamp cardData={cardData} isMobile={isMobile} />}
										</div>
										<FeedImageArea cardData={cardData} isMobile={isMobile} />
									</div>
									{cardData.type !== "promo" ? (
										<FooterButtonGroup
											cardData={cardData}
											isMobile={isMobile}
											isReport={isReport}
											setIsReport={setIsReport}
										/>
									) : (
										<PromoteCardFooter isMobile={isMobile} />
									)}
								</CardFooter>
							</div>
						</Card>
					)}

					<Card
						onClick={() => handleClick()}
						className={cn(
							`cursor-pointer hidden xs:block md:hidden animate-fade-up w-full px-0 !bg-background border-0 border-t rounded-xl 
			  shadow-none transition-all hover:border-foreground/40 hover:shadow-t-xl py-3 gap-2 group relative`,
							isHorizontal === false && isMobile === false ? "xs:hidden" : ""
						)}
					>
						{cardData.type !== "promo" && (
							<FeedCardHeader cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
						)}
						<div className="flex flex-row gap-x-3 mt-3">
							<div
								className={cn(
									"flex flex-col mx-3 w-full justify-between",
									!cardData.imageUrl ? "" : "basis-2/3"
								)}
							>
								<div className="mb-2">
									<FeedTitle cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
									{cardData.type == "promo" && (
										<div className="flex items-center gap-1 text-xs text-foreground/60 dark:text-gray-400">
											<span>Promoted</span>
										</div>
									)}
									<FeedTagList cardData={cardData} />
								</div>
								<>
									{cardData.type !== "promo" && (
										<div className="flex flex-col gap-y-2">
											<FooterButtonGroup
												cardData={cardData}
												isMobile={isMobile}
												isReport={isReport}
												setIsReport={setIsReport}
											/>
											{isReport && (
												<FeedCardReport
													config={config}
													cardData={cardData}
													setIsReport={setIsReport}
												/>
											)}
										</div>
									)}
								</>
							</div>
							<div className="basis-1/3">
								<FeedImageArea cardData={cardData} isMobile={isMobile} />
							</div>
						</div>
						<div className="mx-4">
							{cardData.type === "promo" && <PromoteCardFooter isMobile={isMobile} />}
						</div>
					</Card>
				</>
			)}
			{isHorizontal && (
				<>
					{isReport ? (
						<FeedCardReport config={config} cardData={cardData} setIsReport={setIsReport} />
					) : (
						<Card
							className={`animate-fade-up w-full px-0 !bg-background border-0 border-t rounded-xl shadow-none transition-all hover:border-foreground/40 hover:shadow-t-xl py-3 gap-2 group relative`}
						>
							{cardData.type !== "promo" && (
								<FeedCardHeader cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
							)}
							<div className="flex flex-row gap-x-3 mt-3">
								<div
									className={cn(
										"flex flex-col mx-3 w-full justify-between",
										!cardData.imageUrl ? "" : "basis-2/3"
									)}
									onClick={() => handleClick()}
								>
									<div className="mb-2">
										<FeedTitle cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
										{cardData.type == "promo" && (
											<div className="flex items-center gap-1 text-xs text-foreground/60 dark:text-gray-400">
												<span>Promoted</span>
											</div>
										)}
										<FeedTagList cardData={cardData} />
									</div>
									<>
										{cardData.type !== "promo" && (
											<div className="flex flex-col gap-y-2">
												<FooterButtonGroup
													cardData={cardData}
													isMobile={isMobile}
													isReport={isReport}
													setIsReport={setIsReport}
												/>
												{isReport && (
													<FeedCardReport
														config={config}
														cardData={cardData}
														setIsReport={setIsReport}
													/>
												)}
											</div>
										)}
									</>
								</div>
								<div className="basis-1/3">
									<FeedImageArea cardData={cardData} isMobile={isMobile} />
								</div>
							</div>
							<div className="mx-4">
								{cardData.type === "promo" && <PromoteCardFooter isMobile={isMobile} />}
							</div>
						</Card>
					)}
				</>
			)}
		</>
	);
}

function FeedCardHeader({
	cardData,
	isMobile,
	isPhone,
}: {
	cardData: CardData;
	isMobile: boolean;
	isPhone: boolean;
}) {
	const {avatar, techIcon} = cardData;

	return (
		<div className="flex justify-between mr-4 items-center w-full">
			<div className="flex truncate overflow-hidden whitespace-nowrap">
				<div className="flex flex-row items-center justify-between px-4 w-fit">
					<div className="flex items-center gap-2">
						{techIcon && (
							<Avatar className="size-8">
								<AvatarImage src={techIcon} alt="Tech icon" />
							</Avatar>
						)}
						{avatar && (
							<Avatar className="size-8">
								<AvatarImage
									src={avatar}
									alt="Avatar"
									className="rounded-sm object-cover aspect-square"
								/>
							</Avatar>
						)}
					</div>
				</div>
				{isMobile && <FeedTimeStamp cardData={cardData} isMobile={isMobile} />}
			</div>
			<FeedAction cardData={cardData} isMobile={isMobile} isPhone={isPhone} />
		</div>
	);
}

function FeedAction({
	cardData,
	isPhone,
	isMobile,
}: {
	cardData: CardData;
	isPhone: boolean;
	isMobile: boolean;
}) {
	const router = useRouter();
	return (
		<div
			className={cn(
				"flex items-center gap-1 ",
				isMobile ? "opacity-100" : "opacity-0 group-hover:opacity-100 transition-opacity"
			)}
		>
			<Button
				variant="default"
				size="sm"
				onClick={(e) => {
					e.stopPropagation();
					e.preventDefault();
					router.push("/posts/" + cardData.id);
				}}
				className={`text-xs bg-foreground/90 hover:bg-foreground text-background px-3" text-md font-bold hover:shadow-2xl`}
			>
				{!isPhone && "Read Post"} <ExternalLink className="size-4" strokeWidth={3} />
			</Button>
			<Button
				variant="ghost"
				size="icon"
				className="size-6 hover:bg-foreground/10 dark:hover:bg-foreground/10"
			>
				<EllipsisVertical className="size-4" />
			</Button>
		</div>
	);
}

function FeedTitle({
	cardData,
	isPhone,
	isMobile,
}: {
	cardData: CardData;
	isPhone: boolean;
	isMobile: boolean;
}) {
	const {title} = cardData;

	return (
		<CardContent className={`mb-3 !w-full ${isMobile && !isPhone ? "px-0" : "px-3"} mt-1`}>
			<div className="text-left">
				{title && (
					<h2
						className={`text-lg font-bold text-gray-900 dark:text-gray-100 line-clamp-3 text-ellipsis ${
							isMobile ? "text-base" : "text-xl"
						}`}
					>
						{title}
					</h2>
				)}
			</div>
		</CardContent>
	);
}

function FeedImageArea({cardData, isMobile}: {cardData: CardData; isMobile: boolean}) {
	const {imageUrl, title, description} = cardData;
	return (
		<AspectRatio ratio={isMobile ? 12 / 9 : 15 / 8} className="!w-full ">
			{imageUrl ? (
				<Image
					src={imageUrl}
					alt={title || "Card image"}
					className="object-cover !w-full rounded-lg !h-full"
				/>
			) : (
				<div className="text-sm font-normal line-clamp-6 !w-full">{description}</div>
			)}
		</AspectRatio>
	);
}

function FeedTagList({cardData}: {cardData: CardData}) {
	const {tags} = cardData;
	const tagContainerRef = useRef<HTMLDivElement>(null);
	const [remainingTagsCount, setRemainingTagsCount] = useState(0);

	useEffect(() => {
		if (tagContainerRef.current && tags) {
			const container = tagContainerRef.current;
			const tagsElements = container.getElementsByTagName("button");
			let visibleCount = 0;

			for (let i = 0; i < tagsElements.length; i++) {
				const tag = tagsElements[i];
				const isOverflowing = tag.offsetTop > container.offsetTop;
				if (isOverflowing) break;
				visibleCount++;
			}

			setRemainingTagsCount(
				tagsElements.length > visibleCount ? tagsElements.length - visibleCount + 1 : 0
			);
		}
	}, [tags]); // Memoized dependency

	const visibleTags = React.useMemo(
		() => (tags ? tags.slice(0, tags.length - remainingTagsCount) : []),
		[tags, remainingTagsCount]
	);

	return (
		<>
			{tags && tags.length > 0 && (
				<div ref={tagContainerRef} className="flex flex-wrap gap-1">
					{visibleTags.map((tag, index) => (
						<Button
							key={index}
							variant="outline"
							className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground/30 dark:border-foreground px-2 py-0 whitespace-nowrap"
							disabled
						>
							#{tag.toLocaleLowerCase()}
						</Button>
					))}
					{remainingTagsCount > 0 && (
						<Button
							variant="outline"
							className="text-xs h-6 font-normal !rounded-sm text-foreground dark:text-foreground border-foreground dark:border-foreground px-2 py-0 whitespace-nowrap"
							disabled
						>
							+{remainingTagsCount}
						</Button>
					)}
				</div>
			)}
		</>
	);
}

function FeedTimeStamp({cardData, isMobile}: {cardData: CardData; isMobile: boolean}) {
	const {timestamp, readTime, type, squads, username} = cardData;

	return (
		<div className="flex flex-col w-full">
			{isMobile && (
				<>
					{squads ? (
						<div>{<span className="font-bold">{squads}</span>}</div>
					) : (
						<div>{<span className="font-bold">{username}</span>}</div>
					)}
				</>
			)}
			{(timestamp || readTime) && type !== "promo" ? (
				<div
					className={cn(
						`flex items-center gap-1 text-xs text-foreground/60 dark:text-gray-400 `,
						isMobile ? "" : "mb-2"
					)}
				>
					{timestamp && <span>{timestamp}</span>}
					{timestamp && readTime && <span>•</span>}
					{readTime && <span>{readTime}</span>}
				</div>
			) : (
				!isMobile && (
					<div
						className={`flex items-center gap-1 text-xs text-foreground/60 dark:text-gray-400 mb-2`}
					>
						<span>Promoted</span>
					</div>
				)
			)}
		</div>
	);
}

function FooterButtonGroup({
	cardData,
	isMobile,
	isReport,
	setIsReport,
}: {
	cardData: CardData;
	isMobile: boolean;
	isReport: boolean;
	setIsReport: React.Dispatch<React.SetStateAction<boolean>>;
}) {
	const {interactions} = cardData;
	const [voteStatus, setVoteStatus] = useState<"up" | "down" | null>(null);
	const [voteCount, setVoteCount] = useState<number>(interactions || 0);

	const handleVote = (type: "up" | "down") => {
		if (voteStatus === type) {
			// Undo vote
			setVoteStatus(null);
			setVoteCount(interactions || 0);
			if (type === "down") setIsReport(false);
		} else {
			// Apply new vote
			setVoteStatus(type);
			setVoteCount(type === "up" ? (interactions || 0) + 1 : (interactions || 0) - 1);
			if (type === "down") setIsReport(true);
		}
	};

	return (
		<div className="flex justify-between items-center mt-1 w-full">
			<ButtonGroup>
				<ButtonGroupItem
					variant="upvote"
					count={voteCount}
					active={voteStatus === "up"}
					onClick={() => handleVote("up")}
					isMobile={isMobile}
					className={isMobile ? "!px-8 size-9" : "p-0"}
				/>
				<ButtonGroupItem
					variant="downvote"
					active={voteStatus === "down"}
					isMobile={isMobile}
					onClick={() => handleVote("down")}
					className={isMobile ? "!px-5 size-9" : "p-0 size-8"}
				/>
			</ButtonGroup>
			<Button
				variant="ghost"
				size="sm"
				className={`text-foreground/80 hover:bg-cyan-300/50 hover:text-cyan-800 dark:hover:bg-cyan-900/20 dark:hover:text-cyan-800 dark:brightness-200 brightness-120 flex items-center ${
					isMobile ? "!px-1" : "!px-2"
				}`}
			>
				<MessageSquareText className={isMobile ? "size-6" : "size-5"} /> 4
			</Button>
			<Button
				variant="ghost"
				size="icon"
				className={`text-foreground/80 hover:bg-orange-200 hover:text-orange-600 ${
					isMobile ? "size-7" : "size-8"
				} dark:hover:bg-orange-300/20 dark:hover:text-orange-600`}
			>
				<BookmarkPlus className={isMobile ? "size-6" : "size-5"} />
			</Button>
			<Button
				variant="ghost"
				size="icon"
				className={cn("text-foreground/80", isMobile ? "size-7" : "size-8")}
			>
				<Link className={isMobile ? "size-6" : "size-5"} />
			</Button>
		</div>
	);
}

function PromoteCardFooter({isMobile}: {isMobile: boolean}) {
	return (
		<div className={cn("flex justify-between items-center mt-1 w-full", isMobile ? "mt-3" : "")}>
			<Button
				variant="default"
				size="icon"
				className={`hover:bg-foreground/20 bg-foreground/10 text-foreground/80 size-8`}
			>
				<Repeat className={isMobile ? "size-" : "size-5"} />
			</Button>
			<Button
				variant="default"
				size="sm"
				className={`hover:bg-foreground/20 bg-foreground/10 text-foreground/80 font-bold ${
					isMobile ? "text-base px-2 " : ""
				}`}
			>
				Remove
			</Button>
		</div>
	);
}

export { FeedCard, FeedCardHeader, FeedImageArea, FeedTagList, FeedTitle };
