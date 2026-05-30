import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { getConfidenceBand, cn } from '../utils';

interface ConfidenceMeterProps {
  value: number;
  trend: 'up' | 'down' | 'stable';
  showSparkline?: boolean;
  className?: string;
}

export function ConfidenceMeter({ value, trend, showSparkline = false, className }: ConfidenceMeterProps) {
  const { label, color } = getConfidenceBand(value);

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-gray-400';

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex items-center gap-2">
        <span className={cn('text-2xl font-bold', color)}>{value}</span>
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">Confidence</span>
          <span className={cn('text-xs font-medium', color)}>{label}</span>
        </div>
      </div>
      <TrendIcon className={cn('w-5 h-5', trendColor)} />
      {showSparkline && (
        <div className="flex items-end gap-0.5 h-8">
          {[65, 70, 68, 72, 75, 70, value].map((v, i) => (
            <div
              key={i}
              className="w-1 bg-[#034EA2] opacity-70 rounded-t"
              style={{ height: `${(v / 100) * 100}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
