"use client";
import React from 'react';

import {
  Flame,
  House,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { FlexLayout } from '@/components/customs';
import { BreadcrumbList } from '@/components/customs/Breadcrumb';
import { cn } from '@/lib/utils';
import PageContainer from '@/providers/page-container';

interface Props {
	children: React.ReactNode;
}
const breadcrumbItems = [
	{label: <House />, href: "/"},
	{
		label: (
			<div className="flex items-center">
				<Flame className="mr-1" /> Explore
			</div>
		),
		href: "/explore",
		isCurrent: true,
	},
];

const links = [
  {
    label: "Popular",
    href: "/explore",
  },
  {
    label: "By upvotes",
    href: "/explore/upvoted",
  },
  {
    label: "By comments",
    href: "/explore/comment",
  },
  {
    label: "By date",
    href: "/explore/date",
  }
]

const Layout: React.FC<Props> = ({children}) => {
  const pathName = usePathname();
	return (
		<PageContainer>
			<FlexLayout
				direction="col"
				align="center"
				justify="start"
				className="w-full relative pt-4 md:pt-5 gap-3 pb-5 px-1 md:px-10"
			>
				<FlexLayout align='center' justify="start" className="w-full pb-8"><BreadcrumbList items={breadcrumbItems} /></FlexLayout>
        <FlexLayout direction="row" align="center" justify="start" className="w-full pb-5 overflow-x-scroll scrollbar-none">
          {
            links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={cn("text-[15px] relative font-semibold  px-3 h-[30px] rounded-md flex items-center  text-nowrap justify-center", pathName === link.href ? "text-black dark:text-white bg-black/5 dark:bg-muted" : "text-muted-foreground")}
              >
                {link.label}
                <div className={cn("w-[60%] h-0.5 absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-transparent", pathName === link.href && "bg-black dark:bg-white")} />
              </Link>
            ))
          }
        </FlexLayout>
				{children}
			</FlexLayout>
		</PageContainer>
	);
};

export default Layout;
