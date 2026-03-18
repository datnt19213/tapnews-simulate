import {
  useEffect,
  useState,
} from 'react';

import { getLinkPreview } from 'link-preview-js';
import {
  ExternalLink,
  LucideZap,
} from 'lucide-react';
import {
  AppRouterInstance,
} from 'next/dist/shared/lib/app-router-context.shared-runtime';
import Link from 'next/link';

import Image from '@/components/customs/Image';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import {
  Avatar,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LinkPreview } from '@/configs/common';

import ActionGroup from './action-group';
import ContentSection from './postcontent-section';

interface ContentProps {
	content: string;
	squad: {name?: string; avatar?: string};
	type: "self" | "share" | "video";
	user: {fullName?: string; username?: string; avatar?: string; role?: string | "admin"};
	showRole?: boolean;
	timestamp?: string;
	source: {
		name?: string;
		avatar?: string;
		readTime?: string;
		url: string;
	};
	interactions?: number;
	tags?: string[];
	rt?: AppRouterInstance;
	fid: any;
}

const FeedContentDetail = ({
	content,
	squad,
	type,
	user,
	timestamp,
	showRole = true,
	source,
	tags,
	interactions,
	fid,
	rt,
}: ContentProps) => {
	const [preview, setPreview] = useState<LinkPreview | null>(null);
	useEffect(() => {
		const fetchPreview = async () => {
			getLinkPreview(source.url, {
				imagesPropertyType: "og",
				headers: {
					"user-agent": "googlebot",
					"Accept-Language": "fr-CA",
				},

				timeout: 1000,
			}).then((data) => {
				setPreview(data);
				console.log(data);
			});
		};
		fetchPreview();
	}, []);

	return (
		<div className="feed-content-detail">
			<div className="post-header">
				<div className="flex items-center">
					<Avatar>
						<AvatarImage src={squad.avatar} className="size-8" />
					</Avatar>
					<span className="pl-2 h-5 text-[15px] font-medium text-muted-foreground">
						{squad.name}
					</span>
				</div>
				<div className="flex items-center pt-3">
					<Avatar className="w-fit h-fit !rounded-[18px]">
						<AvatarImage src={user.avatar} className="size-16" />
					</Avatar>
					<div className="flex flex-col pl-4 gap-y-1">
						<div className="flex !items-center gap-x-1 !text-base text-muted-foreground h-6">
							<span className="font-bold shrink truncate text-foreground/75">{user.fullName}</span>
							<span className="text-sm">{user.username}</span>
							<span className="!text-sm flex items-center">• {timestamp}</span>
						</div>
						<div className="flex w-full items-center gap-x-1 h-5">
							<LucideZap className="!size-4 !text-primary" />
							<span className="text-xs font-extrabold">1K</span>
							{showRole && (
								<span className="text-xs font-normal text-primary !bg-primary/10 px-1 py-[2px] my-auto rounded">
									{user.role}
								</span>
							)}
						</div>
					</div>
				</div>
			</div>
			<div className="post-content border rounded-md mt-8 mb-5">
				{preview && (
					<div className="flex max-w-full gap-2 p-4 pt-5 flex-row !justify-between">
						<div className="basis-1/2">
							{preview.title && (
								<a href={source.url} target="blank" className="flex font-bold text-[17px] !pb-4">
									{preview.title}
								</a>
							)}
							<div>
								<div className="text-muted-foreground h-6 text-sm flex items-center gap-x-2">
									<Avatar className="w-fit h-fit !rounded-[18px]">
										<AvatarImage src={source.avatar} className="size-6" />
									</Avatar>
									<span>{source.name}</span>
									<span className="text-[13px] h-[18px]">• {source.readTime}</span>
								</div>
								<Link href={source.url} target="blank">
									<Button
										variant="default"
										size="sm"
										onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
											rt?.push("/posts/" + fid);
										}}
										className="mt-5 text-xs border border-foreground bg-transparent hover:bg-muted text-foreground px-3 text-md font-bold hover:shadow-xl"
									>
										Read Post
										<ExternalLink className="size-4" strokeWidth={3} />
									</Button>
								</Link>
							</div>
						</div>
						<Link className="flex w-full basis-1/2 max-w-[280px]" href={source.url} target="blank">
							{preview.images && preview.images.length > 0 && (
								<AspectRatio ratio={17 / 9}>
									<Image
										src={preview.images[0]}
										alt="Preview"
										className="!rounded-xl !w-full !h-full"
									/>
								</AspectRatio>
							)}
						</Link>
					</div>
				)}
				<ContentSection content={content} tags={tags} type={type} />
			</div>
			<ActionGroup interactions={interactions} />
		</div>
	);
};

export default FeedContentDetail;
