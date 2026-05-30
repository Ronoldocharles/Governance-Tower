import { Zap } from 'lucide-react';
import { BreakerCard } from '../components/BreakerCard';
import { breakers } from '../data';

interface BreakersListProps {
  onNavigate: (path: string) => void;
}

export function BreakersList({ onNavigate }: BreakersListProps) {
  const recommendedCount = breakers.filter(b => b.status === 'Recommended').length;
  const approvedCount = breakers.filter(b => b.status === 'Approved').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Breakers (Decisions Needed)</h1>
          <p className="text-gray-600 mt-1">{recommendedCount} awaiting approval</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="text-sm text-gray-600 mb-2">Total Breakers</div>
          <div className="text-3xl font-bold text-gray-900">{breakers.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-amber-200 bg-amber-50">
          <div className="text-sm text-gray-600 mb-2">Recommended</div>
          <div className="text-3xl font-bold text-amber-600">{recommendedCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-emerald-200 bg-emerald-50">
          <div className="text-sm text-gray-600 mb-2">Approved</div>
          <div className="text-3xl font-bold text-emerald-600">{approvedCount}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#ED0677]/10 flex items-center justify-center">
            <Zap className="w-6 h-6 text-[#ED0677]" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Decision Queue</h2>
        </div>

        <div className="space-y-3">
          {breakers.map((breaker) => (
            <BreakerCard
              key={breaker.id}
              breaker={breaker}
              onClick={() => onNavigate(`/breakers/${breaker.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
