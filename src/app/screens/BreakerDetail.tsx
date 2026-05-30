import { ArrowLeft, Zap, Check, X, MessageSquare } from 'lucide-react';
import { breakers, initiatives } from '../data';

interface BreakerDetailProps {
  breakerId: string;
  onNavigate: (path: string) => void;
}

export function BreakerDetail({ breakerId, onNavigate }: BreakerDetailProps) {
  const breaker = breakers.find(b => b.id === breakerId);
  const initiative = breaker ? initiatives.find(i => i.id === breaker.initiativeId) : null;

  if (!breaker || !initiative) {
    return <div>Breaker not found</div>;
  }

  const statusColor =
    breaker.status === 'Approved'
      ? 'bg-emerald-100 text-emerald-700 border-emerald-300'
      : breaker.status === 'Resolved'
      ? 'bg-gray-100 text-gray-700 border-gray-300'
      : 'bg-amber-100 text-amber-700 border-amber-300';

  return (
    <div className="space-y-6">
      <button
        onClick={() => onNavigate('/breakers')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Breakers
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-[#ED0677]/10 flex items-center justify-center flex-shrink-0">
            <Zap className="w-8 h-8 text-[#ED0677]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${statusColor}`}>
                {breaker.status}
              </span>
              <span className="text-sm text-gray-500">Breaker {breaker.id}</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{breaker.decisionQuestion}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>Initiative: <span className="font-medium text-[#034EA2] cursor-pointer hover:underline" onClick={() => onNavigate(`/initiatives/${initiative.id}`)}>{initiative.name}</span></span>
              <span>•</span>
              <span>Requested by {breaker.requestedBy}</span>
              <span>•</span>
              <span>{breaker.requestedDate}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-gray-900 mb-3">Impact Summary</h3>
            <p className="text-gray-700 leading-relaxed">{breaker.impactSummary}</p>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-3">Decision Options</h3>
            <div className="space-y-3">
              {breaker.options.map((option, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#034EA2] transition-colors cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-gray-600">{index + 1}</span>
                    </div>
                    <p className="text-gray-900">{option}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-3">Evidence & Context</h3>
            <div className="space-y-2">
              {breaker.evidenceLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
                  <span className="text-[#034EA2] hover:underline cursor-pointer">{link}</span>
                </div>
              ))}
            </div>
          </div>

          {breaker.status === 'Recommended' && (
            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Approval Gate Actions</h3>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
                  <Check className="w-5 h-5" />
                  Approve Breaker
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                  <X className="w-5 h-5" />
                  Reject
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                  <MessageSquare className="w-5 h-5" />
                  Request More Context
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
