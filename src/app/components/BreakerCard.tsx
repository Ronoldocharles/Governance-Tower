import { Zap, Calendar } from 'lucide-react';
import { cn } from '../utils';
import type { Breaker } from '../types';

interface BreakerCardProps {
  breaker: Breaker;
  onClick?: () => void;
  className?: string;
}

export function BreakerCard({ breaker, onClick, className }: BreakerCardProps) {
  const statusColor =
    breaker.status === 'Approved'
      ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
      : breaker.status === 'Resolved'
      ? 'bg-gray-100 text-gray-700 border-gray-300'
      : 'bg-amber-100 text-amber-700 border-amber-300';

  return (
    <div
      onClick={onClick}
      className={cn(
        'border rounded-2xl p-4 bg-white hover:shadow-md transition-shadow cursor-pointer',
        className
      )}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#ED0677]/10 flex items-center justify-center flex-shrink-0">
          <Zap className="w-5 h-5 text-[#ED0677]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn('px-2 py-0.5 rounded text-xs font-medium border', statusColor)}>
              {breaker.status}
            </span>
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">{breaker.decisionQuestion}</h4>
          <p className="text-sm text-gray-600 mb-3">{breaker.impactSummary}</p>
          <div className="flex flex-wrap gap-2">
            {breaker.options.slice(0, 2).map((option, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                {option.length > 40 ? option.substring(0, 40) + '...' : option}
              </span>
            ))}
            {breaker.options.length > 2 && (
              <span className="text-xs text-gray-500">+{breaker.options.length - 2} more</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t">
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>Requested {breaker.requestedDate}</span>
        </div>
        <span>by {breaker.requestedBy}</span>
      </div>
    </div>
  );
}
