import { Database, CheckCircle2, AlertCircle, Settings, Play } from 'lucide-react';

interface DataSourcesProps {
  onNavigate: (path: string) => void;
}

const dataSources = [
  {
    id: 'aha',
    name: 'Aha',
    description: 'Initiative registry and roadmap management',
    status: 'Connected',
    lastSync: '2 minutes ago',
    initiativesLinked: 12
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Delivery tracking and sprint management',
    status: 'Connected',
    lastSync: '5 minutes ago',
    initiativesLinked: 14
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Meeting transcripts and decision signals',
    status: 'Connected',
    lastSync: '1 minute ago',
    initiativesLinked: 16
  },
  {
    id: 'sharepoint',
    name: 'SharePoint/OneDrive',
    description: 'Evidence stores and documentation',
    status: 'Connected',
    lastSync: '10 minutes ago',
    initiativesLinked: 11
  },
  {
    id: 'confluence',
    name: 'Confluence',
    description: 'Technical documentation and architecture',
    status: 'Degraded',
    lastSync: '2 hours ago',
    initiativesLinked: 8
  },
  {
    id: 'signal-nexus',
    name: 'Signal Nexus',
    description: 'Optional: External signals aggregator',
    status: 'Not connected',
    lastSync: 'Never',
    initiativesLinked: 0
  }
];

export function DataSources({ onNavigate }: DataSourcesProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Data Sources (Integrations)</h1>
          <p className="text-gray-600 mt-1">Connected systems and signal sources</p>
        </div>
        <button
          onClick={() => onNavigate('/data-sources/mapping')}
          className="px-4 py-2 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-colors font-medium"
        >
          Initiative Mapping Console
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {dataSources.map(source => {
          const statusConfig = {
            Connected: { color: 'border-emerald-200 bg-emerald-50', icon: CheckCircle2, iconColor: 'text-emerald-600' },
            Degraded: { color: 'border-amber-200 bg-amber-50', icon: AlertCircle, iconColor: 'text-amber-600' },
            'Not connected': { color: 'border-gray-200 bg-gray-50', icon: AlertCircle, iconColor: 'text-gray-400' }
          }[source.status];

          const Icon = statusConfig.icon;

          return (
            <div key={source.id} className={`bg-white rounded-2xl border-2 p-6 ${statusConfig.color}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#034EA2]/10 flex items-center justify-center">
                    <Database className="w-6 h-6 text-[#034EA2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{source.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Icon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                      <span className={`text-xs font-medium ${statusConfig.iconColor}`}>{source.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4">{source.description}</p>

              <div className="space-y-2 text-xs text-gray-500 mb-4">
                <div className="flex justify-between">
                  <span>Last sync:</span>
                  <span className="font-medium text-gray-700">{source.lastSync}</span>
                </div>
                <div className="flex justify-between">
                  <span>Initiatives linked:</span>
                  <span className="font-medium text-gray-700">{source.initiativesLinked}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  <Settings className="w-4 h-4" />
                  Configure
                </button>
                {source.status === 'Connected' && (
                  <button className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Play className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h3 className="font-bold text-gray-900 mb-2">Integration Health</h3>
        <p className="text-sm text-gray-700 mb-4">
          5 of 6 sources connected. Confluence showing degraded performance - last successful sync 2 hours ago.
        </p>
        <button className="text-sm text-[#034EA2] hover:underline font-medium">
          View integration logs →
        </button>
      </div>
    </div>
  );
}
