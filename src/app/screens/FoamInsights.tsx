import { Sparkles, TrendingDown, AlertTriangle, BarChart3 } from 'lucide-react';
import { initiatives } from '../data';

interface FoamInsightsProps {
  onNavigate: (path: string) => void;
}

export function FoamInsights({ onNavigate }: FoamInsightsProps) {
  const capabilities = ['EMS', 'ECO AI', 'Omni AI', 'DAAI'];
  const boxes = ['BOX 1', 'BOX 2', 'BOX 3', 'BOX 4'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Foam Insights (Patterns)</h1>
          <p className="text-gray-600 mt-1">Cross-portfolio trends and anomalies</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#00C0F3]/20 to-[#034EA2]/20 rounded-2xl p-8 border border-[#00C0F3]/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#00C0F3] flex items-center justify-center">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Foam Themes (This Tide)</h2>
            <p className="text-gray-600">AI-detected patterns across the portfolio</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="bg-white/80 backdrop-blur rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-2">Integration Challenges</h3>
            <p className="text-sm text-gray-700 mb-3">4 initiatives showing API and data integration blockers, primarily affecting DAAI capability projects.</p>
            <button
              onClick={() => onNavigate('/initiatives')}
              className="text-sm text-[#034EA2] hover:underline font-medium"
            >
              View impacted initiatives →
            </button>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-2">Evidence Compliance Drift</h3>
            <p className="text-sm text-gray-700 mb-3">Portfolio evidence coverage dropped from 78% to 71%. Gap highest in data analytics initiatives.</p>
            <button
              onClick={() => onNavigate('/buoys')}
              className="text-sm text-[#034EA2] hover:underline font-medium"
            >
              View evidence gaps →
            </button>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-2">Resource Constraints</h3>
            <p className="text-sm text-gray-700 mb-3">2 critical initiatives flagged resource shortages. Pattern: engineering talent reallocation to production issues.</p>
            <button
              onClick={() => onNavigate('/buoys')}
              className="text-sm text-[#034EA2] hover:underline font-medium"
            >
              View resource analysis →
            </button>
          </div>
          <div className="bg-white/80 backdrop-blur rounded-xl p-4">
            <h3 className="font-bold text-gray-900 mb-2">Reporting Quality</h3>
            <p className="text-sm text-gray-700 mb-3">6 initiatives have overdue confirm/correct tasks. Compliance down 12% from last tide.</p>
            <button
              onClick={() => onNavigate('/confirm-correct')}
              className="text-sm text-[#034EA2] hover:underline font-medium"
            >
              Send bulk nudge →
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingDown className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-900">Currents Drift by Capability</h2>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {capabilities.map(cap => {
            const capInitiatives = initiatives.filter(i => i.capability === cap);
            const avgConfidence = Math.round(
              capInitiatives.reduce((sum, i) => sum + i.confidence, 0) / capInitiatives.length
            );
            return (
              <div key={cap} className="p-4 bg-gray-50 rounded-xl">
                <div className="text-sm font-medium text-gray-700 mb-2">{cap}</div>
                <div className="text-3xl font-bold mb-1" style={{
                  color: avgConfidence >= 75 ? '#10b981' : avgConfidence >= 60 ? '#f59e0b' : '#ef4444'
                }}>
                  {avgConfidence}
                </div>
                <div className="text-xs text-gray-600">{capInitiatives.length} initiatives</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          <h2 className="text-xl font-bold text-gray-900">Repeat Buoys</h2>
        </div>
        <div className="space-y-3">
          <div className="p-4 bg-red-50 rounded-xl border border-red-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">Evidence gaps</span>
              <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                Recurring in 5 initiatives
              </span>
            </div>
            <p className="text-sm text-gray-700">Missing documentation for privacy assessments and architecture updates.</p>
          </div>
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">Milestone slips</span>
              <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                Recurring in 3 initiatives
              </span>
            </div>
            <p className="text-sm text-gray-700">Integration and API access delays creating cascading timeline impacts.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <BarChart3 className="w-6 h-6 text-[#034EA2]" />
          <h2 className="text-xl font-bold text-gray-900">Hotspot Matrix (Capability × Box)</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-3 text-sm font-semibold text-gray-600"></th>
                {boxes.map(box => (
                  <th key={box} className="text-center p-3 text-sm font-semibold text-gray-600">{box}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capabilities.map(cap => (
                <tr key={cap} className="border-b border-gray-200">
                  <td className="p-3 text-sm font-medium text-gray-700">{cap}</td>
                  {boxes.map(box => {
                    const count = initiatives.filter(i =>
                      i.capability === cap && i.box.startsWith(box)
                    ).length;
                    return (
                      <td key={box} className="p-3 text-center">
                        {count > 0 ? (
                          <div
                            className="inline-flex items-center justify-center w-10 h-10 rounded-lg font-bold text-sm"
                            style={{
                              backgroundColor: count >= 3 ? '#ef4444' : count >= 2 ? '#f59e0b' : '#10b981',
                              color: 'white'
                            }}
                          >
                            {count}
                          </div>
                        ) : (
                          <span className="text-gray-300">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
