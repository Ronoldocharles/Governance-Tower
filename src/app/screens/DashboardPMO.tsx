import { useState } from 'react';
import { TrendingUp, AlertCircle, CheckCircle2, FileText, Send, X, MessageSquare } from 'lucide-react';
import { BuoyCard } from '../components/BuoyCard';
import type { Initiative, Buoy } from '../types';

interface DashboardPMOProps {
  onNavigate: (path: string) => void;
  initiativesList: Initiative[];
  buoysList: Buoy[];
}

export function DashboardPMO({ onNavigate, initiativesList, buoysList }: DashboardPMOProps) {
  const [showNudgeModal, setShowNudgeModal] = useState(false);
  const [nudgeSent, setNudgeSent] = useState(false);

  const stats = {
    total: initiativesList.length,
    onTrack: initiativesList.filter(i => i.status === 'On track').length,
    atRisk: initiativesList.filter(i => i.status === 'At risk').length,
    delayed: initiativesList.filter(i => i.status === 'Delayed').length,
    avgConfidence: initiativesList.length > 0 ? Math.round(initiativesList.reduce((sum, i) => sum + i.confidence, 0) / initiativesList.length) : 0,
    buoysOpen: buoysList.filter(b => b.status === 'Open').length
  };

  const openBuoys = buoysList.filter(b => b.status === 'Open');

  const handleBulkNudge = () => {
    setNudgeSent(true);
    setTimeout(() => {
      setShowNudgeModal(false);
      setNudgeSent(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">PMO Action Center</h1>
          <p className="text-gray-600 mt-1">Your prioritized queue of escalations and signals</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            Sync Sources
          </button>
          <button
            onClick={() => onNavigate('/tide-review-weekly')}
            className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
          >
            Tide Review
          </button>
        </div>
      </div>

      {/* Action Queue and Map Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT COLUMN: ACTION QUEUE (Priority) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border-2 border-[#034EA2]/20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#034EA2]" />
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#034EA2]" />
                  Active Buoys requiring your attention
                </h2>
                <p className="text-sm text-gray-600 mt-1">{stats.buoysOpen} open signals pulled from Jira, Teams, and Aha!</p>
              </div>
              <button 
                onClick={() => setShowNudgeModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium text-sm shadow-sm"
              >
                <Send className="w-4 h-4" />
                Smart Bulk Nudge ({openBuoys.length})
              </button>
            </div>
            
            <div className="space-y-3">
              {openBuoys.slice(0, 5).map((buoy) => (
                <BuoyCard
                  key={buoy.id}
                  buoy={buoy}
                  onClick={() => onNavigate(`/initiatives/${buoy.initiativeId}?tab=issues`)}
                />
              ))}
              {openBuoys.length > 5 && (
                <button 
                  onClick={() => onNavigate('/buoys')}
                  className="w-full py-3 text-sm text-[#034EA2] font-medium hover:bg-blue-50 rounded-xl transition-colors"
                >
                  View all {openBuoys.length} open buoys →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PORTFOLIO HEALTH & MAP */}
        <div className="space-y-6">
          {/* Compact Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-sm text-gray-600 mb-1">Portfolio Health</div>
              <div className="text-2xl font-bold text-emerald-600 flex items-center gap-2">
                {Math.round((stats.onTrack / stats.total) * 100)}%
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-gray-200">
              <div className="text-sm text-gray-600 mb-1">Avg Confidence</div>
              <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
                {stats.avgConfidence}
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Currents Map */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Currents Map</h2>
            <div className="space-y-2">
              {initiativesList.map((initiative) => (
                <div
                  key={initiative.id}
                  onClick={() => onNavigate(`/initiatives/${initiative.id}`)}
                  className="p-3 rounded-xl border cursor-pointer hover:shadow-md transition-all flex items-center justify-between"
                  style={{
                    borderColor:
                      initiative.status === 'On track' ? '#10b981' :
                      initiative.status === 'At risk' ? '#f59e0b' :
                      initiative.status === 'Delayed' ? '#ef4444' : '#e5e7eb',
                    backgroundColor:
                      initiative.status === 'On track' ? '#f0fdf4' :
                      initiative.status === 'At risk' ? '#fffbeb' :
                      initiative.status === 'Delayed' ? '#fef2f2' : '#f9fafb'
                  }}
                >
                  <div className="truncate pr-3">
                    <div className="text-sm font-semibold text-gray-900 truncate">{initiative.name}</div>
                    <div className="text-xs text-gray-500">{initiative.status}</div>
                  </div>
                  <div className="flex-shrink-0 text-lg font-bold" style={{
                    color: initiative.confidence >= 80 ? '#10b981' : initiative.confidence >= 50 ? '#f59e0b' : '#ef4444'
                  }}>
                    {initiative.confidence}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Smart Nudge Modal */}
      {showNudgeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-blue-50/50">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#034EA2]" />
                Smart Bulk Nudge
              </h3>
              <button onClick={() => setShowNudgeModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              {!nudgeSent ? (
                <>
                  <p className="text-sm text-gray-600 mb-4">
                    The system has drafted personalized nudges for <strong>{openBuoys.length} initiatives</strong> based on their specific open buoys. Review and send via Teams/Email.
                  </p>
                  
                  <div className="space-y-4 max-h-[40vh] overflow-y-auto mb-6 pr-2">
                    {openBuoys.slice(0, 3).map(buoy => (
                      <div key={buoy.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sm">To: {buoy.owner} ({buoy.initiativeName})</span>
                          <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">via Teams</span>
                        </div>
                        <div className="text-sm text-gray-700 bg-white p-3 rounded-lg border border-gray-100 font-mono text-xs">
                          Hi {buoy.owner.split(' ')[0]}, the system detected a {buoy.type.toLowerCase()} from {buoy.source}. {buoy.reason}. Could you please review this in Governance Tower and {buoy.recommendedAction.toLowerCase()}?
                        </div>
                      </div>
                    ))}
                    {openBuoys.length > 3 && (
                      <div className="text-center text-sm text-gray-500 italic py-2">
                        + {openBuoys.length - 3} more drafted messages...
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <button onClick={() => setShowNudgeModal(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-50 rounded-xl">
                      Cancel
                    </button>
                    <button onClick={handleBulkNudge} className="px-6 py-2 bg-[#034EA2] text-white font-medium rounded-xl hover:bg-[#034EA2]/90 flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Approve & Send {openBuoys.length} Nudges
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Nudges Sent Successfully!</h3>
                  <p className="text-gray-600">All owners have been notified via Teams/Email.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
