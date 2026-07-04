import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLMotionProps<'div'> {
  hover?: boolean;
  glass?: boolean;
  padding?: 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      children,
      hover = true,
      glass = true,
      padding = 'md',
      ...props
    },
    ref,
  ) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl border border-border shadow-card',
          glass && 'glass',
          !glass && 'bg-card',
          paddingStyles[padding],
          hover && 'transition-all duration-300 hover:-translate-y-1 hover:border-primary-blue/30 hover:shadow-card-hover',
          className,
        )}
        whileHover={hover ? { y: -4 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

Card.displayName = 'Card';
