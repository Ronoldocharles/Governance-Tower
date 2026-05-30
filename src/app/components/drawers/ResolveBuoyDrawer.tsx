import { Clock, AlertCircle } from 'lucide-react';
import { Drawer } from '../Drawer';
import { SourceBadge } from '../SourceBadge';
import { getSeverityColor } from '../../utils';
import type { Buoy } from '../../types';

interface ResolveBuoyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  buoy: Buoy | null;
  onResolve: () => void;
}

export function ResolveBuoyDrawer({ isOpen, onClose, buoy, onResolve }: ResolveBuoyDrawerProps) {
  const handleResolve = () => {
    onResolve();
    onClose();
  };

  if (!buoy) return null;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Resolve Buoy – ${buoy.type}`}
      footer={
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleResolve}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
          >
            Resolve
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Buoy Details</h3>
          <div className="p-4 bg-gray-50 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Type</span>
              <span className="font-semibold text-gray-900">{buoy.type}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Severity</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(buoy.severity)}`}>
                {buoy.severity}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Source</span>
              <SourceBadge source={buoy.source} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Age</span>
              <div className="flex items-center gap-1 text-sm text-gray-700">
                <Clock className="w-4 h-4" />
                <span>{buoy.ageInDays} days</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Reason</h3>
          <p className="text-sm text-gray-700 p-3 bg-gray-50 rounded-lg">
            {buoy.reason}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-gray-900 mb-3">Recommended Action</h3>
          <p className="text-sm text-[#034EA2] font-medium p-3 bg-blue-50 rounded-lg">
            → {buoy.recommendedAction}
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Resolution Notes (Optional)</label>
          <textarea
            rows={4}
            placeholder="Describe the mitigation or resolution..."
            className="w-full px-4 py-2 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
          />
        </div>

        <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
            <span className="text-sm font-medium text-emerald-900">Mitigation in place</span>
          </label>
        </div>
      </div>
    </Drawer>
  );
}
