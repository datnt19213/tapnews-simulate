import React, {
  ReactNode,
  useEffect,
  useState,
} from 'react';

import { extractColors } from 'extract-colors';
import { Dot } from 'lucide-react';

import {
  DailyButton,
  FlexLayout,
} from '@/components/customs';
import Image from '@/components/customs/Image';
import { cn } from '@/lib/utils';

interface CardProps {
	type: "simple" | "complex";
	title: ReactNode;
	subtitle: ReactNode;
	description: ReactNode;
	image: string;
	bgImage: string;
	userList: {images: string[]; numbers: string};
	membersCount: string;
	accessTag: ReactNode;
	onClick?: () => void;
	button: ReactNode;
	buttonSmall: ReactNode;
}

export const Card: React.FC<CardProps> = ({
	title,
	subtitle,
	description,
	image,
	bgImage,
	userList,
	membersCount,
	accessTag,
	onClick,
	button,
	buttonSmall,
	type,
}) => {
	const [borderColor, setBorderColor] = useState<string>("#00000000"); 

	useEffect(() => {
		const getColors = async () => {
			try {
				const colors = await extractColors(bgImage, {
					pixels: 512,
					distance: 0.22,
					colorValidator: (r, g, b, a) => a > 0.5, 
				});

				if (colors.length > 0) {
					setBorderColor(colors[0].hex); 
				}
			} catch (err) {
				console.error("Lỗi khi trích xuất màu:", err);
			}
		};

		getColors();
	}, [image]);

function navigateTo(path: string) {
	window.location.href = path;
}


	if (type === "complex") {
		return (
			<>
				<FlexLayout
					style={{
						backgroundImage: `url(${bgImage})`,
						borderWidth: "1px",
						borderColor: borderColor,
						borderStyle: "solid",
					}}
					direction="col"
					justify="end"
					align="center"
					className="overflow-hidden !hidden sm:!flex min-w-[318px] max-w-[318px] min-h-[366px] max-h-[366px] rounded-2xl bg-transparent cursor-pointer"
					onClick={onClick}
				>
					<FlexLayout
						direction="col"
						justify="start"
						className="w-full min-h-[318px] max-h-[318px] p-4 rounded-t-2xl bg-[#f5f8fc] dark:bg-[#1c1f26]"
					>
						<FlexLayout direction="row" align="end" justify="between" className="w-full gap-2">
							<Image
								src={image}
								className="min-w-[96px] h-[96px] object-cover rounded-full -mt-[50px]"
							/>
							<FlexLayout
								direction="row"
								align="center"
								justify="between"
								className="gap-0 h-[34px] border rounded-lg border-gray-300 dark:border-white px-2 w-full"
							>
								<FlexLayout align="center" className="gap-0">
									{userList.images.slice(0, 5).map((img, index) => (
										<Image
											key={index}
											src={img}
											className={cn("!w-8 !h-8 rounded-[30%] shadow", index > 0 && "-ml-2")}
										/>
									))}
								</FlexLayout>
								<span className="text-base text-black dark:text-muted-foreground px-1">
									{userList.numbers}
								</span>
							</FlexLayout>
						</FlexLayout>
						<FlexLayout direction="col" justify="between" className="w-full h-full gap-0">
							<FlexLayout direction="col" className="w-full gap-1 mt-3">
								<h1 className="text-xl font-bold text-black dark:text-white">{title}</h1>
								<h2 className="text-[15px] text-black dark:text-muted-foreground">{subtitle}</h2>
								<p className="text-[15px] text-black dark:text-muted-foreground line-clamp-5">
									{description}
								</p>
							</FlexLayout>
							{typeof button === "string" ? (
								<DailyButton className="w-full h-10 mt-2 !text-black dark:!text-foreground  border border-black dark:border-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong">
									{button}
								</DailyButton>
							) : (
								button
							)}
						</FlexLayout>
					</FlexLayout>
				</FlexLayout>
				<FlexLayout
					direction="row"
					align="center"
					className="sm:hidden w-full gap-4 bg-transparent py-4 rounded-lg cursor-pointer"
				>
					<FlexLayout direction="row" align="center" className="gap-2 w-full">
						<Image src={bgImage} className="rounded-full min-w-[56px] max-w-[56px] h-[56px] object-cover" />
						<FlexLayout direction="col">
							<h3 className="text-base font-bold text-black dark:text-white">{title}</h3>
							<p className="text-[15px] text-gray-600 dark:text-muted-foreground line-clamp-1">
								{accessTag + "·" + membersCount}
							</p>
						</FlexLayout>
					</FlexLayout>
					<DailyButton className="w-fit border border-black dark:border-white !text-black dark:!text-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong mt-2 h-10 px-4">
						{buttonSmall}
					</DailyButton>
				</FlexLayout>
			</>
		);
	}
	return (
		<>
			<FlexLayout
				className="min-w-[320px] !hidden sm:!flex max-w-[320px] h-[196px] bg-[#f5f8fc] dark:bg-[#1c1f26] rounded-lg p-4 cursor-pointer"
				onClick={onClick}
				direction="col"
			>
				<FlexLayout direction="row" align="center" justify="between" className="gap-4">
					<Image src={image} className="w-[64px] h-[64px] object-cover rounded-full" />
					{typeof button === "string" ? (
						<DailyButton className="w-fit mt-2 h-10 px-0  !text-black dark:!text-foreground text-lg flex-nowrap !font-bold border border-black dark:border-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong">
							{button}
						</DailyButton>
					) : (
						button
					)}
				</FlexLayout>
				<FlexLayout direction="col" className="w-full gap-0">
					<FlexLayout direction="col" className="w-full gap-0 mt-1">
						<h1 className="text-lg font-bold text-black dark:text-white">{title}</h1>
						<p className="text-[14px] text-gray-600 dark:text-muted-foreground line-clamp-2">
							{description}
						</p>
					</FlexLayout>
					<FlexLayout direction="row" align="center" className="gap-2 mt-2">
						<span className="text-sm text-gray-600 dark:text-muted-foreground">{accessTag}</span>
						<Dot
							size={8}
							strokeWidth={16}
							className="text-muted-foreground dark:text-muted-foreground"
						/>
						<span className="text-sm font-semibold text-gray-700 dark:text-muted-foreground">
							{membersCount}
						</span>
					</FlexLayout>
				</FlexLayout>
			</FlexLayout>
			<FlexLayout
				direction="row"
				align="center"
				className="sm:hidden w-full gap-4 bg-transparent py-4 rounded-lg cursor-pointer"
			>
				<FlexLayout direction="row" align="center" className="gap-2 w-full">
					<Image src={bgImage} className="rounded-full min-w-[56px] max-w-[56px] h-[56px] object-cover" />
					<FlexLayout direction="col" className="w-full">
						<h3 className="text-base font-bold text-black dark:text-white">{title}</h3>
						<p className="text-[15px] text-gray-600 dark:text-muted-foreground line-clamp-1">
							{accessTag}&nbsp;<strong>·</strong>&nbsp;{membersCount}
						</p>
					</FlexLayout>
				</FlexLayout>
				<DailyButton className="min-w-fit border border-black dark:border-white !text-black dark:!text-white bg-transparent hover:bg-white/10 transition-all hover:shadow-down-dark-strong mt-2 h-10 px-4">
					{buttonSmall}
				</DailyButton>
			</FlexLayout>
		</>
	);
};
