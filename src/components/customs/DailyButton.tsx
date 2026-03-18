import React from 'react';

const cn = (...classes: (string | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

export interface DailyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'floating' | 'upvote' | 'bookmark' | 'share';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isActive?: boolean;
}

const DailyButton = React.forwardRef<HTMLButtonElement, DailyButtonProps>(
  ({ className, variant = 'primary', size = 'md', isActive = false, children, ...props }, ref) => {
    
    // Base styles common to all buttons
    const baseStyles = "h-10 font-medium text-sm inline-flex items-center justify-center hover:shadow-down-dark-strong transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";
    
    // Variant styles based on Daily.dev actual design
    const variantStyles = {
      primary: "bg-black text-primary-foreground hover:bg-black/90 shadow-sm rounded-lg",
      secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border rounded-lg",
      tertiary: "bg-background text-foreground hover:bg-muted border border-border rounded-lg",
      ghost: "text-muted-foreground hover:text-foreground hover:bg-muted/50 dark:hover:bg-white/10 rounded-lg",
      floating: "bg-card text-card-foreground shadow-lg border border-border hover:shadow-xl hover:scale-[1.02] rounded-xl backdrop-blur-sm",
      upvote: `${isActive ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground hover:bg-muted/50'} rounded-lg border border-border transition-colors`,
      bookmark: `${isActive ? 'bg-amber-500 text-white' : 'bg-background text-muted-foreground hover:text-foreground hover:bg-muted/50'} rounded-lg border border-border transition-colors`,
      share: "bg-background text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg border border-border"
    };
    
    // Size styles
    const sizeStyles = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-9 px-4 text-sm gap-2",
      lg: "h-10 px-6 text-base gap-2.5",
      icon: "h-8 w-8 p-0"
    };
    
    return (
      <button
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

DailyButton.displayName = "DailyButton";

// Daily.dev specific icons (simplified SVG versions)
const UpvoteIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 4l8 8h-6v8h-4v-8H4l8-8z"/>
  </svg>
);

const BookmarkIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
  </svg>
);

const ShareIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
  </svg>
);

const CommentIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M21.99 4c0-1.1-.89-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/>
  </svg>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export {
  BookmarkIcon,
  CommentIcon,
  DailyButton,
  PlusIcon,
  ShareIcon,
  UpvoteIcon,
};