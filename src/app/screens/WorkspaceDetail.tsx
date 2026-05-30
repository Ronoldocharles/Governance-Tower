import { useState, useEffect } from 'react';
import { ArrowLeft, Activity, AlertTriangle, History, CheckCircle2, Link, Gavel } from 'lucide-react';
import { StatusPill } from '../components/StatusPill';
import { ConfidenceMeter } from '../components/ConfidenceMeter';
import { SourceBadge } from '../components/SourceBadge';
import { BuoyCard } from '../components/BuoyCard';
import { initiatives, buoys, waveEvents } from '../data';
import { formatDate } from '../utils';

interface WorkspaceDetailProps {
  initiativeId: string;
  onNavigate: (path: string) => void;
  defaultTab?: string;
}

type Tab = 'overview' | 'stream' | 'issues';

export function WorkspaceDetail({ initiativeId, onNavigate, defaultTab = 'overview' }: WorkspaceDetailProps) {
  const [activeTab, setActiveTab] = useState<Tab>((['overview', 'stream', 'issues'].includes(defaultTab) ? defaultTab : 'overview') as Tab);
  const initiative = initiatives.find(i => i.id === initiativeId);
  const initiativeBuoys = buoys.filter(b => b.initiativeId === initiativeId);
  const initiativeEvents = waveEvents.filter(e => e.initiativeId === initiativeId);

  useEffect(() => {
    if (['overview', 'stream', 'issues'].includes(defaultTab)) {
      setActiveTab(defaultTab as Tab);
    }
  }, [defaultTab]);

  if (!initiative) {
    return <div>Initiative not found</div>;
  }

  const tabs = [
    { id: 'overview' as Tab, label: 'Overview & Health', icon: Activity },
    { id: 'stream' as Tab, label: 'Wave Stream', icon: History },
    { id: 'issues' as Tab, label: 'Active Issues', icon: AlertTriangle, badge: initiativeBuoys.length }
  ];

  return (
    <div className="space-y-6">
      <button
        onClick={() => onNavigate('/initiatives')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Initiatives
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h1 className="text-2xl font-bold text-gray-900">{initiative.name}</h1>
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-sm font-medium">
                {initiative.capability}
              </span>
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">
                {initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1]}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <StatusPill status={initiative.status} />
              <ConfidenceMeter
                value={initiative.confidence}
                trend={initiative.confidenceTrend}
                showSparkline
              />
              <div className="flex gap-1">
                {initiative.sources.map((source) => (
                  <SourceBadge key={source} source={source} />
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {initiative.hasPendingApproval && (
              <button
                onClick={() => onNavigate('/confirm-correct')}
                className="px-4 py-2 bg-[#ED0677] text-white rounded-xl hover:bg-[#ED0677]/90 transition-colors font-medium"
              >
                Confirm/Correct
              </button>
            )}
            <button
              onClick={() => onNavigate('/manual-input')}
              className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Add Manual Update
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 -mx-6 px-6">
          <div className="flex gap-6 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#034EA2] text-[#034EA2] font-semibold'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Objective</h3>
                  <p className="text-gray-700">{initiative.objective}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-600 mb-1">Owner</div>
                    <div className="font-semibold text-gray-900">{initiative.owner}</div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-600 mb-1">Last Updated</div>
                    <div className="font-semibold text-gray-900">{formatDate(initiative.lastUpdate)}</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Timeline</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Baseline Start:</span>
                      <span className="font-medium">{formatDate(initiative.timeline.baselineStart)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Baseline End:</span>
                      <span className="font-medium">{formatDate(initiative.timeline.baselineEnd)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Forecast End:</span>
                      <span className="font-medium text-amber-600">{formatDate(initiative.timeline.forecastEnd)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Merged 'Currents' section */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-gray-900">Health Signals</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Confidence</span>
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-1">{initiative.confidence}</div>
                    <div className="text-xs text-gray-600">
                      <span className={initiative.confidenceTrend === 'down' ? 'text-red-600' : 'text-emerald-600'}>
                        {initiative.confidenceTrend === 'up' ? '↑' : initiative.confidenceTrend === 'down' ? '↓' : '→'}
                      </span> trend
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Status</span>
                    </div>
                    <div className="text-xl font-bold text-emerald-600 mb-1 leading-tight">{initiative.status}</div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-bold text-gray-900 mb-2">Recent Factors</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">• Milestone slip detected</span>
                      <span className="text-red-600 font-medium">-8 pts</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">• Blocker identified</span>
                      <span className="text-red-600 font-medium">-6 pts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stream' && (
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Unified Activity Stream</h3>
              <div className="space-y-4">
                {initiativeEvents.map((event) => (
                  <div key={event.id} className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex-shrink-0 w-2 h-2 rounded-full bg-[#034EA2] mt-2" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900">{event.type}</span>
                        <SourceBadge source={event.source} />
                        <span className="text-xs text-gray-500">{formatDate(event.timestamp)}</span>
                      </div>
                      <p className="text-sm text-gray-700">{event.description}</p>
                      {event.link && (
                        <a href="#" className="text-xs text-[#034EA2] hover:underline mt-1 inline-block">
                          View source →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 border border-gray-200 rounded-xl text-center">
                 <Gavel className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                 <h4 className="font-bold text-gray-900">Extracted Decisions</h4>
                 <p className="text-sm text-gray-500 mt-1">No major decisions flagged in this stream</p>
               </div>
               <div className="p-6 border border-gray-200 rounded-xl text-center">
                 <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                 <h4 className="font-bold text-gray-900">System Audit Trail</h4>
                 <p className="text-sm text-gray-500 mt-1">System logs are captured securely</p>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'issues' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Actionable Signals ({initiativeBuoys.length})</h3>
              <button className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
                Filter Signals
              </button>
            </div>

            {initiativeBuoys.length > 0 ? (
              <div className="space-y-4">
                {initiativeBuoys.map((buoy) => (
                  <BuoyCard key={buoy.id} buoy={buoy} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No active issues detected</p>
              </div>
            )}
            
            <div className="mt-8 pt-8 border-t border-gray-200">
               <h4 className="text-md font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <Link className="w-4 h-4 text-gray-500" />
                 Evidence Gaps
               </h4>
               <p className="text-sm text-gray-600">The system has not identified any missing evidence links for current deliverables.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
