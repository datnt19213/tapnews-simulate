"use client";

import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';

export const SkeletonCard = () => {
	return (
		<Card className="w-full overflow-hidden gap-3 lg:max-w-xs md:max-w-sm !p-3">
			<CardHeader className="space-y-2 !p-0">
				{/* Icon skeleton */}
				<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full w-12 h-12">
					<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
				</div>

				{/* Title skeleton */}
				<div className="space-y-2">
					<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-5 w-4/5">
						<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
					</div>
					<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-5 w-3/5">
						<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
					</div>
				</div>

				{/* Tags skeleton */}
				<div className="flex gap-2">
					<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-4 w-20">
						<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
					</div>
					<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-full h-4 w-8">
						<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
					</div>
				</div>

				{/* Date skeleton */}
				<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-2 w-32">
					<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
				</div>
			</CardHeader>

			<CardContent className="space-y-2 !p-0">
				{/* Featured image skeleton */}
				<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded-lg aspect-[20/9] w-full">
					<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
				</div>

				{/* Action buttons skeleton */}
				<div className="flex justify-between items-center pt-2">
					<div className="flex gap-4">
						<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-8 w-12">
							<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
						</div>
						<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-8 w-8">
							<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
						</div>
						<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-8 w-8">
							<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
						</div>
					</div>
					<div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 rounded h-8 w-8">
						<div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 dark:via-white/10 to-transparent" />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

export const SkeletonHorizontalCard = () => {
	return (
		    <div className="w-full max-w-3xl mx-auto border rounded-lg p-4 bg-gray-200 dark:bg-gray-700 aspect-[20/9]">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar skeleton */}
          <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-full w-10 h-10">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>

          {/* Title and date skeleton */}
          <div className="flex flex-col gap-1">
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-4 w-32">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-3 w-24">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>
        </div>

        {/* Action buttons skeleton */}
        <div className="flex items-center gap-2">
          <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-8 w-24">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
          <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-full h-8 w-8">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex gap-4">
        <div className="flex-1">
          {/* Title skeleton */}
          <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-7 w-3/4 mb-4">
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
          </div>

          {/* Tags skeleton */}
          <div className="flex flex-wrap gap-2 mb-6">
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-full h-6 w-16">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-full h-6 w-20">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-full h-6 w-24">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>

          {/* Interaction buttons skeleton */}
          <div className="flex items-center gap-6 mt-4">
            <div className="flex items-center gap-1">
              <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-6 w-6">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              </div>
              <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-4 w-6">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
              </div>
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-6 w-6">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-6 w-6">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
            <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded h-6 w-6">
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          </div>
        </div>

        {/* Image skeleton */}
        <div className="relative overflow-hidden bg-gray-200 dark:bg-gray-700 aspect-[20/9] rounded-lg h-32 w-48">
          <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
      </div>
    </div>
	);
}