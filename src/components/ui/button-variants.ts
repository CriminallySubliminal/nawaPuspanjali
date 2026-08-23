import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[4px] px-6 py-3 text-sm font-bold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed',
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
