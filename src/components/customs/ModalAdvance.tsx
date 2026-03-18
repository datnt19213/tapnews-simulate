"use client";
import {
  ReactNode,
  useEffect,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/lib/utils';

type ModalAdvanceProps = {
	open: boolean;
	type: "modal" | "drawer";
	onClose: () => void;
	title?: ReactNode | string;
	children: React.ReactNode;
	footer?: React.ReactNode;
	className?: string;
	pos?: "center" | "top" | "bottom" | "right" | "left";
	containerClassName?: string;
};

export default function ModalAdvance({
	open,
	type = "modal",
	onClose,
	title,
	children,
	footer,
	pos = "center",
	className = "",
	containerClassName = "",
}: ModalAdvanceProps) {
	const overlayRef = useRef<HTMLDivElement>(null);

	const handleOverlayClick = (e: React.MouseEvent) => {
		if (e.target === overlayRef.current) {
			onClose();
		}
	};

	useEffect(() => {
		const onEsc = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		if (open) {
			document.body.style.overflow = "hidden";
			document.addEventListener("keydown", onEsc);
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
			document.removeEventListener("keydown", onEsc);
		};
	}, [open]);

	if (typeof window === "undefined") return null;

	if (type === "modal")
		return createPortal(
			open && (
				<div
					ref={overlayRef}
					onClick={handleOverlayClick}
					className={cn(
						"fixed inset-0 z-50  flex justify-center p-6 bg-black/40 transition-opacity duration-300",
						containerClassName
					)}
				>
					<div
					
						className={cn(
							pos === "center" && "-translate-y-1/2 top-1/2",
							pos === "top" && "top-0",
							pos === "bottom" && "translate-y-full bottom-0",
							pos === "right" && "right-0",
							pos === "left" && "left-0",
							`bg-white relative animate-fade-up h-fit !animate-duration-500 dark:bg-zinc-900 rounded-lg w-full max-w-lg mx-4 p-6 shadow-xl transform transition-all duration-300 scale-100 opacity-100`,
							className
						)}
					>
						{title && <h2 className="text-lg font-semibold">{title}</h2>}
						{children}
						{footer && footer}
					</div>
				</div>
			),
			document.body
		);
	if (type === "drawer")
		return createPortal(
			open && (
				<div
					ref={overlayRef}
					onClick={handleOverlayClick}
					className={cn(
						"fixed  inset-0 z-50 flex justify-end bg-black/50 transition-opacity duration-300"
					)}
				>
					<div
						className={cn(
							`bg-white animate-fade-up !animate-duration-500 dark:bg-zinc-900 h-full w-full max-w-full p-6 shadow-xl transform transition-all duration-300`,
							className
						)}
					>
						{title && <div className="text-lg font-semibold">{title}</div>}
						{children}
						{footer && footer}
					</div>
				</div>
			),
			document.body
		);
}