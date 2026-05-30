import { getSourceBadgeColor, cn } from '../utils';
import type { Source } from '../types';

interface SourceBadgeProps {
  source: Source;
  className?: string;
}

export function SourceBadge({ source, className }: SourceBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        getSourceBadgeColor(source),
        className
      )}
    >
      {source}
    </span>
  );
}
