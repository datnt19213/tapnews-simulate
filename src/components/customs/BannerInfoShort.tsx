import React, { ReactNode } from 'react'
import { FlexLayout } from './FlexLayout'
import Image from '@/components/customs/Image'
import { ChevronRight } from 'lucide-react'

interface BannerInfoShortProps {
  imageSrc?: string;
  title?: ReactNode;
  subtitle?: string;
  onClick?: () => void;
  className?: string;
  imageClassName?: string;
  rightIcon?: React.ReactNode;
}

export const BannerInfoShort = ({
  imageSrc = "https://images.unsplash.com/photo-1511485977113-f34c92461ad9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  title = "Python",
  subtitle = "Python",
  onClick,
  className = "",
  imageClassName = "",
  rightIcon = <ChevronRight className="!size-5 text-black dark:text-white" />
}: BannerInfoShortProps) => {
  return (
    <FlexLayout 
      className={`w-full hover:bg-muted gap-2 items-center rounded-md p-2 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <Image
        src={imageSrc}
        className={`!min-w-10 !w-10 !h-10 rounded-full ${imageClassName}`}
      />
      <FlexLayout className="flex-col w-full">
        <div className="font-semibold !text-sm text-black dark:text-white">{title}</div>
        <span className="font-semibold !text-xs text-muted-foreground">{subtitle}</span>
      </FlexLayout>
      {rightIcon}
    </FlexLayout>
  )
}
