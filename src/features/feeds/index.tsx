"use client";
import React, {
  Suspense,
  useEffect,
  useState,
} from 'react';

import {
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  ExternalLink,
  X,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import ModalAdvance from '@/components/customs/ModalAdvance';
import { Button } from '@/components/ui/button';
import {
  bestItems,
  mightLikeItems,
  morePostsItems,
  squadData,
  tocItems,
} from '@/configs/common';
import { cn } from '@/lib/utils';
import PageContainer from '@/providers/page-container';
import { useFeedModalStore } from '@/store/state/feed-modal';

import CommentSection from './components/comment-section';
import FeedContentDetail from './components/feedcontent-detail';
import PostNavigation from './components/post-navigation';
import Recommend from './components/recommend-block';
import { SquadCard } from './components/squad-card';
import Table from './components/table';
import UserSection from './components/user-section';

interface CardData {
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
}

type Props = {
	cardData: CardData;
	detailType: "self" | "share" | "video";
	showPostNavigation?: boolean;
	setShowPostNavigation?: (show: boolean) => void;
};

function FeedModal({cardData, detailType}: Props) {
	const {
		title,
		description,
		avatar,
		username,
		timestamp,
		readTime,
		interactions,
		squads,
		techIcon,
	} = cardData;
	const {status, closeFeedModal} = useFeedModalStore();
	const content =
		"The post details an individual's comprehensive knowledge management workflow using Obsidian for note-taking. It emphasizes the significance of plaintext files and Markdown, utilizing Vim motions for efficient note creation. The workflow aims to achieve a 'Deeper Life' by maintaining a 'Second Brain' for all personal and professional knowledge. Key components include a well-defined note-taking process, essential plugins, and the importance of open file formats. The author also shares insights on how this systematic approach has enhanced clarity, organization, and the ease of retrieving information.";

	const handleClose = () => {
		setShowPostNavigation(false);
		closeFeedModal();
	};

	const [showPostNavigation, setShowPostNavigation] = useState(false);

	const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
		const scrollTop = e.currentTarget.scrollTop;
		setShowPostNavigation(scrollTop > 80);
	};

	useEffect(() => {
		if (window && typeof window !== "undefined" && !status) {
			window.history.replaceState(null, "", "/");
		}
	}, [status]);

	return (
		<ModalAdvance
			open={status}
			onClose={handleClose}
			type="modal"
			pos="center"
			containerClassName="items-end md:items-center"
			className="!rounded-2xl !h-[95vh] max-w-[1020px] min-h-[350px] mx-auto p-0"
		>
			<div onScroll={handleScroll} className="overflow-y-auto h-full scrollbar-none !rounded-2xl">
				<DetailContent
					cardData={cardData}
					detailType={detailType}
					type="modal"
					showPostNavigation={showPostNavigation}
					setShowPostNavigation={setShowPostNavigation}
				/>
			</div>
		</ModalAdvance>
	);
}
export default FeedModal;

