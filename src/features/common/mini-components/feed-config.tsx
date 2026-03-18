"use client";

import { useState } from 'react';

import {
  Star,
  Trash2,
} from 'lucide-react';

import { DailyInputComplex } from '@/components/customs';
import { Button } from '@/components/ui/button';

const icons = ["⚙️", "🐱", "🌿", "☕", "🔥", "📦", "⚙️", "🐙", "🐋", "💡", "📁", "🚀"];

export default function FeedConfig() {
	const [feedName, setFeedName] = useState("My new feed");
	const [selectedIcon, setSelectedIcon] = useState(1); // Cat icon selected by default
	const [isDefault, setIsDefault] = useState(false);

	const maxLength = 50;

	return (
		<div className="w-full p-4 flex flex-col gap-4">
			{/* Feed Name Section */}
			<div className="space-y-3">
				<div>
					<h2 className="text-lg font-semibold text-gray-900">Feed name</h2>
					<p className="text-sm text-gray-600">
						Choose a name that reflects the focus of your feed.
					</p>
				</div>
				<div className="relative w-full max-w-[280px]">
					<DailyInputComplex
						value={feedName}
						onChange={(e) => setFeedName(e.target.value)}
            classNameContainer=' w-full'
						maxLength={maxLength}
						placeholder="My new feed"
						id={"enter_feed_name"}
						titleInput={"Enter feed name"}
					/>
					<span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">
						{feedName.length}
					</span>
				</div>
			</div>

			{/* Choose Icon Section */}
			<div className="flex flex-col gap-2">
				<h2 className="text-lg font-semibold text-gray-900">Choose an icon</h2>
				<div className="flex flex-wrap gap-3">
					{icons.map((icon, index) => (
						<Button
							key={index}
							onClick={() => setSelectedIcon(index)}
							className={`w-12 h-12 rounded-xl border bg-muted hover:bg-muted flex items-center justify-center text-xl transition-all ${
								selectedIcon === index
									? " border-blue-500"
									: "border-transparent"
							}`}
						>
							{icon}
						</Button>
					))}
				</div>
			</div>

			{/* Set as Default Section */}
			<div className="flex flex-col gap-2 mb-4">
				<div>
					<h2 className="text-lg font-semibold text-gray-900">Set as your default feed</h2>
					<p className="text-sm text-gray-600">
						Make this feed the first one you see every time you open daily.dev.
					</p>
				</div>
				<Button
					variant="outline"
          disabled
					onClick={() => setIsDefault(!isDefault)}
					className={`flex items-center gap-2 rounded-xl w-fit ${
						isDefault ? "bg-yellow-50 border-yellow-300 text-yellow-700" : ""
					}`}
				>
					<Star className={`w-4 h-4 ${isDefault ? "fill-yellow-400 text-yellow-400" : ""}`} />
					Make default
				</Button>
			</div>

			{/* Delete Feed Section */}
			<div className="flex flex-col gap-2 mb-4 pt-4 border-t border-border">
				<div>
					<h2 className="text-lg font-semibold text-gray-900">Delete feed</h2>
					<p className="text-sm text-gray-600">
						Permanently remove this feed and all its settings. This action cannot be undone.
					</p>
				</div>
				<Button
					variant="secondary"
					className="flex bg-muted hover:bg-muted w-fit items-center gap-2 text-muted-foreground"
				>
					<Trash2 className="w-4 h-4" />
					<span className='mt-1'>Delete feed</span>
				</Button>
			</div>
		</div>
	);
}
