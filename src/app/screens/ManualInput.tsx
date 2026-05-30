import { Upload, FileText, Plus } from 'lucide-react';

interface ManualInputProps {
  onNavigate: (path: string) => void;
}

export function ManualInput({ onNavigate }: ManualInputProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Manual Input Workspace</h1>
        <p className="text-gray-600 mt-1">PMO manual entries and kickoff deck extraction</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#034EA2]/10 flex items-center justify-center">
              <Plus className="w-6 h-6 text-[#034EA2]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Add Manual Update</h2>
              <p className="text-sm text-gray-600">For initiatives not in Aha/Jira</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Initiative</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                <option>Select initiative</option>
                <option>INI-008 Scientific Exchange AI Coach</option>
                <option>INI-014 Digital Therapeutics Integration</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Update Type</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                <option>Select update type</option>
                <option>Manual milestone update</option>
                <option>Status note</option>
                <option>Confidence override (requires approval)</option>
                <option>Blocker report</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Enter update details..."
                className="w-full px-4 py-2 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
              />
            </div>

            <button className="w-full px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium">
              Submit Manual Update
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Upload className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Kickoff Deck Extraction</h2>
              <p className="text-sm text-gray-600">Extract baseline from project documents</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Initiative</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                <option>Select initiative</option>
                <option>INI-006 Patient Adherence Predictor</option>
                <option>INI-014 Digital Therapeutics Integration</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#034EA2] hover:bg-[#034EA2]/5 transition-colors cursor-pointer">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-sm font-medium text-gray-700 mb-1">Upload kickoff deck</p>
              <p className="text-xs text-gray-500">PDF, PPTX, or DOCX (max 10MB)</p>
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Extraction Preview</h4>
              <p className="text-xs text-gray-700 mb-3">AI will extract:</p>
              <ul className="text-xs text-gray-700 space-y-1">
                <li>• Project objectives and goals</li>
                <li>• Key milestones and timeline</li>
                <li>• Stakeholders and ownership</li>
                <li>• Success criteria</li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('/confirm-correct')}
              className="w-full px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-colors font-medium"
            >
              Extract & Create Confirm/Correct Task
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200">
        <h3 className="font-bold text-gray-900 mb-3">Manual Fallback Guidance</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">When to use manual updates:</h4>
            <ul className="space-y-1 text-gray-700">
              <li>• Initiative not yet in Aha or Jira</li>
              <li>• Temporary system outage or degradation</li>
              <li>• Override computed values (requires approval)</li>
              <li>• Add context not captured in source systems</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Approval requirements:</h4>
            <ul className="space-y-1 text-gray-700">
              <li>• Status changes: Owner + PMO approval</li>
              <li>• Confidence overrides: Owner + PMO approval</li>
              <li>• Baseline resets: PMO + Leadership approval</li>
              <li>• Notes and context: No approval needed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
