import { Zap, TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import { Drawer } from '../Drawer';
import type { Breaker } from '../../types';

interface BreakerDecisionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  breaker: Breaker | null;
  onOpenFullBreaker: () => void;
}

export function BreakerDecisionDrawer({ isOpen, onClose, breaker, onOpenFullBreaker }: BreakerDecisionDrawerProps) {
  if (!breaker) return null;

  const getImpactChip = (option: string) => {
    if (option.includes('extension') || option.includes('delay')) {
      return { label: 'Time', color: 'bg-amber-100 text-amber-700', icon: TrendingUp };
    } else if (option.includes('budget') || option.includes('cost')) {
      return { label: 'Cost', color: 'bg-red-100 text-red-700', icon: DollarSign };
    } else if (option.includes('risk')) {
      return { label: 'Risk', color: 'bg-orange-100 text-orange-700', icon: AlertTriangle };
    }
    return { label: 'Impact', color: 'bg-gray-100 text-gray-700', icon: TrendingUp };
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Breaker (Decision Needed) – ${breaker.initiativeName}`}
      footer={
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Close
          </button>
          <button
            onClick={() => {
              onOpenFullBreaker();
              onClose();
            }}
            className="px-4 py-2 bg-[#ED0677] text-white rounded-xl hover:bg-[#ED0677]/90 transition-colors font-medium"
          >
            Open Full Breaker
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl border border-purple-200">
          <Zap className="w-6 h-6 text-[#ED0677] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-purple-900 mb-1">Decision Question</h3>
            <p className="text-sm text-purple-800">{breaker.decisionQuestion}</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Decision Options</h3>
          <div className="space-y-3">
            {breaker.options.slice(0, 3).map((option, index) => {
              const impact = getImpactChip(option);
              const ImpactIcon = impact.icon;
              return (
                <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#034EA2] transition-colors">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-6 h-6 rounded-full bg-[#034EA2] text-white flex items-center justify-center flex-shrink-0 text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm text-gray-900 flex-1">{option}</p>
                  </div>
                  <div className="ml-9">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${impact.color}`}>
                      <ImpactIcon className="w-3 h-3" />
                      {impact.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Impact Summary</h3>
          <p className="text-sm text-gray-700 p-4 bg-gray-50 rounded-xl">
            {breaker.impactSummary}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Source Links</h3>
          <div className="space-y-2">
            {breaker.evidenceLinks.map((link, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
                <span className="text-sm text-[#034EA2]">{link}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-900">
            <span className="font-semibold">Status:</span> {breaker.status} •
            <span className="font-semibold ml-2">Requested:</span> {breaker.requestedDate}
          </p>
        </div>
      </div>
    </Drawer>
  );
}
