import { Sparkles, AlertTriangle, Lightbulb, HelpCircle, ChevronRight } from 'lucide-react';
import { cn } from '../utils';
import type { FoamInsight } from '../types';

interface FoamPanelProps {
  insights?: FoamInsight[];
  collapsed?: boolean;
  onToggle?: () => void;
  className?: string;
}

const defaultInsights: FoamInsight[] = [
  {
    type: 'summary',
    title: 'Confidence Trends',
    description: '4 initiatives dropped this tide. Pattern: integration blockers.'
  },
  {
    type: 'flag',
    title: 'Evidence Gaps',
    description: 'Compliance down 7% - highest in DAAI capabilities.'
  },
  {
    type: 'action',
    title: 'Pending Tasks',
    description: '6 overdue confirm/correct tasks need attention.'
  }
];

export function FoamPanel({
  insights = defaultInsights,
  collapsed = false,
  onToggle,
  className
}: FoamPanelProps) {
  if (collapsed) {
    return (
      <div className={cn('w-12 bg-gray-50 border-l border-gray-200 flex flex-col items-center py-4', className)}>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <Sparkles className="w-5 h-5 text-[#00C0F3]" />
        </button>
      </div>
    );
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'flag':
        return AlertTriangle;
      case 'action':
        return Lightbulb;
      case 'why':
        return HelpCircle;
      default:
        return Sparkles;
    }
  };

  return (
    <div className={cn('w-80 bg-gray-50 border-l border-gray-200 flex flex-col', className)}>
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#00C0F3]" />
          <h3 className="font-semibold text-gray-900">Foam (Copilot)</h3>
        </div>
        {onToggle && (
          <button
            onClick={onToggle}
            className="p-1 hover:bg-gray-200 rounded transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-gray-500" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {insights.map((insight, index) => {
          const Icon = getIcon(insight.type);
          return (
            <div key={index} className="bg-white rounded-xl p-4 border border-gray-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#00C0F3]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#00C0F3]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm text-gray-900 mb-1">{insight.title}</h4>
                  <p className="text-xs text-gray-600">{insight.description}</p>
                  {insight.relatedInitiatives && insight.relatedInitiatives.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {insight.relatedInitiatives.slice(0, 3).map((id) => (
                        <span key={id} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                          {id}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Suggested Actions</h4>
          <div className="space-y-2">
            <button className="w-full text-left text-sm text-[#034EA2] hover:underline">
              → Send bulk nudge for overdue tasks
            </button>
            <button className="w-full text-left text-sm text-[#034EA2] hover:underline">
              → Review evidence compliance gaps
            </button>
            <button className="w-full text-left text-sm text-[#034EA2] hover:underline">
              → Schedule integration check-in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
