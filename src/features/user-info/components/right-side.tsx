"use client";
import {
  Github,
  Plus,
} from 'lucide-react';

import Image from '@/components/customs/Image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const RightSide = () => {
	const handleCopyLink = () => {
		navigator.clipboard.writeText("https://dly.to/yckKiOdBGW1");
	};
	return (
		<div className="w-full md:max-w-[340px] md:min-w-[340px] mx-auto bg-white dark:bg-background">
			{/* Header */}
			<div className="flex items-center justify-between px-4 pt-2">
				<h1 className="text-xl font-semibold">Profile</h1>
				<Button variant="secondary" size="sm" className='!text-base !font-semibold shadow-none hover:!bg-muted !text-muted-foreground h-8'>
					Edit profile
				</Button>
			</div>

			<div className="p-4 space-y-6">
				{/* Profile Avatar and Info */}
				<div className="space-y-4">
					<div className="flex items-center justify-start rounded-[18px] bg-muted">
						<Image
							src="https://media.daily.dev/image/upload/s--POqnH7nQ--/f_auto/v1722253758/Create_new_Squad_xe4jvz"
							alt="avatar"
							className="w-20 h-20 rounded-[18px] border-4 border-white dark:border-background"
						/>
					</div>

					<div className="space-y-1">
						<h2 className="text-xl font-bold">Last_Lactuca</h2>
						<div className="flex items-center gap-2 text-sm text-gray-500">
							<span>@datnguyengw</span>
							<span>•</span>
							<span>Joined August 2022</span>
						</div>
					</div>
				</div>

				{/* Stats */}
				<div className="space-y-2">
					<div className="flex items-center gap-4 text-sm">
						<span>
							<span className="font-semibold text-black dark:text-white">0</span>{" "}
							<span className="text-muted-foreground">Followers</span>
						</span>
						<span>
							<span className="font-semibold text-black dark:text-white">1</span>{" "}
							<span className="text-muted-foreground">Following</span>
						</span>
					</div>
					<div className="flex items-center gap-4 text-sm">
						<span>
							<span className="font-semibold text-black dark:text-white">10</span>{" "}
							<span className="text-muted-foreground">Reputation</span>
						</span>
						<span>
							<span className="font-semibold text-black dark:text-white">0</span>{" "}
							<span className="text-muted-foreground">Views</span>
						</span>
						<span>
							<span className="font-semibold text-black dark:text-white">0</span>{" "}
							<span className="text-muted-foreground">Upvotes</span>
						</span>
					</div>
				</div>

				{/* Add Bio Button */}
				<Button variant="outline" className="w-fit h-10 dark:border-white border-border hover:!bg-muted hover:!text-black dark:hover:!text-white">
					<Plus className="h-4 w-4 mr-2" />
					Add bio
				</Button>

				{/* Social Handle */}
				<Button variant="outline" className="border-border dark:border-white h-10 flex items-center gap-2 hover:!bg-muted hover:!text-black dark:hover:!text-white">
					<Github className="h-4 w-4" />
					<span className="text-sm text-muted-foreground dark:text-white font-semibold">@datnt19213</span>
				</Button>

				{/* Active Squads */}
				<div className="space-y-3">
					<h3 className="text-sm font-medium text-gray-700">Active in these Squads</h3>
					<div className="flex items-center gap-2">
						<Button variant="outline" size="sm" className="h-10 w-10 p-0 border !border-border hover:!bg-muted hover:!text-black dark:hover:!text-white" >
							<Plus className="h-4 w-4" />
						</Button>
						<Input className="flex-1 h-10 pointer-events-none cursor-default border !border-border" disabled />
						<Input className="flex-1 h-10 pointer-events-none cursor-default border !border-border" disabled />
					</div>
				</div>

				{/* Invite Friends */}
				<div className="space-y-4">
					<h3 className="text-lg font-semibold">Invite friends</h3>
					<p className="text-sm text-muted-foreground">
						Invite other developers to discover how easy it is to stay updated with daily.dev
					</p>

					{/* Share Link */}
					<div className="flex items-center gap-2">
						<Input value="https://dly.to/yckKiOdBGW1" readOnly className="flex-1 text-sm h-10 border border-border" />
						<Button onClick={handleCopyLink} className="bg-black dark:bg-white dark:text-black hover:!bg-gray-800 dark:hover:!bg-gray-200 h-10">
							Copy link
						</Button>
					</div>

					{/* Social Share */}
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">Invite via</p>
						<div className="flex items-center gap-4">
							<Button variant="ghost" size="sm" className="p-2 hover:!bg-muted">
								<svg className="h-5 w-5 text-green-600" viewBox="0 0 24 24" fill="currentColor">
									<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
								</svg>
							</Button>
							<Button variant="ghost" size="sm" className="p-2 hover:!bg-muted">
								<svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
									<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
								</svg>
							</Button>
							<Button variant="ghost" size="sm" className="p-2 hover:!bg-muted">
								<svg className="h-5 w-5 text-black dark:text-white" viewBox="0 0 24 24" fill="currentColor">
									<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
								</svg>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
