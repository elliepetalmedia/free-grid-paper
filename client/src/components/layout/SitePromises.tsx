import { cn } from '@/lib/utils';

interface SitePromisesProps {
  className?: string;
}

export function SitePromises({ className }: SitePromisesProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-1.5', className)} aria-label="Site promises">
      <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
        No ads
      </span>
      <span className="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
        No accounts
      </span>
    </div>
  );
}
