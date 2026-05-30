import { AlertCircle, Clock } from 'lucide-react';
import { getSeverityColor, cn } from '../utils';
import { SourceBadge } from './SourceBadge';
import type { Buoy } from '../types';

interface BuoyCardProps {
  buoy: Buoy;
  onClick?: () => void;
  className?: string;
}

export function BuoyCard({ buoy, onClick, className }: BuoyCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'border rounded-2xl p-4 bg-white hover:shadow-md transition-shadow cursor-pointer',
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 flex-1">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-semibold text-gray-900">{buoy.type}</span>
              <span
                className={cn(
                  'px-2 py-0.5 rounded text-xs font-medium border',
                  getSeverityColor(buoy.severity)
                )}
              >
                {buoy.severity}
              </span>
              <SourceBadge source={buoy.source} />
            </div>
            <p className="text-sm text-gray-600 mb-2">{buoy.reason}</p>
            <p className="text-sm text-[#034EA2] font-medium">→ {buoy.recommendedAction}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{buoy.ageInDays} days old</span>
        </div>
        <span className="text-gray-400">{buoy.status}</span>
      </div>
    </div>
  );
}
