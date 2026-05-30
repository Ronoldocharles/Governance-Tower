import { Sparkles, TrendingDown, Lightbulb, ArrowRight } from 'lucide-react';
import { Drawer } from '../Drawer';

interface FoamDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FoamDrawer({ isOpen, onClose }: FoamDrawerProps) {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Foam (Insights)"
      width="md"
    >
      <div className="space-y-6">
        {/* Summary */}
        <div className="p-4 bg-gradient-to-br from-[#00C0F3]/10 to-[#034EA2]/10 rounded-xl border border-[#00C0F3]/30">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-[#00C0F3]" />
            <h3 className="font-bold text-gray-900">What Changed This Tide</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• 4 initiatives showed confidence drops</li>
            <li>• 2 new breakers requiring approval</li>
            <li>• Evidence compliance decreased 7%</li>
            <li>• 6 overdue confirm/correct tasks</li>
          </ul>
        </div>

        {/* Foam Themes */}
        <div>
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-600" />
            Foam Themes
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <h4 className="font-semibold text-amber-900 mb-1 text-sm">Integration Challenges</h4>
              <p className="text-xs text-amber-800">
                4 initiatives affected by API and data integration blockers, primarily in DAAI capability.
              </p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
              <h4 className="font-semibold text-orange-900 mb-1 text-sm">Evidence Compliance Drift</h4>
              <p className="text-xs text-orange-800">
                Portfolio evidence coverage dropped from 78% to 71%. Highest gaps in analytics initiatives.
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-900 mb-1 text-sm">Resource Constraints</h4>
              <p className="text-xs text-red-800">
                2 critical initiatives flagged resource shortages due to production incident reallocation.
              </p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div>
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-blue-600" />
            Key Insights
          </h3>
          <div className="space-y-2 text-sm">
            <div className="p-3 bg-blue-50 rounded-lg">
              <p className="text-blue-900">
                <span className="font-semibold">Confidence Pattern:</span> Initiatives with Jira integration delays show 12-point average confidence drop
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <p className="text-purple-900">
                <span className="font-semibold">Repeat Buoys:</span> Evidence gaps recurring in 5 initiatives - suggests process gap
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <p className="text-emerald-900">
                <span className="font-semibold">Positive Trend:</span> Weekly tide adoption at 94% - owners engaging with confirm/correct
              </p>
            </div>
          </div>
        </div>

        {/* Suggested Actions */}
        <div>
          <h3 className="font-bold text-gray-900 mb-3">Suggested Actions</h3>
          <div className="space-y-2">
            <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#034EA2] hover:bg-gray-50 transition-colors group">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Send bulk nudge for overdue tasks</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#034EA2]" />
              </div>
            </button>
            <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#034EA2] hover:bg-gray-50 transition-colors group">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Review evidence compliance gaps</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#034EA2]" />
              </div>
            </button>
            <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#034EA2] hover:bg-gray-50 transition-colors group">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Schedule integration check-in meeting</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#034EA2]" />
              </div>
            </button>
            <button className="w-full text-left p-3 bg-white border border-gray-200 rounded-lg hover:border-[#034EA2] hover:bg-gray-50 transition-colors group">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900">Review DAAI capability resourcing</span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#034EA2]" />
              </div>
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Insights updated daily • Powered by AI analysis
          </p>
        </div>
      </div>
    </Drawer>
  );
}
