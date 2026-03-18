import React from 'react';

import { cn } from '@/lib/utils';

import {
  DailyButton,
  DailyButtonProps,
} from './DailyButton';

interface ButtonCustomProps extends DailyButtonProps {
  children?: React.ReactNode;
  className?: string;
  activeClassName?: string;
  active?: boolean;
}
export const ButtonUnderLine: React.FC<ButtonCustomProps> = ({ children, className, active, activeClassName, ...props }) => {
  return (
    <DailyButton variant='ghost' {...props} className={cn("relative min-w-fit",className)} >
      {children}
      {active && <div className={cn("absolute z-10 h-[2px] bg-black dark:bg-white transition-all duration-300 w-6 left-1/2 -translate-x-1/2 -bottom-2 sm:-bottom-1.5", activeClassName)} />}
    </DailyButton>
  )
}
