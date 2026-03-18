"use client";
import React, {
  useCallback,
  useEffect,
  useRef,
} from 'react';

import { cn } from '@/lib/utils';

type TriggerPosition = "at-top" | "near-top" | "at-last" | "near-last";

interface LoadMoreTriggerProps {
	onLoadMore: () => void;
	triggerType: "scroll" | "button";
	position?: TriggerPosition;
	containerRef?: React.RefObject<HTMLElement | Window>;
	threshold?: number; // px
	disabled?: boolean;
	buttonLoadmore?: ({
		isLoading,
		hasMore,
	}: {
		isLoading: boolean;
		hasMore: boolean;
	}) => React.ReactNode;
	buttonLabel?: string;
	isLoading?: boolean;
	hasMore?: boolean;
	loader?: React.ReactNode;
	endMessage?: React.ReactNode;
	loadmoreButtonClassName?: string;
	className?: string;
}

/**
 * Renders a load more trigger component that supports both scroll and button-based loading.
 *
 * @param {Object} props - The component properties
 * @param {Function} props.onLoadMore - Callback function to load more items
 * @param {'scroll' | 'button'} props.triggerType - Determines the loading mechanism
 * @param {TriggerPosition} [props.position='at-last'] - Position for scroll-based loading
 * @param {React.RefObject} [props.containerRef] - Reference to the scrollable container
 * @param {number} [props.threshold=0] - Scroll threshold for triggering load more; The distance from the bottom/top of the page to trigger the load more function
 * @param {boolean} [props.disabled=false] - Disables the load more functionality
 * @param {React.ReactNode} [props.buttonLoadmore] - Custom button component
 * @param {string} [props.buttonLabel='Load More'] - Label for the button
 * @param {string} [props.loadmoreButtonClassName] - Custom class name for the button
 * @param {string} [props.className] - Custom class name
 * @param {boolean} [props.isLoading=false] - Indicates if data is currently being loaded
 * @param {boolean} [props.hasMore=true] - Indicates if more data is available
 * @param {React.ReactNode} [props.loader] - Custom loader component
 * @param {React.ReactNode} [props.endMessage] - Message displayed when no more data is available
 */
const LoadMoreTrigger: React.FC<LoadMoreTriggerProps> = ({
	onLoadMore,
	triggerType,
	position = "at-last",
	containerRef,
	threshold = 0,
	disabled = false,
	buttonLoadmore,
	loadmoreButtonClassName,
	className,
	buttonLabel = "Load More",
	isLoading = false,
	hasMore = true,
	loader = <p className="text-gray-500 mt-2">Loading...</p>,
	endMessage = <p className="text-gray-400 mt-2">No more data</p>,
}) => {
	useLoadMoreTrigger({
		enabled: triggerType === "scroll",
		onLoadMore,
		position,
		containerRef,
		threshold,
		disabled: disabled || isLoading || !hasMore,
	});
	
	

	if (triggerType === "button") {
		return (
			<div className={cn(className)}>
				{buttonLoadmore?.({isLoading, hasMore}) || (
					<button
						onClick={onLoadMore}
						disabled={disabled || isLoading || !hasMore}
						className={cn(
							"mt-4 px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50",
							loadmoreButtonClassName
						)}
					>
						{isLoading ? "Loading..." : hasMore ? buttonLabel : "No more"}
					</button>
				)}
				{!hasMore && endMessage}
			</div>
		);
	}

	return (
		<div className={cn(className)}>
			{isLoading && loader}
			{!hasMore && endMessage}
		</div>
	);
};

export default LoadMoreTrigger;

// ----------------------------------------------------------------------

interface UseLoadMoreTriggerOptions {
	onLoadMore: () => void | boolean;
	enabled?: boolean;
	position?: TriggerPosition;
	containerRef?: React.RefObject<HTMLElement | Window>;
	threshold?: number;
	disabled?: boolean;
}

/**
 * Hook: Trigger load more on scroll based on position
 */
export const useLoadMoreTrigger = ({
	onLoadMore,
	enabled = true,
	position = "at-last",
	containerRef,
	threshold = 100,
	disabled = false,
}: UseLoadMoreTriggerOptions) => {
	const triggeredRef = useRef(false);

	const handleScroll = useCallback(() => {
		if (disabled || triggeredRef.current) return;

		const container = containerRef?.current || window;
		const isWindow = container === window;

		let scrollTop = 0;
		let scrollHeight = 0;
		let clientHeight = 0;

		if (isWindow) {
			scrollTop = window.scrollY;
			scrollHeight = document.documentElement.scrollHeight;
			clientHeight = window.innerHeight;
		} else if (container instanceof HTMLElement) {
			scrollTop = container.scrollTop;
			scrollHeight = container.scrollHeight;
			clientHeight = container.clientHeight;
		}

		const atTop = scrollTop <= 0;
		const nearTop = scrollTop <= threshold;
		const atBottom = scrollTop + clientHeight >= scrollHeight;
		const nearBottom = scrollTop + clientHeight >= scrollHeight - threshold;
		const shouldTrigger =
			(position === "at-top" && atTop) ||
			(position === "near-top" && nearTop) ||
			(position === "at-last" && atBottom) ||
			(position === "near-last" && nearBottom);

		if (shouldTrigger) {
			triggeredRef.current = true;
			onLoadMore();
			setTimeout(() => {
				triggeredRef.current = false;
			}, 300);
		}
	}, [onLoadMore, position, containerRef, threshold, disabled]);

	useEffect(() => {
		if (!enabled) return;

		const container = containerRef?.current || window;

		const scrollEl = container === window ? document : (container as HTMLElement);

		// 👇 Gọi ngay sau mount để kiểm tra nếu scroll chưa đủ
		handleScroll();

		// 👇 Lắng nghe scroll
		scrollEl.addEventListener("scroll", handleScroll as any);

		// 👇 Gọi lại handleScroll nếu resize
		const resizeHandler = () => handleScroll();
		window.addEventListener("resize", resizeHandler);

		// 👇 Dùng ResizeObserver nếu container không phải window
		let observer: ResizeObserver | null = null;
		if (container instanceof HTMLElement) {
			observer = new ResizeObserver(handleScroll);
			observer.observe(container);
		}

		return () => {
			scrollEl.removeEventListener("scroll", handleScroll as any);
			window.removeEventListener("resize", resizeHandler);
			if (observer && container instanceof HTMLElement) {
				observer.disconnect();
			}
		};
	}, [enabled, handleScroll, containerRef]);
};
