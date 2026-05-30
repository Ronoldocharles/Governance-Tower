import { Database, GitBranch, Activity } from 'lucide-react';

interface LineageProps {
  onNavigate: (path: string) => void;
}

export function Lineage({ onNavigate }: LineageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Lineage View</h1>
        <p className="text-gray-600 mt-1">Data flow and computation traceability (Concept)</p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-sm text-blue-900">
          <strong>Note:</strong> This is a UI concept demonstrating OpenLineage/Marquez-style data lineage visualization.
          Not actual Marquez UI.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">System Lineage Graph</h2>

        <div className="flex items-center justify-between mb-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-2xl bg-purple-100 border-2 border-purple-300 flex items-center justify-center">
              <Database className="w-10 h-10 text-purple-600" />
            </div>
            <span className="text-sm font-semibold text-gray-900">Sources</span>
            <span className="text-xs text-gray-600">Aha, Jira, Teams</span>
          </div>

          <div className="flex-1 h-1 bg-gradient-to-r from-purple-300 to-blue-300 mx-4" />

          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-2xl bg-blue-100 border-2 border-blue-300 flex items-center justify-center">
              <Database className="w-10 h-10 text-blue-600" />
            </div>
            <span className="text-sm font-semibold text-gray-900">Portfolio Memory</span>
            <span className="text-xs text-gray-600">Truth store</span>
          </div>

          <div className="flex-1 h-1 bg-gradient-to-r from-blue-300 to-cyan-300 mx-4" />

          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-2xl bg-cyan-100 border-2 border-cyan-300 flex items-center justify-center">
              <Activity className="w-10 h-10 text-cyan-600" />
            </div>
            <span className="text-sm font-semibold text-gray-900">Compute</span>
            <span className="text-xs text-gray-600">Currents, Buoys</span>
          </div>

          <div className="flex-1 h-1 bg-gradient-to-r from-cyan-300 to-emerald-300 mx-4" />

          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-2xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center">
              <GitBranch className="w-10 h-10 text-emerald-600" />
            </div>
            <span className="text-sm font-semibold text-gray-900">Outputs</span>
            <span className="text-xs text-gray-600">Tide Pack, Foam</span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3 text-xs">
          <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
            <div className="font-semibold text-purple-900 mb-1">Wave Update</div>
            <div className="text-purple-700">Signal capture</div>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="font-semibold text-blue-900 mb-1">State Merge</div>
            <div className="text-blue-700">Conflict resolution</div>
          </div>
          <div className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
            <div className="font-semibold text-cyan-900 mb-1">compute_currents</div>
            <div className="text-cyan-700">Confidence, status</div>
          </div>
          <div className="p-3 bg-teal-50 rounded-lg border border-teal-200">
            <div className="font-semibold text-teal-900 mb-1">detect_buoys</div>
            <div className="text-teal-700">Risk detection</div>
          </div>
          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <div className="font-semibold text-emerald-900 mb-1">compile_tide_pack</div>
            <div className="text-emerald-700">Review bundle</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Confidence Field Lineage</h2>
        <div className="p-6 bg-gray-50 rounded-xl">
          <div className="mb-4">
            <span className="font-semibold text-gray-900">confidence_current</span>
            <span className="text-sm text-gray-600 ml-2">depends on:</span>
          </div>
          <div className="space-y-2 pl-6 border-l-2 border-[#034EA2]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
              <span className="text-sm text-gray-700">
                <code className="px-2 py-0.5 bg-gray-200 rounded text-xs">blocker_age_days</code>
                <span className="text-gray-500 ml-2">(from Teams transcript analysis)</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
              <span className="text-sm text-gray-700">
                <code className="px-2 py-0.5 bg-gray-200 rounded text-xs">milestone_slip_days</code>
                <span className="text-gray-500 ml-2">(from Jira epic dates)</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
              <span className="text-sm text-gray-700">
                <code className="px-2 py-0.5 bg-gray-200 rounded text-xs">action_overdue_count</code>
                <span className="text-gray-500 ml-2">(from Teams decisions + Jira tasks)</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#034EA2]" />
              <span className="text-sm text-gray-700">
                <code className="px-2 py-0.5 bg-gray-200 rounded text-xs">evidence_coverage_ratio</code>
                <span className="text-gray-500 ml-2">(from SharePoint/OneDrive scan)</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Explainability Benefit</h4>
          <p className="text-sm text-gray-700">
            Field-level lineage enables "Why did confidence change?" queries. Each driver traces back to source system
            signals with timestamps, creating audit trails for governance decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
