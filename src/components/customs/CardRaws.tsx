import {
  ArrowBigDown,
  ArrowBigUp,
  Heart,
  MessageSquareText,
  MoreVertical,
  Pen,
  Share,
  Trash,
} from 'lucide-react';

import {
  Card,
  CardContent,
} from '@/components/ui/card';

import { Button } from '../ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../ui/popover';
import Image from './Image';
import { ProgressRebase } from './ProgressRebase';
import { cn } from '@/lib/utils';

interface CardStateRetangleProps {
	value: number;
	label: string;
	icon?: React.ReactNode;
}

export const CardStstusRectangle = ({value, label, icon}: CardStateRetangleProps) => {
	return (
		<Card className="border border-border rounded-lg shadow-none bg-transparent h-[70px] max-w-[160px] w-full p-0">
			<CardContent className="p-3">
				<div className="flex flex-col">
					<div className="!text-lg font-bold text-black dark:text-white">{value}</div>
					<div className="!text-sm text-muted-foreground flex items-center gap-1">
						{label} {icon}
					</div>
				</div>
			</CardContent>
		</Card>
	);
};

export interface CardStatusProgressLineProps {
	name: string;
	percentage: number;
}

export const CardStatusProgressLine = ({name, percentage}: CardStatusProgressLineProps) => {
	return (
		<div className="pt-1 w-full border border-border bg-transparent !rounded-[8px] overflow-hidden">
			<div className="flex justify-between items-center px-2">
				<span className="!text-[15px] !font-semibold text-gray-700 dark:text-white/80">{name}</span>
				<span className="!text-[15px] !font-semibold text-black dark:text-white">
					{percentage}%
				</span>
			</div>
			<ProgressRebase
				value={percentage}
				indicatorClassName="bg-black dark:bg-white rounded-r-full"
				className="h-1 bg-transparent rounded-none"
			/>
		</div>
	);
};

export interface CardCommentsProps {
	title: string;
	username: string;
	handle: string;
	modifiedTime: string;
	likes: number;
	avatarSrc: string;
	avatarFallback: string;
	commentText: string;
	containerClassName?: string;
}

export const CardComments: React.FC<CardCommentsProps> = ({
	title,
	username,
	handle,
	modifiedTime,
	likes,
	avatarSrc,
	avatarFallback,
	commentText,
	containerClassName,
}) => {
	return (
		<Card className={cn("w-full max-w-2xl !font-normal mx-auto bg-transparent rounded-none border-none shadow-none", containerClassName)}>
			<CardContent className="p-4 space-y-4">
				{/* Header */}
				<div className="text-sm text-muted-foreground">
					Commented on <span className="!font-semibold">{title}</span>
				</div>

				{/* User Info */}
				<div className="flex items-center gap-3">
					<Image
						src={avatarSrc}
						alt={username}
						fallbackSrc={avatarFallback}
						className="w-12 h-12 rounded-[30%]"
					/>
					<div className="flex-1">
						<div className="flex items-center gap-2">
							<span className="font-semibold text-black dark:text-white">{username}</span>
							<span className="text-muted-foreground  text-sm">@{handle}</span>
							<span className="text-muted-foreground">•</span>
							<span className="text-muted-foreground text-sm">Modified {modifiedTime}</span>
						</div>
						<div className="flex items-center gap-1 mt-1">
							<Heart className="h-4 w-4 text-red-500 fill-red-500" />
							<span className="text-sm font-medium text-black dark:text-white">{likes}</span>
						</div>
					</div>
				</div>

				{/* Comment Text */}
				<div className="text-muted-foreground leading-relaxed">
					{commentText ||
						"How i can perf when a page i got 5 API called? (usually for checkout - payment process), I said my BE partners that 'Your api need to combo handle it, too heavy on my FE', but they said 'that your work, you must be handle them' lol"}
				</div>

				{/* Action Buttons */}
				<div className="flex items-center gap-1 pt-2">
					<Button variant="ghost" size="icon" className="bg-transparent hover:!bg-muted !size-8">
						<ArrowBigUp className="!size-5 group-hover:!text-black dark:hover:!text-white" />
					</Button>
					<Button variant="ghost" size="icon" className="bg-transparent hover:!bg-muted !size-8">
						<ArrowBigDown className="!size-5 group-hover:!text-black dark:hover:!text-white" />
					</Button>
					<Button variant="ghost" size="icon" className="bg-transparent hover:!bg-muted !size-8">
						<MessageSquareText className="!size-5 group-hover:!text-black dark:hover:!text-white" />
					</Button>
					<Button variant="ghost" size="icon" className="bg-transparent hover:!bg-muted !size-8">
						<Share className="!size-5 group-hover:!text-black dark:hover:!text-white" />
					</Button>
					<Popover>
						<PopoverTrigger asChild>
							<Button
								variant="ghost"
								size="icon"
								className="bg-transparent hover:!bg-muted !size-8"
							>
								<MoreVertical className="!size-5 hover:!text-black dark:hover:!text-white" />
							</Button>
						</PopoverTrigger>
						<PopoverContent side='bottom' align='end' className='!max-w-fit !p-0 bg-gray-100 dark:bg-popover'>
							<Button
								variant="ghost"
								className="w-full h-10 bg-transparent hover:!bg-muted justify-start flex items-center gap-2 hover:!text-black dark:hover:!text-white"
							>
								<Pen className="!size-5 hover:!text-black dark:hover:!text-white" /> Edit
								comment
							</Button>
							<Button
								variant="ghost"
								className="w-full h-10 bg-transparent hover:!bg-muted justify-start flex items-center gap-2 hover:!text-black dark:hover:!text-white"
							>
								<Trash className="!size-5 hover:!text-black dark:hover:!text-white" /> Delele
								comment
							</Button>
						</PopoverContent>
					</Popover>
				</div>
			</CardContent>
		</Card>
	);
};
