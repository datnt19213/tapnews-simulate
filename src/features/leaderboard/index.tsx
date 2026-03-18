import {FlexLayout, GridLayout} from "@/components/customs";
import {BreadcrumbList} from "@/components/customs/Breadcrumb";
import PageContainer from "@/providers/page-container";
import {House, Zap} from "lucide-react";
import React from "react";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {BannerInfoShort} from "@/components/customs/BannerInfoShort";

const sample = [
	{
		name: "Ido Shamun",
		followers: 134700,
		username: "@mdashanun",
		score: 1347,
		country: "Israel",
		primary_tech: "Web Development",
	},
	{
		name: "Nimrod Kramer",
		followers: 108300,
		username: "@cramer",
		score: 1083,
		country: "USA",
		primary_tech: "Machine Learning",
	},
	{
		name: "Da Hoang Dinh Tian",
		followers: 752,
		username: "@10biende",
		score: 752,
		country: "Vietnam",
		primary_tech: "Mobile Development",
	},
	{
		name: "Dan Nguyen",
		followers: 110,
		username: "@dan_mbe",
		score: 506,
		country: "Canada",
		primary_tech: "Backend Engineering",
	},
	{
		name: "Mouad Dadda",
		followers: 13700,
		username: "@camnouad_dadda",
		score: 471,
		country: "Morocco",
		primary_tech: "Cloud Computing",
	},
	{
		name: "Roberto Umbelino",
		followers: 12200,
		username: "@robertoumbelino",
		score: 405,
		country: "Brazil",
		primary_tech: "DevOps",
	},
	{
		name: "Anmol Baranwal",
		followers: 16400,
		username: "@anmalboraray",
		score: 378,
		country: "India",
		primary_tech: "Frontend Development",
	},
	{
		name: "Denis Bolkovskis",
		followers: 49200,
		username: "@denisb",
		score: 648,
		country: "Lithuania",
		primary_tech: "Cybersecurity",
	},
	{
		name: "Aria Patry",
		followers: 40200,
		username: "@ariapatry",
		score: 644,
		country: "France",
		primary_tech: "UX Design",
	},
	{
		name: "Mihai Popescu",
		followers: 5800,
		username: "@mihaipm",
		score: 575,
		country: "Romania",
		primary_tech: "Database Management",
	},
	{
		name: "Md Anisul Haque",
		followers: 10,
		username: "@anisuldev",
		score: 212,
		country: "Bangladesh",
		primary_tech: "AI Research",
	},
	{
		name: "Raqib Nur",
		followers: 12100,
		username: "@raqibur",
		score: 250,
		country: "Pakistan",
		primary_tech: "Blockchain",
	},
];

const breakpoints = [
	{
		minWidth: 0,
		columns: 1,
	},
	{
		minWidth: 1020,
		columns: 2,
	},
	{
		minWidth: 1668,
		columns: 3,
	},
];

export const LeaderBoard = () => {
	return (
		<PageContainer className="w-full flex flex-col gap-4 px-0 sm:!px-6 lg:!px-10">
			<BreadcrumbList
      className="mt-10 !text-lg hidden sm:flex"
				items={[
					{label: <House className="w-6 h-6 text-muted-foreground" />, href: "/leaderboard"},
					{label: <span className="text-muted-foreground">Leaderboard</span>, href: "/leaderboard", isCurrent: true},
				]}
			/>
			<GridLayout breakpoints={breakpoints} className="sm:!gap-6">
				<BannerLeaderboard
					title="Highest reputation"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Longest streak"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Highest post views"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Most upvoted"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Most referrals"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Most reading days"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
				<BannerLeaderboard
					title="Most verified employees"
					users={sample
						.slice(0, 10)
						.map((user, index) => ({
							name: user.name,
							score: user.score,
							id: `${index + 1}`,
							avatarUrl: "https://picsum.photos/200/300",
							handle: user.username,
							followers: user.followers,
						}))}
				/>
			</GridLayout>
		</PageContainer>
	);
};

export interface BannerUser {
	id: string;
	name: string;
	handle: string;
	score: number;
	avatarUrl: string;
	followers: number;
}

interface BannerLeaderboardProps {
	users: BannerUser[];
	title: string;
}

function BannerLeaderboard({users, title}: BannerLeaderboardProps) {
	// Sort users by reputation (highest first)
	const sortedUsers = [...users].sort((a, b) => b.score - a.score);

	// Format score number
	const formatBanner = (score: number) => {
		if (score >= 1000) {
			return `${(score / 1000).toFixed(1)}K`;
		}
		return score.toString();
	};

	// Get medal emoji based on rank
	const getMedalEmoji = (index: number) => {
		switch (index) {
			case 0:
				return "🏆";
			case 1:
				return "🥈";
			case 2:
				return "🥉";
			default:
				return null;
		}
	};

	return (
		<Card className="w-full bg-white dark:bg-background sm:bg-muted/80 gap-0 !rounded-none border-t-0 border-l-0 border-r-0 !border-b sm:!border sm:!rounded-[12px] border-border">
			<CardHeader className="">
				<CardTitle className="text-black dark:text-white font-bold text-lg">{title}</CardTitle>
			</CardHeader>
			<CardContent className="gap-2 flex flex-col px-3">
				{sortedUsers.map((user, index) => (
					<div key={user.id} className="flex items-center gap-3 cursor-pointer hover:bg-[#cfd6e6] dark:hover:bg-[#2e323a] rounded-[10px] pl-3 pr-2 transition-all">
           <div className="w-16 text-muted-foreground flex items-center gap-2">
							<span className="font-medium">{formatBanner(user.score)}</span>
							{getMedalEmoji(index) && <span className="text-lg">{getMedalEmoji(index)}</span>}
						</div>
						<BannerInfoShort
            className="!bg-transparent"
							imageSrc={user.avatarUrl}
							title={
								<FlexLayout direction="row" className="gap-2">
									<p className="text-black dark:text-white line-clamp-1">{user.name}</p>
									<div className="flex items-center "><Zap className="w-4 h-4 text-primary" />&nbsp;{formatBanner(user.followers)}</div>
								</FlexLayout>
							}
							subtitle={user.handle}
						/>
						
					</div>
				))}
			</CardContent>
		</Card>
	);
}
