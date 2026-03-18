"use client";
import React, { useCallback } from 'react';

import { ChevronUp } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useEventListener } from '@/hooks/common';

const ScrollTopButton = () => {
	const [isShow, setIsShow] = React.useState(false);

	const scrollToShow = useCallback(() => {
		if (window.scrollY > 300) {
			setIsShow(true);
		} else {
			setIsShow(false);
		}
	}, []);

	useEventListener("scroll", scrollToShow);

	function handleScroll(e: React.MouseEvent<HTMLButtonElement>): void {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	}

	return (
		isShow && (
			<Button
				onClick={handleScroll}
				size="icon"
				className="transition-all animate-fade-up z-50 size-8 md:size-16 cursor-pointer rounded-[30%] fixed bottom-[50px] right-[50px] group bg-black dark:bg-white hover:bg-[#2d313a] dark:hover:bg-white hover:text-white"
			>
				<ChevronUp strokeWidth={1} className="text-white dark:text-black size-4 md:size-8" />
			</Button>
		)
	);
};

export default ScrollTopButton;
