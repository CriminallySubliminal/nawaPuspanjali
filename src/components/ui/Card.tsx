import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-[4px] border border-border bg-paper transition-colors duration-200 hover:border-ink',
        className
      )}
      {...props}
    />
  );
}

export default Card;
