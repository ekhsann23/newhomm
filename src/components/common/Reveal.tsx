import type { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/utils/cn';

export function Reveal({
  children, className, delay = 0, as: Tag = 'div',
}: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' }) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref as never}
      className={cn(visible ? 'animate-fade-up' : 'opacity-0', className)}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
