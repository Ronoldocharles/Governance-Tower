import { useState } from 'react';
import { CheckCircle2, X, AlertCircle, Link, FileText } from 'lucide-react';
import { Drawer } from '../Drawer';
import { SourceBadge } from '../SourceBadge';
import { BuoyCard } from '../BuoyCard';
import { cn } from '../../utils';
import type { Initiative, Buoy } from '../../types';

interface ResolveInitiativeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initiative: Initiative | null;
  buoys: Buoy[];
  blockingReason?: string;
  onResolve: () => void;
}

type Tab = 'confirm-correct' | 'buoys' | 'evidence';

export function ResolveInitiativeDrawer({
  isOpen,
  onClose,
  initiative,
  buoys,
  blockingReason,
  onResolve
}: ResolveInitiativeDrawerProps) {
  const getDefaultTab = (): Tab => {
    if (blockingReason === 'Confirm pending' || blockingReason === 'Transcript unavailable') {
      return 'confirm-correct';
    } else if (blockingReason === 'Unresolved buoys') {
      return 'buoys';
    } else if (blockingReason === 'Evidence gap') {
      return 'evidence';
    }
    return 'confirm-correct';
  };

  const [activeTab, setActiveTab] = useState<Tab>(getDefaultTab());
  const [showCorrectMode, setShowCorrectMode] = useState(false);

  if (!initiative) return null;

  const handleConfirm = () => {
    onResolve();
    onClose();
  };

  const handleSaveCorrection = () => {
    onResolve();
    onClose();
  };

  const tabs = [
    { id: 'confirm-correct' as Tab, label: 'Confirm / Correct', icon: CheckCircle2 },
    { id: 'buoys' as Tab, label: 'Buoys (Risks & Alerts)', icon: AlertCircle, count: buoys.length },
    { id: 'evidence' as Tab, label: 'Evidence Buoys', icon: Link }
  ];

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Resolve Initiative – ${initiative.name}`}
      width="lg"
      footer={
        <div className="flex justify-end gap-3">
          {activeTab === 'confirm-correct' && !showCorrectMode && (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Reject
              </button>
              <button
                onClick={() => setShowCorrectMode(true)}
                className="px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-colors font-medium"
              >
                Correct
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
              >
                Confirm
              </button>
            </>
          )}
          {activeTab === 'confirm-correct' && showCorrectMode && (
            <>
              <button
                onClick={() => setShowCorrectMode(false)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCorrection}
                className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
              >
                Save Correction
              </button>
            </>
          )}
          {activeTab === 'evidence' && (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
              >
                Mark Evidence Complete
              </button>
            </>
          )}
        </div>
      }
    >
      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 -mx-6 px-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 border-b-2 transition-colors',
                activeTab === tab.id
                  ? 'border-[#034EA2] text-[#034EA2] font-semibold'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'confirm-correct' && (
        <div className="space-y-6">
          {blockingReason === 'Transcript unavailable' && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-900 mb-1">Manual Input Required</h4>
                  <p className="text-sm text-amber-800">
                    Teams transcript unavailable. Please manually confirm status and confidence changes.
                  </p>
                </div>
              </div>
            </div>
          )}

          {!showCorrectMode ? (
            <>
              <div>
                <h3 className="font-bold text-gray-900 mb-3">AI Suggested Changes</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Confidence</span>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">{initiative.confidence + 12}</span>
                        <span className="text-gray-400">→</span>
                        <span className="text-lg font-bold text-amber-600">{initiative.confidence}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Status</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900">On track</span>
                        <span className="text-gray-400">→</span>
                        <span className="text-sm font-medium text-amber-600">At risk</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Why?</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-red-600">-8</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">Milestone slip detected</div>
                      <div className="flex items-center gap-2">
                        <SourceBadge source="Jira" />
                        <span className="text-gray-600">Data integration delayed 14 days</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-red-600">-6</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">Active blocker identified</div>
                      <div className="flex items-center gap-2">
                        <SourceBadge source="Teams" />
                        <span className="text-gray-600">API access issues discussed in meeting</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-amber-600">-2</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">Action items overdue</div>
                      <div className="flex items-center gap-2">
                        <SourceBadge source="PMO Manual" />
                        <span className="text-gray-600">2 action items past due date</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Corrected Confidence</label>
                <input
                  type="number"
                  defaultValue={initiative.confidence}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Corrected Status</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent">
                  <option>On track</option>
                  <option selected>At risk</option>
                  <option>Delayed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Correction Notes</label>
                <textarea
                  rows={3}
                  placeholder="Explain why you're correcting the AI suggestion..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'buoys' && (
        <div className="space-y-4">
          {buoys.length > 0 ? (
            buoys.map((buoy) => (
              <div key={buoy.id} className="space-y-2">
                <BuoyCard buoy={buoy} />
                <div className="flex gap-2">
                  <button
                    onClick={handleConfirm}
                    className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
                  >
                    Mark Resolved
                  </button>
                  <button className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Request Clarification
                  </button>
                  <button className="flex-1 px-3 py-2 bg-[#ED0677] text-white rounded-lg hover:bg-[#ED0677]/90 transition-colors text-sm font-medium">
                    Escalate
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No active buoys for this initiative</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'evidence' && (
        <div className="space-y-6">
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-900 mb-1">Evidence Gap Detected</h4>
                <p className="text-sm text-amber-800">
                  Missing: Privacy impact assessment, Architecture documentation
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-3">Evidence Links</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-900">Project Charter (SharePoint)</span>
                </div>
                <span className="text-xs text-gray-500">Added 3 days ago</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-900">Technical Spec (Confluence)</span>
                </div>
                <span className="text-xs text-gray-500">Added 5 days ago</span>
              </div>
            </div>
          </div>

          <button className="w-full px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium">
            + Add Evidence Link
          </button>
        </div>
      )}
    </Drawer>
  );
}
