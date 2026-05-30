import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface CreateInitiativeProps {
  onNavigate: (path: string) => void;
}

const steps = ['Basics', 'Classification', 'Mapping', 'Baseline', 'Governance'];

export function CreateInitiative({ onNavigate }: CreateInitiativeProps) {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="space-y-6">
      <button
        onClick={() => onNavigate('/initiatives')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Initiatives
      </button>

      <div>
        <h1 className="text-3xl font-bold text-gray-900">Create New Initiative</h1>
        <p className="text-gray-600 mt-1">Setup wizard for new workspace</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                    index < currentStep
                      ? 'bg-emerald-600 text-white'
                      : index === currentStep
                      ? 'bg-[#034EA2] text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index < currentStep ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                <span
                  className={`font-medium ${
                    index === currentStep ? 'text-gray-900' : 'text-gray-500'
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 bg-gray-200 mx-4" />
              )}
            </div>
          ))}
        </div>

        <div className="space-y-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Initiative Name</label>
                <input
                  type="text"
                  placeholder="Enter initiative name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Owner</label>
                <input
                  type="text"
                  placeholder="Enter owner name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Unit</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                  <option>Select business unit</option>
                  <option>Commercial</option>
                  <option>R&D</option>
                  <option>Operations</option>
                  <option>Technology</option>
                </select>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Capability</label>
                <div className="grid grid-cols-2 gap-3">
                  {['EMS', 'ECO AI', 'Omni AI', 'DAAI'].map(cap => (
                    <button
                      key={cap}
                      className="p-4 border-2 border-gray-300 rounded-xl hover:border-[#034EA2] hover:bg-[#034EA2]/5 transition-colors text-left"
                    >
                      <span className="font-semibold text-gray-900">{cap}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Box</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'BOX 1 Internal Transformation',
                    'BOX 2 Client Automation',
                    'BOX 3 AI-Enabled Workflows',
                    'BOX 4 Pharma OS 2.0'
                  ].map(box => (
                    <button
                      key={box}
                      className="p-4 border-2 border-gray-300 rounded-xl hover:border-[#034EA2] hover:bg-[#034EA2]/5 transition-colors text-left"
                    >
                      <span className="text-sm font-semibold text-gray-900">{box}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-gray-900 mb-2">Connect Data Sources</h4>
                <p className="text-sm text-gray-700 mb-4">
                  Link this initiative to existing records in connected systems
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Aha Record ID</label>
                    <input
                      type="text"
                      placeholder="Enter Aha record ID or skip for manual"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jira Epic/Project Key</label>
                    <input
                      type="text"
                      placeholder="Enter Jira epic or project key"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Teams Channel URL</label>
                    <input
                      type="text"
                      placeholder="Enter Teams channel URL"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Evidence Root (SharePoint/OneDrive)</label>
                    <input
                      type="text"
                      placeholder="Enter evidence folder path"
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <h4 className="font-semibold text-gray-900 mb-2">Baseline Source</h4>
                <div className="space-y-3">
                  <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-[#034EA2] hover:bg-white transition-colors text-left">
                    <div className="font-semibold text-gray-900 mb-1">Import from Aha</div>
                    <div className="text-sm text-gray-600">Use milestones from connected Aha record</div>
                  </button>
                  <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-[#034EA2] hover:bg-white transition-colors text-left">
                    <div className="font-semibold text-gray-900 mb-1">Upload Kickoff Deck</div>
                    <div className="text-sm text-gray-600">Extract milestones from project kickoff document</div>
                  </button>
                  <button className="w-full p-4 border-2 border-gray-300 rounded-xl hover:border-[#034EA2] hover:bg-white transition-colors text-left">
                    <div className="font-semibold text-gray-900 mb-1">Manual Entry</div>
                    <div className="text-sm text-gray-600">Enter baseline milestones manually</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tide Cadence</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                  <option>Weekly (Default)</option>
                  <option>Bi-weekly</option>
                  <option>Monthly</option>
                </select>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Approval Gate</h4>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked readOnly className="w-4 h-4" />
                  <span className="text-sm text-gray-700">Require Owner + PMO approval for truth-changing updates</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Evidence Expectations</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Architecture documentation required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Privacy impact assessment required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span className="text-sm text-gray-700">Security review required</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5" />
            Previous
          </button>
          {currentStep < steps.length - 1 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              className="flex items-center gap-2 px-6 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
            >
              Next
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={() => onNavigate('/initiatives')}
              className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
            >
              <Check className="w-5 h-5" />
              Create Initiative
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
