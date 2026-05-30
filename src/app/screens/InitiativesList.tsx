import { Plus, Filter } from 'lucide-react';
import { StatusPill } from '../components/StatusPill';
import { SourceBadge } from '../components/SourceBadge';
import { initiatives } from '../data';
import { formatDate } from '../utils';

interface InitiativesListProps {
  onNavigate: (path: string) => void;
  filterByOwner?: boolean;
}

export function InitiativesList({ onNavigate, filterByOwner = false }: InitiativesListProps) {
  const displayInitiatives = filterByOwner ? initiatives.slice(0, 5) : initiatives;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Initiatives (Workspaces)</h1>
          <p className="text-gray-600 mt-1">
            {displayInitiatives.length} {filterByOwner ? 'assigned to you' : 'total initiatives'}
          </p>
        </div>
        <button
          onClick={() => onNavigate('/initiatives/create')}
          className="flex items-center gap-2 px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Create Initiative
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium">
              All Capabilities
            </button>
            <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200">
              All Boxes
            </button>
            <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200">
              All Statuses
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Initiative
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Capability
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Box
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Owner
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Confidence
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Last Update
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Sources
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Buoys
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {displayInitiatives.map((initiative) => (
                <tr
                  key={initiative.id}
                  onClick={() => onNavigate(`/initiatives/${initiative.id}`)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900">{initiative.name}</span>
                      <span className="text-xs text-gray-500">{initiative.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                      {initiative.capability}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-gray-700">
                      {initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1]}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{initiative.owner}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusPill status={initiative.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-lg font-bold"
                        style={{
                          color:
                            initiative.confidence >= 80
                              ? '#10b981'
                              : initiative.confidence >= 65
                              ? '#3b82f6'
                              : initiative.confidence >= 50
                              ? '#f59e0b'
                              : '#ef4444'
                        }}
                      >
                        {initiative.confidence}
                      </span>
                      <span className="text-xs text-gray-500">
                        {initiative.confidenceTrend === 'up' ? '↑' :
                         initiative.confidenceTrend === 'down' ? '↓' : '→'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{formatDate(initiative.lastUpdate)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {initiative.sources.slice(0, 3).map((source) => (
                        <SourceBadge key={source} source={source} />
                      ))}
                      {initiative.sources.length > 3 && (
                        <span className="text-xs text-gray-500">+{initiative.sources.length - 3}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {initiative.buoyCount > 0 ? (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                        {initiative.buoyCount}
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
