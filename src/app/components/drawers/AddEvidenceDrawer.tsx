import { Link } from 'lucide-react';
import { Drawer } from '../Drawer';

interface AddEvidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initiativeName: string;
  onSave: () => void;
}

export function AddEvidenceDrawer({ isOpen, onClose, initiativeName, onSave }: AddEvidenceDrawerProps) {
  const handleSave = () => {
    onSave();
    onClose();
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Evidence Buoys – Add Evidence"
      footer={
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
          >
            Save Evidence
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
          <div className="flex items-center gap-2 mb-1">
            <Link className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-blue-900">Add Evidence Link</span>
          </div>
          <p className="text-sm text-blue-800">
            Adding evidence for: <span className="font-medium">{initiativeName}</span>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Evidence Link URL</label>
          <input
            type="url"
            placeholder="https://sharepoint.com/documents/..."
            className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Evidence Type</label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
            <option>Select type</option>
            <option>Approval</option>
            <option>Specification</option>
            <option>Test Results</option>
            <option>Sign-off</option>
            <option>Architecture Documentation</option>
            <option>Privacy Impact Assessment</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Attach to Milestone/Decision (Optional)
          </label>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
            <option>None</option>
            <option>Milestone: Data Integration Complete</option>
            <option>Milestone: Phase 1 Launch</option>
            <option>Decision: API Vendor Selection</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
          <textarea
            rows={3}
            placeholder="Additional context about this evidence..."
            className="w-full px-4 py-2 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
          />
        </div>
      </div>
    </Drawer>
  );
}
