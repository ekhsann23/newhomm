import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function SectionHeading({
  title, description, action, as: Tag = 'h2', className,
}: { title: ReactNode; description?: ReactNode; action?: ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-xl">
        <Tag className="heading-serif text-3xl leading-tight md:text-[2.6rem]">{title}</Tag>
        {description && <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
