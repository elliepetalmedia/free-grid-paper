import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface KofiButtonProps {
  className?: string;
}

export function KofiButton({ className }: KofiButtonProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const widget = document.querySelector<HTMLElement>('body > .btn-container');
    if (!host || !widget) return;

    host.append(widget);

    return () => {
      if (widget.isConnected) document.body.append(widget);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className={cn('min-h-10', className)}
      aria-label="Support FreeGridPaper on Ko-fi"
      data-testid="kofi-button-host"
    />
  );
}
