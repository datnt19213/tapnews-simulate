"use client";
import React from 'react';

import {
  Atom,
  Award,
  ChevronLeft,
  Lock,
  MoreHorizontal,
} from 'lucide-react';

import {
  DailyButton,
  FeedCard,
  FlexLayout,
  GridLayout,
} from '@/components/customs';
import Image from '@/components/customs/Image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cardDataList } from '@/configs/common';
import { useIsMobile } from '@/hooks/common';
import PageContainer from '@/providers/page-container';

import { breakpoints } from '../../configs/common';

export const SquadDetail: React.FC<{slug: string}> = ({slug}) => {
	const isBig = useIsMobile(1260);
	const isMobile = useIsMobile(1020);
	const ref = React.useRef<HTMLDivElement>(null);
	const moderators = [
		{
			name: "Ido Shamun",
			role: "Admin",
			avatar: "https://avatars.githubusercontent.com/u/1085848?v=4",
		},
		{
			name: "Ole-Martin",
			role: "Admin",
			avatar: "https://avatars.githubusercontent.com/u/1085848?v=4",
		},
		{
			name: "Philipp Krenn",
			role: "Mod",
			avatar: "https://avatars.githubusercontent.com/u/1085848?v=4",
		},
	];

	const [left, setLeft] = React.useState(0);

	React.useEffect(() => {
		if (ref.current) {
			const rect = ref.current.getBoundingClientRect();
			setLeft(rect.left);
		}
	}, []);

	return (
		<PageContainer className="relative flex flex-col w-full items-start pt-0 sm:pt-0">
      <Button size="icon" className='h-10 bg-transparent hover:!bg-transparent !shadow-none sm:hidden'>
        <ChevronLeft className="text-gray-800 dark:text-white size-5" onClick={() => window.history.back()} />
      </Button>
			<div
				style={{
					backgroundColor: "rgba(255, 255, 255, 0)",
					backgroundImage: isMobile
						? "radial-gradient(at 0% 0%, rgb(192, 132, 252) 0, transparent 35%)"
						: "radial-gradient(at 50% 0%, rgb(192, 132, 252) 0, transparent 35%)",
					position: "absolute",
				}}
				className="w-full h-1/2 mt-10 sm:mt-0"
			></div>
			<div className="w-full relative z-[1] pb-16 px-4">
				<div className="w-full md:max-w-[1020px] mx-auto flex flex-col items-center lg:items-start">
					{/* Main Squad Card */}
					<div ref={ref} className="rounded-2xl py-8 text-center space-y-6">
						{/* Logo */}
						<div className="flex justify-center lg:justify-start">
							<Image
								src="https://avatars.githubusercontent.com/u/1085848?v=4"
								alt="Squad Logo"
								className="h-20 w-20 rounded-full"
							/>
						</div>

						{/* Title and Info */}
						<div className="space-y-2 flex flex-col lg:items-start">
							<h1 className="text-3xl font-bold text-gray-900 dark:text-white">{slug}</h1>
							<div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-600 dark:text-muted-foreground">
								<span>@joindevops</span>
								<span>•</span>
								<span>Created Sep 2023</span>
								<span>•</span>
								<Badge variant="secondary" className="bg-transparent text-purple-700">
									DevOps & Cloud
								</Badge>
							</div>
						</div>

						{/* Featured Squad Badge and Stats */}
						<div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
							<DailyButton className="!bg-purple-600/40 border !text-black dark:!text-white border-purple-500 !font-semibold !text-[15px] hover:bg-purple-600">
								<Atom className="mr-2 !text-black dark:!text-white" /> Featured Squad
							</DailyButton>
							<div className="flex items-center gap-4 text-sm">
								<span>
									<strong className="text-gray-900 dark:text-white">338</strong>{" "}
									<span className="text-gray-600 dark:text-muted-foreground">Posts</span>
								</span>
								<span>
									<strong className="text-gray-900 dark:text-white">40.1K</strong>{" "}
									<span className="text-gray-600 dark:text-muted-foreground">Views</span>
								</span>
								<span>
									<strong className="text-gray-900 dark:text-white">3K</strong>{" "}
									<span className="text-gray-600 dark:text-muted-foreground">Upvotes</span>
								</span>
							</div>
						</div>

						{/* Description */}
						<p className="text-muted-foreground max-w-lg mx-auto lg:text-start lg:mx-0">
							The official daily.dev DevOps community. Led by thought leaders and DevOps experts.
							Join the Squad!
						</p>

						{/* Action Buttons */}
						<div className="flex items-center justify-center lg:justify-start gap-3 flex-wrap">
							<DailyButton className="!bg-black dark:!bg-white !font-semibold !text-[15px] hover:bg-gray-800 text-white dark:text-black">
								Join Squad
							</DailyButton>

							<div className="flex items-center gap-1 border border-border h-10 px-2 rounded-[10px]">
								<div className="flex items-center">
									<Image
										src="https://avatars.githubusercontent.com/u/1085848?v=4"
										alt="avatar"
										className="h-8 w-8 border-2 border-white rounded-full"
									/>
									<Image
										src="https://avatars.githubusercontent.com/u/1085848?v=4"
										alt="avatar"
										className="h-8 w-8 border-2 border-white -ml-2 rounded-full"
									/>
									<Image
										src="https://avatars.githubusercontent.com/u/1085848?v=4"
										alt="avatar"
										className="h-8 w-8 border-2 border-white -ml-2 rounded-full"
									/>
								</div>
								<span className="text-sm font-medium ml-1">6.3K</span>
							</div>

							<DailyButton className="!bg-transparent !shadow-none border !border-border !text-black dark:!text-white !font-semibold !text-[15px] hover:!bg-transparent">
								<Award className="h-4 w-4 mr-2 !text-black dark:!text-white" />
								Award
							</DailyButton>

							<Button
								variant="outline"
								size="icon"
								className="bg-transparent hover:!bg-transparent border !border-border !size-10"
							>
								<MoreHorizontal className="h-4 w-4 !text-black dark:!text-white" />
							</Button>
						</div>

						{/* Moderators Section */}
						<div className="space-y-3">
							<h3 className="text-sm font-medium text-muted-foreground lg:text-left">
								Moderated by
							</h3>
							<div className="flex items-center justify-center lg:justify-start gap-4 flex-wrap">
								{moderators.map((mod, index) => (
									<div
										key={index}
										className="flex items-center gap-2 bg-white/60 dark:!bg-white/10 rounded-[12px] px-3 py-2 border border-border"
									>
										<Image src={mod.avatar} alt={mod.name} className="h-8 w-8 rounded-full" />
										<div className="text-left">
											<div className="text-sm font-medium text-gray-900 dark:text-white">
												{mod.name}
											</div>
											<div className="text-xs text-purple-600 font-medium">{mod.role}</div>
										</div>
									</div>
								))}
								<div className="flex items-center justify-center h-12 w-12 bg-white/60 dark:!bg-white/10 rounded-[12px] border !border-border text-sm font-medium text-gray-600 dark:text-muted-foreground">
									+3
								</div>
							</div>
						</div>
					</div>
					<div className="!w-[98%] md:!max-w-[612px] bg-white dark:bg-background -bottom-[33px] absolute md:!w-full justify-start px-6 border border-border text-nowrap rounded-[12px] flex items-center gap-3 text-gray-500 z-[2]  h-[66px]">
						<Lock className="h-5 !w-5" />
						<span>Join the Squad to create new posts</span>
					</div>
				</div>
				<Separator className="h-1 border-border w-full absolute bottom-0 z-[1]" />

				{/* Posts */}
			</div>
			<FlexLayout className="gap-6 pt-32 px-4 mx-auto">
				<GridLayout breakpoints={breakpoints} className="mx-auto gap-6">
					{cardDataList.map((post, index) => (
						<FeedCard key={index} cardData={post} isPhone={false} isMobile={false} />
					))}
				</GridLayout>
			</FlexLayout>
		</PageContainer>
	);
};
