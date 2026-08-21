import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3 text-sm font-bold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-crimson text-paper hover:bg-crimson-dark',
        filled: 'bg-ink text-paper hover:bg-ink-light',
        outline: 'border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export default Button;
