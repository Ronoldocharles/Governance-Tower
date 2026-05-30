import { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, FileText, AlertCircle, Clock, Link, Zap, Sparkles } from 'lucide-react';
import { BreakerCard } from '../components/BreakerCard';
import { ResolveInitiativeDrawer } from '../components/drawers/ResolveInitiativeDrawer';
import { ResolveBuoyDrawer } from '../components/drawers/ResolveBuoyDrawer';
import { AddEvidenceDrawer } from '../components/drawers/AddEvidenceDrawer';
import { BreakerDecisionDrawer } from '../components/drawers/BreakerDecisionDrawer';
import { initiatives, buoys, breakers, confirmCorrectTasks } from '../data';
import { toast } from 'sonner';
import type { Initiative, Buoy, Breaker } from '../types';

interface TideReviewWeeklyProps {
  onNavigate: (path: string) => void;
}

interface InitiativeReadiness {
  id: string;
  name: string;
  capability: string;
  box: string;
  readiness: 'Ready' | 'Partial' | 'Not Ready';
  blockingReason?: string;
}

export function TideReviewWeekly({ onNavigate }: TideReviewWeeklyProps) {
  const [selectedInitiative, setSelectedInitiative] = useState<Initiative | null>(null);
  const [selectedBuoy, setSelectedBuoy] = useState<Buoy | null>(null);
  const [selectedBreaker, setSelectedBreaker] = useState<Breaker | null>(null);
  const [blockingReason, setBlockingReason] = useState<string>('');
  const [drawerOpen, setDrawerOpen] = useState<'resolve-initiative' | 'resolve-buoy' | 'add-evidence' | 'breaker' | null>(null);
  const [initiativeReadinessState, setInitiativeReadinessState] = useState<Record<string, InitiativeReadiness>>({});

  const atRiskCount = initiatives.filter(i => i.status === 'At risk' || i.status === 'Delayed').length;
  const openBuoys = buoys.filter(b => b.status === 'Open').length;
  const pendingBreakers = breakers.filter(b => b.status === 'Recommended').length;
  const pendingConfirmCorrect = confirmCorrectTasks.filter(t => t.status === 'Pending').length;
  const evidenceGaps = buoys.filter(b => b.type === 'Evidence gap').length;

  // Create readiness assessment for initiatives
  const getInitiativeReadiness = (initiative: Initiative, index: number): InitiativeReadiness => {
    // Check if we have updated state for this initiative
    if (initiativeReadinessState[initiative.id]) {
      return initiativeReadinessState[initiative.id];
    }

    // Default readiness logic
    if (index === 0) {
      return {
        id: initiative.id,
        name: initiative.name,
        capability: initiative.capability,
        box: initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1],
        readiness: 'Not Ready',
        blockingReason: 'Transcript unavailable'
      };
    } else if (index === 1) {
      return {
        id: initiative.id,
        name: initiative.name,
        capability: initiative.capability,
        box: initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1],
        readiness: 'Partial',
        blockingReason: 'Evidence gap'
      };
    } else if (initiative.hasPendingApproval) {
      return {
        id: initiative.id,
        name: initiative.name,
        capability: initiative.capability,
        box: initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1],
        readiness: 'Partial',
        blockingReason: 'Confirm pending'
      };
    } else if (initiative.buoyCount > 0) {
      return {
        id: initiative.id,
        name: initiative.name,
        capability: initiative.capability,
        box: initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1],
        readiness: 'Partial',
        blockingReason: 'Unresolved buoys'
      };
    } else {
      return {
        id: initiative.id,
        name: initiative.name,
        capability: initiative.capability,
        box: initiative.box.split(' ')[0] + ' ' + initiative.box.split(' ')[1],
        readiness: 'Ready',
        blockingReason: undefined
      };
    }
  };

  const initiativeReadiness: InitiativeReadiness[] = initiatives.map((initiative, index) =>
    getInitiativeReadiness(initiative, index)
  );

  const readyCount = initiativeReadiness.filter(i => i.readiness === 'Ready').length;
  const partialCount = initiativeReadiness.filter(i => i.readiness === 'Partial').length;
  const notReadyCount = initiativeReadiness.filter(i => i.readiness === 'Not Ready').length;

  const handleResolveClick = (initiativeId: string, reason?: string) => {
    const initiative = initiatives.find(i => i.id === initiativeId);
    if (initiative) {
      setSelectedInitiative(initiative);
      setBlockingReason(reason || '');
      setDrawerOpen('resolve-initiative');
    }
  };

  const handleResolveComplete = () => {
    if (selectedInitiative) {
      // Update the readiness state for this initiative
      setInitiativeReadinessState(prev => ({
        ...prev,
        [selectedInitiative.id]: {
          ...initiativeReadiness.find(i => i.id === selectedInitiative.id)!,
          readiness: 'Ready',
          blockingReason: undefined
        }
      }));
      toast.success('Update confirmed - Initiative readiness updated');
    }
  };

  const handleBuoyResolve = () => {
    toast.success('Buoy resolved');
  };

  const handleEvidenceSave = () => {
    if (selectedInitiative) {
      setInitiativeReadinessState(prev => ({
        ...prev,
        [selectedInitiative.id]: {
          ...initiativeReadiness.find(i => i.id === selectedInitiative.id)!,
          readiness: 'Ready',
          blockingReason: undefined
        }
      }));
      toast.success('Evidence added - Readiness updated');
    }
  };

  const getReadinessIcon = (readiness: string) => {
    switch (readiness) {
      case 'Ready':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'Partial':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'Not Ready':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getReadinessColor = (readiness: string) => {
    switch (readiness) {
      case 'Ready':
        return 'bg-emerald-100 text-emerald-700 border-emerald-300';
      case 'Partial':
        return 'bg-amber-100 text-amber-700 border-amber-300';
      case 'Not Ready':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tide Review (Weekly)</h1>
          <p className="text-gray-600 mt-1">Governance review cycle - Week of May 12, 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-4 py-2 bg-[#034EA2]/10 border border-[#034EA2] rounded-xl">
            <span className="text-sm font-medium text-[#034EA2]">Current Tide: Weekly</span>
          </div>
        </div>
      </div>

      {/* AI Narrative Summary */}
      <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 border border-blue-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Sparkles className="w-32 h-32 text-indigo-600" />
        </div>
        <div className="flex items-start gap-4 relative z-10">
          <div className="mt-1 p-2 bg-white rounded-xl shadow-sm border border-indigo-100 flex-shrink-0">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-indigo-900 mb-2">AI Executive Summary</h2>
            <div className="space-y-3 text-indigo-950/80 leading-relaxed text-sm">
              <p>
                <strong>Portfolio Health:</strong> Readiness has dropped slightly to 60% this week. This decline is primarily driven by <strong>{openBuoys} unresolved buoys</strong> and <strong>{pendingBreakers} pending breakers</strong> across the DAAI and EMS capabilities.
              </p>
              <p>
                <strong>Critical Action Needed:</strong> The most significant bottleneck is <em>Breaker B-004</em> (Data integration vendor selection) which is holding up 3 downstream initiatives. I recommend escalating this to the Executive Dashboard for immediate resolution.
              </p>
              <p>
                <strong>Good News:</strong> The "Confirm/Correct" workflow has successfully auto-resolved 12 minor timeline slips this week without manual PMO intervention.
              </p>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="text-sm font-medium text-indigo-700 hover:text-indigo-900 flex items-center gap-1 bg-white/60 px-3 py-1.5 rounded-lg border border-indigo-200 hover:bg-white transition-colors">
                <FileText className="w-4 h-4" /> Copy for Status Report
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tide Summary KPIs */}
      <div className="grid grid-cols-7 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <div className="text-xs text-gray-600 mb-1">Total Initiatives</div>
          <div className="text-2xl font-bold text-gray-900">{initiatives.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-amber-200 bg-amber-50">
          <div className="text-xs text-gray-600 mb-1">At Risk</div>
          <div className="text-2xl font-bold text-amber-600">{atRiskCount}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-red-200 bg-red-50">
          <div className="text-xs text-gray-600 mb-1">Buoys</div>
          <div className="text-2xl font-bold text-red-600">{openBuoys}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-purple-200 bg-purple-50">
          <div className="text-xs text-gray-600 mb-1">Breakers</div>
          <div className="text-2xl font-bold text-purple-600">{pendingBreakers}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-blue-200 bg-blue-50">
          <div className="text-xs text-gray-600 mb-1">Confirm/Correct</div>
          <div className="text-2xl font-bold text-blue-600">{pendingConfirmCorrect}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-orange-200 bg-orange-50">
          <div className="text-xs text-gray-600 mb-1">Evidence Gaps</div>
          <div className="text-2xl font-bold text-orange-600">{evidenceGaps}</div>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-emerald-200 bg-emerald-50">
          <div className="text-xs text-gray-600 mb-1">Ready</div>
          <div className="text-2xl font-bold text-emerald-600">{readyCount}/{initiatives.length}</div>
        </div>
      </div>

      {/* Review Readiness Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border-2 border-emerald-200">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <span className="text-lg font-bold text-emerald-900">Ready</span>
          </div>
          <div className="text-3xl font-bold text-emerald-600 mb-1">{readyCount}</div>
          <div className="text-sm text-gray-600">initiatives ready for review</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border-2 border-amber-200">
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            <span className="text-lg font-bold text-amber-900">Partial</span>
          </div>
          <div className="text-3xl font-bold text-amber-600 mb-1">{partialCount}</div>
          <div className="text-sm text-gray-600">initiatives with minor gaps</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border-2 border-red-200">
          <div className="flex items-center gap-3 mb-2">
            <XCircle className="w-6 h-6 text-red-600" />
            <span className="text-lg font-bold text-red-900">Not Ready</span>
          </div>
          <div className="text-3xl font-bold text-red-600 mb-1">{notReadyCount}</div>
          <div className="text-sm text-gray-600">initiatives blocked</div>
        </div>
      </div>

      {/* Actions Required Before Tide */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Actions Required Before Tide</h2>
        <div className="grid grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('/confirm-correct')}
            className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200 hover:border-blue-400 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-6 h-6 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">{pendingConfirmCorrect}</span>
            </div>
            <div className="text-sm font-semibold text-gray-900">Confirm/Correct Tasks</div>
            <div className="text-xs text-gray-600 mt-1">Review pending</div>
          </button>

          <button
            onClick={() => onNavigate('/buoys')}
            className="p-4 bg-red-50 rounded-xl border-2 border-red-200 hover:border-red-400 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <span className="text-2xl font-bold text-red-600">{openBuoys}</span>
            </div>
            <div className="text-sm font-semibold text-gray-900">Buoys Unresolved</div>
            <div className="text-xs text-gray-600 mt-1">Need attention</div>
          </button>

          <button
            onClick={() => onNavigate('/buoys')}
            className="p-4 bg-orange-50 rounded-xl border-2 border-orange-200 hover:border-orange-400 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <Link className="w-6 h-6 text-orange-600" />
              <span className="text-2xl font-bold text-orange-600">{evidenceGaps}</span>
            </div>
            <div className="text-sm font-semibold text-gray-900">Evidence Missing</div>
            <div className="text-xs text-gray-600 mt-1">Documentation gaps</div>
          </button>

          <button
            onClick={() => onNavigate('/breakers')}
            className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200 hover:border-purple-400 transition-colors text-left"
          >
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-6 h-6 text-purple-600" />
              <span className="text-2xl font-bold text-purple-600">{pendingBreakers}</span>
            </div>
            <div className="text-sm font-semibold text-gray-900">Breakers Pending</div>
            <div className="text-xs text-gray-600 mt-1">Decisions needed</div>
          </button>
        </div>
      </div>

      {/* Review Readiness Board */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Review Readiness Board</h2>
          <p className="text-sm text-gray-600 mt-1">Initiative-level readiness assessment</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Initiative Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Capability
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Box
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Readiness Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Blocking Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {initiativeReadiness.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onNavigate(`/initiatives/${item.id}`)}
                      className="text-left hover:text-[#034EA2] transition-colors"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 hover:underline">{item.name}</span>
                        <span className="text-xs text-gray-500">{item.id}</span>
                      </div>
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                      {item.capability}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{item.box}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getReadinessIcon(item.readiness)}
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getReadinessColor(item.readiness)}`}>
                        {item.readiness}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {item.blockingReason ? (
                      <span className="text-sm text-gray-700">{item.blockingReason}</span>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {item.blockingReason ? (
                      <button
                        onClick={() => handleResolveClick(item.id, item.blockingReason)}
                        className="px-4 py-1.5 bg-[#034EA2] text-white rounded-lg hover:bg-[#034EA2]/90 transition-colors text-sm font-medium"
                      >
                        Resolve
                      </button>
                    ) : (
                      <button
                        onClick={() => onNavigate(`/initiatives/${item.id}`)}
                        className="px-4 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                      >
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Breakers Queue */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#ED0677]/10 flex items-center justify-center">
            <Zap className="w-6 h-6 text-[#ED0677]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Breakers Queue</h2>
            <p className="text-sm text-gray-600">Critical decisions requiring review</p>
          </div>
        </div>
        <div className="space-y-3">
          {breakers.filter(b => b.status !== 'Resolved').slice(0, 3).map((breaker) => (
            <BreakerCard
              key={breaker.id}
              breaker={breaker}
              onClick={() => onNavigate(`/breakers/${breaker.id}`)}
            />
          ))}
        </div>
      </div>

      {/* Tide Pack Actions */}
      <div className="bg-gradient-to-r from-[#034EA2]/10 to-[#00C0F3]/10 rounded-2xl p-8 border-2 border-[#034EA2]/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to Generate Tide Pack?</h2>
            <p className="text-gray-700">
              {readyCount} of {initiatives.length} initiatives ready • {notReadyCount + partialCount} require attention
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('/tide-reviews')}
              className="px-6 py-3 bg-white border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Open Existing Tide Pack
            </button>
            <button
              onClick={() => {
                toast.success('Generating Tide Pack...', { duration: 2000 });
                setTimeout(() => onNavigate('/tide-reviews'), 2000);
              }}
              className="px-6 py-3 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium shadow-lg"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Generate Tide Pack
              </div>
            </button>
          </div>
        </div>

        {(notReadyCount > 0 || partialCount > 0) && (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-900 mb-1">Review Incomplete</h4>
                <p className="text-sm text-amber-800">
                  {notReadyCount} initiative{notReadyCount !== 1 ? 's' : ''} not ready and {partialCount} partially ready.
                  You can generate the Tide Pack now, but some initiatives may have incomplete data.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Drawers */}
      <ResolveInitiativeDrawer
        isOpen={drawerOpen === 'resolve-initiative'}
        onClose={() => setDrawerOpen(null)}
        initiative={selectedInitiative}
        buoys={selectedInitiative ? buoys.filter(b => b.initiativeId === selectedInitiative.id) : []}
        blockingReason={blockingReason}
        onResolve={handleResolveComplete}
      />

      <ResolveBuoyDrawer
        isOpen={drawerOpen === 'resolve-buoy'}
        onClose={() => setDrawerOpen(null)}
        buoy={selectedBuoy}
        onResolve={handleBuoyResolve}
      />

      <AddEvidenceDrawer
        isOpen={drawerOpen === 'add-evidence'}
        onClose={() => setDrawerOpen(null)}
        initiativeName={selectedInitiative?.name || ''}
        onSave={handleEvidenceSave}
      />

      <BreakerDecisionDrawer
        isOpen={drawerOpen === 'breaker'}
        onClose={() => setDrawerOpen(null)}
        breaker={selectedBreaker}
        onOpenFullBreaker={() => {
          if (selectedBreaker) {
            onNavigate(`/breakers/${selectedBreaker.id}`);
          }
        }}
      />
    </div>
  );
}
