import { useState } from 'react';
import { FileText, Download, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusPill } from '../components/StatusPill';
import { ConfidenceMeter } from '../components/ConfidenceMeter';
import { BuoyCard } from '../components/BuoyCard';
import { initiatives, buoys } from '../data';

interface TideReviewsProps {
  onNavigate: (path: string) => void;
}

export function TideReviews({ onNavigate }: TideReviewsProps) {
  const [viewMode, setViewMode] = useState<'dashboard' | 'pack'>('dashboard');
  const [currentPackIndex, setCurrentPackIndex] = useState(0);

  const topIssues = initiatives
    .filter(i => i.buoyCount > 0 || i.confidenceTrend === 'down')
    .slice(0, 6);

  if (viewMode === 'pack') {
    const initiative = initiatives[currentPackIndex];
    const initiativeBuoys = buoys.filter(b => b.initiativeId === initiative.id);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setViewMode('dashboard')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Tide Reviews
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Initiative {currentPackIndex + 1} of {initiatives.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPackIndex(Math.max(0, currentPackIndex - 1))}
                disabled={currentPackIndex === 0}
                className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPackIndex(Math.min(initiatives.length - 1, currentPackIndex + 1))}
                disabled={currentPackIndex === initiatives.length - 1}
                className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{initiative.name}</h1>
                <p className="text-gray-600">{initiative.id} • {initiative.capability}</p>
              </div>
              <StatusPill status={initiative.status} />
            </div>
            <ConfidenceMeter value={initiative.confidence} trend={initiative.confidenceTrend} showSparkline />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Objective</h3>
              <p className="text-gray-700">{initiative.objective}</p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Wave Highlights This Tide</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600 mb-1">Confidence Change</div>
                  <div className="text-xl font-bold text-gray-900">
                    {initiative.confidenceTrend === 'up' ? '+' : initiative.confidenceTrend === 'down' ? '-' : ''}
                    {Math.abs(Math.floor(Math.random() * 10))}
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-sm text-gray-600 mb-1">Active Buoys</div>
                  <div className="text-xl font-bold text-gray-900">{initiativeBuoys.length}</div>
                </div>
              </div>
            </div>

            {initiativeBuoys.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Buoys</h3>
                <div className="space-y-3">
                  {initiativeBuoys.map(buoy => (
                    <BuoyCard key={buoy.id} buoy={buoy} />
                  ))}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Comments</h3>
              <textarea
                placeholder="Add review comments..."
                className="w-full h-24 p-3 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tide Reviews (Tide Pack)</h1>
          <p className="text-gray-600 mt-1">Weekly portfolio review - Current tide</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setViewMode('pack')}
            className="flex items-center gap-2 px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
          >
            <FileText className="w-5 h-5" />
            Open Tide Pack
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Download className="w-5 h-5" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="text-sm text-gray-600 mb-2">Total Initiatives</div>
          <div className="text-3xl font-bold text-gray-900">{initiatives.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-emerald-200 bg-emerald-50">
          <div className="text-sm text-gray-600 mb-2">On Track</div>
          <div className="text-3xl font-bold text-emerald-600">
            {initiatives.filter(i => i.status === 'On track').length}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-amber-200 bg-amber-50">
          <div className="text-sm text-gray-600 mb-2">Needs Attention</div>
          <div className="text-3xl font-bold text-amber-600">
            {initiatives.filter(i => i.status === 'At risk' || i.status === 'Delayed').length}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-red-200 bg-red-50">
          <div className="text-sm text-gray-600 mb-2">Open Buoys</div>
          <div className="text-3xl font-bold text-red-600">
            {buoys.filter(b => b.status === 'Open').length}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Biggest Shifts This Tide</h2>
        <div className="space-y-3">
          {topIssues.map(initiative => (
            <div
              key={initiative.id}
              onClick={() => onNavigate(`/initiatives/${initiative.id}`)}
              className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#034EA2] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{initiative.name}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span>{initiative.capability}</span>
                    <span>•</span>
                    <span>{initiative.owner}</span>
                    {initiative.buoyCount > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-red-600 font-medium">{initiative.buoyCount} buoys</span>
                      </>
                    )}
                  </div>
                </div>
                <ConfidenceMeter value={initiative.confidence} trend={initiative.confidenceTrend} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#034EA2]/10 to-[#00C0F3]/10 rounded-2xl p-6 border border-[#034EA2]/20">
        <h3 className="font-bold text-gray-900 mb-3">Foam Themes (This Tide)</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Patterns</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Integration blockers across DAAI</li>
              <li>• Evidence compliance trending down</li>
              <li>• Resource constraints emerging</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Recommendations</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Baseline resets for 2 initiatives</li>
              <li>• Bulk nudge for overdue tasks</li>
              <li>• Schedule integration review</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
