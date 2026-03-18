"use client"
import React, { HTMLAttributes } from 'react';

import { useIsMobile } from '@/hooks/common/useMobile';
import { cn } from '@/lib/utils';

type Props = {
  children?: React.ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>
const PageContainer: React.FC<Props> = ({ children, className, ...props }) => {
  const isPhone = useIsMobile(656);
  return (
    <div className={cn('pt-[100px] sm:pt-[48px] md:pt-16 w-full', className)} {...props}>
      {children}
    </div>
  )
}

export default PageContainer