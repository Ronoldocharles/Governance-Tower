import { getStatusColor, cn } from '../utils';
import type { Status } from '../types';

interface StatusPillProps {
  status: Status;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border',
        getStatusColor(status),
        className
      )}
    >
      {status}
    </span>
  );
}