export const DetailContent: React.FC<Props & {type: "page" | "modal"}> = ({
	cardData,
	detailType,
	type,
	showPostNavigation,
	setShowPostNavigation,
}) => {
	const {
		title,
		description,
		avatar,
		username,
		timestamp,
		readTime,
		interactions,
		squads,
		techIcon,
	} = cardData;
	const {status, closeFeedModal} = useFeedModalStore();
	const router = useRouter();
	const content =
		"The post details an individual's comprehensive knowledge management workflow using Obsidian for note-taking. It emphasizes the significance of plaintext files and Markdown, utilizing Vim motions for efficient note creation. The workflow aims to achieve a 'Deeper Life' by maintaining a 'Second Brain' for all personal and professional knowledge. Key components include a well-defined note-taking process, essential plugins, and the importance of open file formats. The author also shares insights on how this systematic approach has enhanced clarity, organization, and the ease of retrieving information.";

	const handleClose = () => {
		setShowPostNavigation?.(false);
		closeFeedModal();
	};

	function renderContent() {
		return (
			<div className="!relative z-[2] !rounded-2xl ">
				<PostNavigation
					closeFeedModal={handleClose}
					showPostNavigation={showPostNavigation || false}
				/>
				<div className="w-full relative flex-1 md:flex-row md:pb-0 flex flex-col pb-6">
					<div className="relative flex min-w-0 flex-1 flex-col px-4 md:px-8">
						<div className="flex gap-x-2 py-6">
							<Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
								<ChevronLeft className="size-7" strokeWidth={1.2} />
							</Button>
							<Button className="!bg-background hover:!bg-muted text-muted-foreground hover:text-foreground shadow-none h-10 w-10 !p-0">
								<ChevronRight className="size-7" strokeWidth={1.2} />
							</Button>
						</div>
						<FeedContentDetail
							rt={router}
							content={content}
							squad={{
								name: "nuxtandvue",
								avatar:
									"https://media.daily.dev/image/upload/s--AQhhKEtm--/f_auto/v1735316658/squads/a41f99d2-8439-4100-a646-848ba12512f6",
							}}
							type={detailType}
							user={{
								fullName: "Ismael garcia",
								username: "@leamsigc",
								avatar: "https://avatars.githubusercontent.com/u/23272293?v=4",
								role: "Admin",
							}}
							source={{
								name: "nuxt_source",
								avatar:
									"https://media.daily.dev/image/upload/t_logo,f_auto/v1/logos/b35a100e22dc4eddbddf32c32667a57b",
								readTime: readTime,
								url: "https://vercel.com/blog/how-were-adapting-seo-for-llms-and-ai-search",
							}}
							timestamp={timestamp}
							interactions={interactions}
							tags={["#nuxt", "#vue", "#nuxtjs", "#vuejs"]}
							fid={cardData.id}
						/>
						<CommentSection />
					</div>

					<div className="mb-6 border-l md:mb-0 md:w-[21.25rem] md:max-w-[21.25rem] flex flex-col gap-6 px-4 w-full max-w-full">
						<div
							className={cn(
								"justify-between items-center hidden md:flex pt-6 w-full",
								detailType == "share" ? "justify-end" : "justify-between"
							)}
						>
							{detailType == "self" && (
								<Button
									variant="default"
									onClick={(e) => {
										e.stopPropagation();
										e.preventDefault();
										router.push("/posts/" + cardData.id);
									}}
									className={`text-[15px] bg-foreground/90 hover:bg-foreground text-background px-3 h-10 text-md rounded-xl font-bold hover:shadow-2xl`}
								>
									<ExternalLink className="size-6" strokeWidth={1.8} />
									Read post
								</Button>
							)}
							{detailType == "video" && (
								<Button
									variant="default"
									className={`text-[15px] bg-foreground/90 hover:bg-foreground text-background px-3 h-10 text-md rounded-xl font-bold hover:shadow-2xl`}
								>
									<ExternalLink className="size-6" strokeWidth={1.8} />
									Watch video
								</Button>
							)}
							<div>
								<Button className="bg-transparent text-foreground shadow-none hover:bg-muted size-10 rounded-lg">
									<EllipsisVertical className="size-7" strokeWidth={1.2} />
								</Button>
								<Button
									className="bg-transparent text-foreground shadow-none hover:bg-muted size-10 rounded-lg"
									onClick={() => handleClose()}
								>
									<X className="size-7" strokeWidth={1.2} />
								</Button>
							</div>
						</div>
						{detailType == "self" ? (
							<UserSection data={cardData} />
						) : (
							<SquadCard type="complex" {...squadData} />
						)}
						<Recommend />
						{detailType == "self" && (
							<Table title="Table of contents" items={tocItems} type="toc" />
						)}
						<Table
							title="You might like"
							items={mightLikeItems}
							type="mightLike"
							onViewAll={() => console.log("View all clicked")}
						/>
						<Table title="Best discussions" items={bestItems} type="best" />
						<Table title="More posts from Vuejs&Nuxtjs" items={morePostsItems} type="morePosts" />
					</div>
				</div>
			</div>
		);
	}

	return (
		<>
			{type === "modal" && <Suspense fallback={<div>Loading...</div>}>{renderContent()}</Suspense>}
			{type === "page" && (
				<PageContainer className="max-w-[1020px] mx-auto">{renderContent()}</PageContainer>
			)}
		</>
	);
};
