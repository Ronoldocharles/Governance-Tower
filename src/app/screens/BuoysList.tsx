import { Filter } from 'lucide-react';
import { BuoyCard } from '../components/BuoyCard';
import { buoys } from '../data';
import { getSeverityColor } from '../utils';

interface BuoysListProps {
  onNavigate: (path: string) => void;
}

export function BuoysList({ onNavigate }: BuoysListProps) {
  const criticalCount = buoys.filter(b => b.severity === 'Critical').length;
  const highCount = buoys.filter(b => b.severity === 'High').length;
  const openCount = buoys.filter(b => b.status === 'Open').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Buoys (Risks & Alerts)</h1>
          <p className="text-gray-600 mt-1">{openCount} open buoys across {buoys.length} total</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="text-sm text-gray-600 mb-2">Total Buoys</div>
          <div className="text-3xl font-bold text-gray-900">{buoys.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-red-200 bg-red-50">
          <div className="text-sm text-gray-600 mb-2">Critical</div>
          <div className="text-3xl font-bold text-red-600">{criticalCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-orange-200 bg-orange-50">
          <div className="text-sm text-gray-600 mb-2">High</div>
          <div className="text-3xl font-bold text-orange-600">{highCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="text-sm text-gray-600 mb-2">Open</div>
          <div className="text-3xl font-bold text-gray-900">{openCount}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">All Buoys</h2>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        <div className="space-y-3">
          {buoys.map((buoy) => (
            <BuoyCard
              key={buoy.id}
              buoy={buoy}
              onClick={() => onNavigate(`/initiatives/${buoy.initiativeId}?tab=issues`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
