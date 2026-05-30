import { TrendingDown, Zap, FileText } from 'lucide-react';
import { BreakerCard } from '../components/BreakerCard';
import { BuoyCard } from '../components/BuoyCard';
import { initiatives, breakers, buoys } from '../data';

interface DashboardLeadershipProps {
  onNavigate: (path: string) => void;
}

export function DashboardLeadership({ onNavigate }: DashboardLeadershipProps) {
  const topIssues = initiatives
    .filter(i => i.confidenceTrend === 'down')
    .sort((a, b) => a.confidence - b.confidence)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Executive Dashboard</h1>
          <p className="text-gray-600 mt-1">Critical decisions and portfolio health</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('/tide-review-weekly')}
            className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Tide Review
          </button>
          <button
            onClick={() => onNavigate('/tide-reviews')}
            className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
          >
            Open Tide Pack
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            Export Tide Pack
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#ED0677]/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-[#ED0677]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Breaker Resolution Center</h2>
              <p className="text-sm text-gray-600">Critical decisions blocking portfolio progress</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-amber-100 text-amber-800 rounded-lg text-sm font-bold">
            {breakers.filter(b => b.status !== 'Resolved').length} Action(s) Required
          </div>
        </div>
        
        <div className="space-y-4">
          {breakers.filter(b => b.status !== 'Resolved').map((breaker) => (
            <div key={breaker.id} className="border-2 border-[#ED0677]/20 bg-[#ED0677]/5 rounded-xl p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#ED0677]" />
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex gap-2 items-center mb-1">
                    <span className="px-2 py-0.5 bg-white border border-[#ED0677]/30 text-[#ED0677] rounded text-xs font-bold uppercase">Breaker {breaker.id}</span>
                    <span className="text-sm font-medium text-gray-500">{breaker.initiativeId}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{breaker.initiativeName}</h3>
                </div>
                <button 
                  onClick={() => onNavigate(`/breakers/${breaker.id}`)}
                  className="text-sm font-medium text-[#034EA2] hover:underline"
                >
                  View full context
                </button>
              </div>

              <div className="bg-white rounded-lg p-4 border border-gray-200 mb-4 shadow-sm">
                <p className="text-gray-800 font-medium mb-3">{breaker.decisionQuestion}</p>
                <div className="grid grid-cols-2 gap-3">
                  {breaker.options.map((option, idx) => (
                    <button 
                      key={idx}
                      onClick={() => onNavigate(`/breakers/${breaker.id}`)}
                      className="p-3 rounded-xl border text-left transition-all border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-bold text-gray-900 text-sm">Option {idx + 1}</span>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-3">{option}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Confidence Drops This Tide</h2>
            <p className="text-sm text-gray-600">Initiatives showing declining trends</p>
          </div>
        </div>
        <div className="space-y-3">
          {topIssues.map((initiative) => (
            <div
              key={initiative.id}
              onClick={() => onNavigate(`/initiatives/${initiative.id}`)}
              className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#034EA2] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{initiative.name}</h3>
                <span className="text-2xl font-bold text-red-600">{initiative.confidence}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="px-2 py-0.5 bg-white rounded text-xs">{initiative.capability}</span>
                <span>•</span>
                <span>{initiative.owner}</span>
                <span>•</span>
                <span className="text-red-600 font-medium">↓ Trending down</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Top Buoys This Tide</h2>
            <p className="text-sm text-gray-600">Critical risks and gaps</p>
          </div>
        </div>
        <div className="space-y-3">
          {buoys
            .filter(b => b.severity === 'Critical' || b.severity === 'High')
            .slice(0, 4)
            .map((buoy) => (
              <BuoyCard
                key={buoy.id}
                buoy={buoy}
                onClick={() => onNavigate(`/initiatives/${buoy.initiativeId}?tab=buoys`)}
              />
            ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#034EA2]/10 to-[#00C0F3]/10 rounded-2xl p-6 border border-[#034EA2]/20">
        <h3 className="font-bold text-gray-900 mb-3">Foam Themes (This Tide)</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• <span className="font-medium">Integration blockers</span> affecting 4 DAAI initiatives</li>
          <li>• <span className="font-medium">Evidence compliance</span> down 7% across portfolio</li>
          <li>• <span className="font-medium">Resource constraints</span> impacting 2 critical path items</li>
          <li>• <span className="font-medium">Baseline resets</span> recommended for 2 delayed initiatives</li>
        </ul>
      </div>
    </div>
  );
}
