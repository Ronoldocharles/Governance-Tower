import { useState } from 'react';
import { Shield, Tags, Box, AlertTriangle, Waves, Users, Lock, Clock } from 'lucide-react';

interface AdminProps {
  onNavigate: (path: string) => void;
}

type AdminTab = 'capabilities' | 'boxes' | 'buoys' | 'tide' | 'roles' | 'gates' | 'audit';

export function Admin({ onNavigate }: AdminProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('capabilities');

  const tabs = [
    { id: 'capabilities' as AdminTab, label: 'Capability Taxonomy', icon: Tags },
    { id: 'boxes' as AdminTab, label: 'Box Definitions', icon: Box },
    { id: 'buoys' as AdminTab, label: 'Buoy Categories', icon: AlertTriangle },
    { id: 'tide' as AdminTab, label: 'Tide Cadence', icon: Waves },
    { id: 'roles' as AdminTab, label: 'Role Access', icon: Users },
    { id: 'gates' as AdminTab, label: 'Approval Gates', icon: Lock },
    { id: 'audit' as AdminTab, label: 'Audit Retention', icon: Clock }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-[#034EA2] flex items-center justify-center">
          <Shield className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin (Taxonomy & Access)</h1>
          <p className="text-gray-600">System configuration and governance settings</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 flex overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#034EA2] text-[#034EA2] font-semibold bg-[#034EA2]/5'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'capabilities' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Capability Taxonomy</h3>
              <div className="space-y-3">
                {['EMS', 'ECO AI', 'Omni AI', 'DAAI'].map(cap => (
                  <div key={cap} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <span className="font-semibold text-gray-900">{cap}</span>
                      <p className="text-sm text-gray-600 mt-1">
                        {cap === 'EMS' && 'Enterprise Management Systems'}
                        {cap === 'ECO AI' && 'Enterprise Content & Operations AI'}
                        {cap === 'Omni AI' && 'Omnichannel AI Solutions'}
                        {cap === 'DAAI' && 'Data Analytics & AI'}
                      </p>
                    </div>
                    <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'boxes' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Box Definitions</h3>
              <div className="space-y-3">
                {[
                  { id: 'BOX 1', name: 'Internal Transformation', desc: 'Internal process and capability enhancement' },
                  { id: 'BOX 2', name: 'Client Automation', desc: 'Client-facing automation and efficiency' },
                  { id: 'BOX 3', name: 'AI-Enabled Workflows', desc: 'AI-powered workflow optimization' },
                  { id: 'BOX 4', name: 'Pharma OS 2.0', desc: 'Next-generation platform foundation' }
                ].map(box => (
                  <div key={box.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <span className="font-semibold text-gray-900">{box.id}: {box.name}</span>
                      <p className="text-sm text-gray-600 mt-1">{box.desc}</p>
                    </div>
                    <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'buoys' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Buoy Categories & Severity Thresholds</h3>
              <div className="space-y-3">
                {[
                  { type: 'Milestone slip', threshold: '> 7 days', severity: 'High' },
                  { type: 'Confidence drop', threshold: '> 10 points', severity: 'Critical' },
                  { type: 'Blocker', threshold: 'Any active', severity: 'High' },
                  { type: 'Evidence gap', threshold: '> 5 days', severity: 'Medium' },
                  { type: 'Reporting gap', threshold: '> 3 days overdue', severity: 'Medium' },
                  { type: 'Action overdue', threshold: '> 2 days', severity: 'Medium' }
                ].map(buoy => (
                  <div key={buoy.type} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <span className="font-semibold text-gray-900">{buoy.type}</span>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-600">Threshold: {buoy.threshold}</span>
                        <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-medium">
                          {buoy.severity}
                        </span>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tide' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Tide Cadence Defaults</h3>
              <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-semibold text-gray-900">Default Tide Cadence</span>
                    <p className="text-sm text-gray-600 mt-1">Primary review cycle frequency</p>
                  </div>
                  <span className="px-4 py-2 bg-[#034EA2] text-white rounded-lg font-medium">Weekly</span>
                </div>
                <div className="text-sm text-gray-700">
                  Tide Packs generated every Friday at 5:00 PM. Next pack: May 16, 2026.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Role Access Configuration</h3>
              <div className="space-y-3">
                {[
                  { role: 'PMO', permissions: 'Full access: create, edit, approve, manage all initiatives' },
                  { role: 'Owner', permissions: 'Manage assigned initiatives, confirm/correct, add updates' },
                  { role: 'Leadership', permissions: 'Read-only view, approve breakers, export tide packs' }
                ].map(item => (
                  <div key={item.role} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{item.role}</span>
                      <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                        Edit
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">{item.permissions}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gates' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Approval Gates Configuration</h3>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-gray-900">Default Approval Gate</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    Owner + PMO
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-3">
                  Status changes, confidence overrides, baseline resets, and breaker activation require dual approval.
                </p>
                <div className="text-xs text-gray-600">
                  • Owner initiates change request<br />
                  • PMO reviews and approves/rejects<br />
                  • Change committed to truth after both approvals
                </div>
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Audit Retention Settings</h3>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Wave Log Retention:</span>
                    <span className="font-medium text-gray-900">Unlimited (append-only)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Proposal History:</span>
                    <span className="font-medium text-gray-900">2 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Tide Pack Archive:</span>
                    <span className="font-medium text-gray-900">5 years</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
