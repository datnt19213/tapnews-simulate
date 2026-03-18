"use client";
import {
  Bell,
  Flame,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import Image from '@/components/customs/Image';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import PageContainer from '@/providers/page-container';

export default function Notification() {
	const notifications = [
		{
			id: 1,
			type: "social",
			users: [
				{name: "Insane Logger", avatar: "/placeholder.svg?height=32&width=32", initials: "IL"},
			],
			action: "shared a new post on",
			target: "Game Developers",
			description: "",
			content: {
				title: "Blender hard light vs soft light in 2min",
				thumbnail: "/placeholder.svg?height=60&width=60",
			},
			timestamp: "2h",
		},
		{
			id: 2,
			type: "social",
			users: [
				{
					name: "Michal Poczwardowski",
					avatar: "/placeholder.svg?height=32&width=32",
					initials: "MP",
				},
			],
			action: "shared a new post on",
			target: "Engineering Leadership",
			description: "On Nodding — Overconfidence Over Coffee",
			content: {
				title: "On Nodding — Overconfidence Over Coffee",
				thumbnail: "/placeholder.svg?height=60&width=60",
			},
			timestamp: "4h",
		},
		{
			id: 3,
			type: "alert",
			title: "Oh no! Your 3 day streak has been broken",
			description: "Click here if you wish to restore your streak",
			timestamp: "6h",
		},
		{
			id: 4,
			type: "alert",
			title: "Oh no! Your 3 day streak has been broken",
			description: "Click here if you wish to restore your streak",
			timestamp: "8h",
		},
		{
			id: 5,
			type: "alert",
			title: "Oh no! Your 3 day streak has been broken",
			description: "Click here if you wish to restore your streak",
			timestamp: "10h",
		},
		{
			id: 6,
			type: "alert",
			title: "Oh no! Your 3 day streak has been broken",
			description: "Click here if you wish to restore your streak",
			timestamp: "12h",
		},
		{
			id: 7,
			type: "alert",
			title: "Oh no! Your 3 day streak has been broken",
			description: "Click here if you wish to restore your streak",
			timestamp: "14h",
		},
		{
			id: 8,
			type: "system",
			title: "Welcome to your new notification center!",
			description:
				"The notification system notifies you of important events such as replies, mentions, updates etc.",
			timestamp: "1d",
		},
	];
	const router = useRouter();
	function handleQuickLink(url: any): void {
		router.push(url);
	}

	const renderSocialNotification = (notification: any, index: number) => (
		<div className="flex items-start space-x-3 hover:bg-muted cursor-pointer transition-all">
			{/* User Avatars */}
			<div className="flex -space-x-2">
				<Image
					src="https://avatars.githubusercontent.com/u/810438?v=4"
					alt="User Avatar"
					className="w-8 h-8 rounded-full"
				/>
				{/* Platform/Category Icons */}
			</div>

			{/* Notification Content */}
			<div className="flex-1 min-w-0">
				<div className="text-sm text-muted-foreground mb-2">
					<span className="font-semibold text-black dark:text-white">{notification.users[0].name}</span>{" "}
					{notification.action}{" "}
					<span className="font-semibold text-black dark:text-white">{notification.target}</span>
				</div>

				{notification.description && (
					<div className="text-sm text-gray-500 mb-3">{notification.description}</div>
				)}

				{/* Content Card */}
				<Card
					className="bg-transparent shadow-none border border-border"
					onClick={() => handleQuickLink(notification.content.url)}
				>
					<CardContent className="p-3">
						<div className="flex items-center space-x-3">
							<div className="w-12 h-12  rounded-lg flex items-center justify-center overflow-hidden">
								<Image
									src={notification.content.thumbnail || "/placeholder.svg"}
									alt="Content thumbnail"
									className="w-full h-full object-cover"
								/>
							</div>
							<div className="flex-1 min-w-0">
								<h3 className="text-sm font-medium text-black dark:text-white line-clamp-2">
									{notification.content.title}
								</h3>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);

	const renderAlertNotification = (notification: any) => (
		<div className="flex items-start space-x-3 hover:bg-muted cursor-pointer transition-all">
			{/* Alert Icon */}
			<div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
				<Flame className="w-5 h-5 text-pink-600" />
			</div>

			{/* Alert Content */}
			<div className="flex-1 min-w-0">
				<h3 className="text-sm font-semibold text-black dark:text-white mb-1">{notification.title}</h3>
				<p className="text-sm text-muted-foreground">{notification.description}</p>
			</div>
		</div>
	);

	const renderSystemNotification = (notification: any) => (
		<div className="flex items-start space-x-3 hover:bg-muted cursor-pointer transition-all">
			{/* System Icon */}
			<div className="w-8 h-8  rounded-full flex items-center justify-center flex-shrink-0">
				<Bell className="w-5 h-5 text-muted-foreground" />
			</div>

			{/* System Content */}
			<div className="flex-1 min-w-0">
				<h3 className="text-sm font-semibold text-black dark:text-white mb-1">{notification.title}</h3>
				<p className="text-sm text-muted-foreground">{notification.description}</p>
			</div>
		</div>
	);

	return (
		<PageContainer className="max-w-[768px] mx-auto space-y-4 border-l border-r border-border min-h-screen">
			<h1 className="text-2xl font-bold my-6 px-4">Notifications</h1>

			<div className="space-y-4">
				{notifications.map((notification, index) => (
					<Card key={notification.id} className="p-4 !shadow-none bg-transparent hover:bg-muted cursor-pointer transition-all !border-none">
						<CardContent className="p-0 bg-transparent ">
							<div className="flex items-start justify-between">
								<div className="flex-1">
									{notification.type === "social" && renderSocialNotification(notification, index)}
									{notification.type === "alert" && renderAlertNotification(notification)}
									{notification.type === "system" && renderSystemNotification(notification)}
								</div>
								{/* Timestamp */}
								{/* <div className="text-xs text-gray-400 ml-4 flex-shrink-0">{notification.timestamp}</div> */}
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</PageContainer>
	);
}
