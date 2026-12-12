import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'outline' | 'ghost' | 'dark';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60 min-h-[44px]';
const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-sm hover:shadow-md',
  outline: 'border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand',
  ghost: 'text-ink hover:text-brand',
  dark: 'bg-ink text-white hover:bg-black',
};
const sizes: Record<Size, string> = {
  sm: 'px-4 text-sm',
  md: 'px-5 text-sm',
  lg: 'px-7 text-base',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string) {
  return cn(base, variants[variant], sizes[size], extra);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...rest} />;
}

export function ButtonLink({
  to, children, variant = 'primary', size = 'md', className,
}: { to: string; children: ReactNode; variant?: Variant; size?: Size; className?: string }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
