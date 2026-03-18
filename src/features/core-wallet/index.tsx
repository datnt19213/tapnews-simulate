"use client";

import {
  Diamond,
  FileText,
  Info,
  Minus,
  Plus,
  ScrollText,
  ShoppingCart,
  Wallet,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import PageContainer from '@/providers/page-container';

export default function CoreWallet() {
	const router = useRouter();

	function handleBuyCores() {
		router.push("/core");
	}

	return (
		<PageContainer className="max-w-[1020px] max-[1020px]:!pt-0 mx-auto border-l border-r border-border min-h-screen">
			<div className="mx-auto">
				<div className="grid min-[1020px]:grid-cols-3">
					{/* Left Column - Core Wallet */}
					<div className="min-[1020px]:col-span-2 space-y-6 border-r border-border p-4 min-h-screen">
						{/* Header */}
						<div className="flex items-center justify-between border-b pb-4">
							<h1 className="text-2xl font-bold">Core wallet</h1>
							<Button
								className="bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
								onClick={handleBuyCores}
							>
								Buy Cores
							</Button>
						</div>

						{/* Stats Cards */}
						<div className="grid gap-4 sm:grid-cols-2 min-[1020px]:grid-cols-4">
							<Card className="bg-transparent shadow-none border border-border p-0">
								<CardContent className="p-4 bg-transparent">
									<div className="flex gap-3 flex-col">
										<div className="w-fit rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
											<Wallet className="h-5 w-5 text-orange-600 dark:text-orange-400" />
										</div>
										<div>
											<div className="flex items-center gap-1">
												<p className="text-sm font-medium text-muted-foreground">Balance</p>
												<Tooltip>
													<TooltipTrigger>
														<Info className="h-3 w-3 text-muted-foreground" />
													</TooltipTrigger>
													<TooltipContent>
														<p>Your current Core balance</p>
													</TooltipContent>
												</Tooltip>
											</div>
											<p className="text-2xl font-bold">0</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="bg-transparent shadow-none border border-border p-0">
								<CardContent className="p-4 bg-transparent">
									<div className="flex gap-3 flex-col">
										<div className="w-fit rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
											<ShoppingCart className="h-5 w-5 text-orange-600 dark:text-orange-400" />
										</div>
										<div>
											<div className="flex items-center gap-1">
												<p className="text-sm font-medium text-muted-foreground">Purchased</p>
												<Tooltip>
													<TooltipTrigger>
														<Info className="h-3 w-3 text-muted-foreground" />
													</TooltipTrigger>
													<TooltipContent>
														<p>Total Cores purchased</p>
													</TooltipContent>
												</Tooltip>
											</div>
											<p className="text-2xl font-bold">0</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="bg-transparent shadow-none border border-border p-0">
								<CardContent className="p-4 bg-transparent">
									<div className="flex gap-3 flex-col">
										<div className="w-fit rounded-lg bg-green-100 p-2 dark:bg-green-900/20">
											<Plus className="h-5 w-5 text-green-600 dark:text-green-400" />
										</div>
										<div>
											<div className="flex items-center gap-1">
												<p className="text-sm font-medium text-muted-foreground">Received</p>
												<Tooltip>
													<TooltipTrigger>
														<Info className="h-3 w-3 text-muted-foreground" />
													</TooltipTrigger>
													<TooltipContent>
														<p>Cores received from others</p>
													</TooltipContent>
												</Tooltip>
											</div>
											<p className="text-2xl font-bold">0</p>
										</div>
									</div>
								</CardContent>
							</Card>

							<Card className="bg-transparent shadow-none border border-border p-0">
								<CardContent className="p-4 bg-transparent">
									<div className="flex gap-3 flex-col">
										<div className="w-fit rounded-lg bg-red-100 p-2 dark:bg-red-900/20">
											<Minus className="h-5 w-5 text-red-600 dark:text-red-400" />
										</div>
										<div>
											<div className="flex items-center gap-1">
												<p className="text-sm font-medium text-muted-foreground">Spent</p>
												<Tooltip>
													<TooltipTrigger>
														<Info className="h-3 w-3 text-muted-foreground" />
													</TooltipTrigger>
													<TooltipContent>
														<p>Total Cores spent</p>
													</TooltipContent>
												</Tooltip>
											</div>
											<p className="text-2xl font-bold">0</p>
										</div>
									</div>
								</CardContent>
							</Card>
						</div>

						{/* Earn Section */}
						<Card className="bg-transparent shadow-none border border-border ">
							<CardHeader>
								<div className="flex items-center gap-2">
									<CardTitle>Earn with daily.dev</CardTitle>
									<Badge variant="secondary">beta</Badge>
								</div>
								<CardDescription>
									Earn income by engaging with the daily.dev community, contributing valuable
									content, and receiving Cores from others. Once you reach 100,000 Cores, you can
									request a withdrawal. Monetization is still in beta, so additional eligibility
									steps and requirements may apply.
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4 bg-transparent">
								<div className="flex items-center gap-2">
									<Diamond className="h-4 w-4 text-orange-500" />
									<span className="text-sm font-medium">0 / 100,000 Cores (~ USD $1,000)</span>
								</div>
								<Progress value={0} className="h-2" />
								<Button variant="outline" disabled className="w-fit">
									Withdraw
								</Button>
							</CardContent>
						</Card>

						{/* Transaction History */}
						<div className="flex flex-col gap-3">
							<h3 className="text-lg font-semibold text-black dark:text-white mb-1">
								Transaction history
							</h3>

							<p className="text-sm text-muted-foreground">You have no transactions yet.</p>
						</div>
					</div>

					{/* Right Column - Buy Cores */}
					<div className="space-y-6 p-4">
						<Card className="bg-transparent shadow-none border border-border py-4">
							<CardHeader>
								<CardTitle>Buy Cores</CardTitle>
								<CardDescription>
									Stock up on Cores to engage, reward, and unlock more on daily.dev
								</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								{/* Core Packages */}
								<div className="grid gap-3 grid-cols-3">
									<Card className="cursor-pointer transition-all  bg-muted shadow-none border-none w-full p-0">
										<CardContent className="p-1 bg-transparent w-full">
											<div className="flex items-center justify-between w-full">
												<div className="flex flex-col p-2 items-center w-full">
													<div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
														<Diamond className="h-5 w-5 text-orange-500" />
													</div>
													<div>
														<p className="font-semibold">100</p>
														<p className="text-sm text-muted-foreground">$1.22</p>
													</div>
												</div>
											</div>
										</CardContent>
									</Card>

									<Card className="cursor-pointer transition-all bg-muted shadow-none border-none w-full p-0">
										<CardContent className="p-1 bg-transparent w-full">
											<div className="flex items-center justify-between w-full">
												<div className="flex flex-col p-2 items-center w-full">
													<div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
														<Diamond className="h-5 w-5 text-orange-500" />
													</div>
													<div>
														<p className="font-semibold">300</p>
														<p className="text-sm text-muted-foreground">$3.67</p>
													</div>
												</div>
											</div>
										</CardContent>
									</Card>

									<Card className="cursor-pointer transition-all bg-muted shadow-none border-none w-full p-0">
										<CardContent className="p-1 bg-transparent w-full">
											<div className="flex items-center justify-between w-full">
												<div className="flex flex-col p-2 items-center w-full">
													<div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/20">
														<Diamond className="h-5 w-5 text-orange-500" />
													</div>
													<div>
														<p className="font-semibold">600</p>
														<p className="text-sm text-muted-foreground">$7.33</p>
													</div>
												</div>
											</div>
										</CardContent>
									</Card>
								</div>

								<Button variant="outline" className="w-full">
									See more options
								</Button>
							</CardContent>
						</Card>

						{/* Footer Links */}
						<div className="flex items-center justify-center gap-6 text-sm border border-border rounded-2xl max-h-[64px] h-full">
							<Button variant="ghost" size="sm" className="h-auto">
								<FileText className="mr-2 h-4 w-4" />
								Docs
							</Button>
              <Separator orientation="vertical" />
							<Button variant="ghost" size="sm" className="h-auto">
								<ScrollText className="mr-2 h-4 w-4" />
								Terms
							</Button>
						</div>
					</div>
				</div>
			</div>
		</PageContainer>
	);
}
