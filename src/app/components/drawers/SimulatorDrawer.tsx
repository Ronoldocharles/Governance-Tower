import { X, Server, Workflow, MessageSquareWarning, Zap } from 'lucide-react';
import { toast } from 'sonner';

interface SimulatorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SimulatorDrawer({ isOpen, onClose }: SimulatorDrawerProps) {
  if (!isOpen) return null;

  const simulateJiraSlip = () => {
    toast.error('Simulated: Jira Milestone "Phase 2 Dev" slipped by 14 days. Buoy created.');
  };

  const simulateTeamsBlocker = () => {
    toast.error('Simulated: "Blocked by API team" detected in Teams chat. Buoy created.');
  };

  const simulateAhaUpdate = () => {
    toast.info('Simulated: Product roadmap changed in Aha!. Confirm/Correct task generated for Owner.');
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />
      
      <div className="fixed inset-y-0 right-0 w-96 bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-gray-800 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Zap className="w-5 h-5 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold">Live Simulator</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
          <p className="text-sm text-gray-400 mb-6">
            Use these controls during presentations to demonstrate the zero-friction workflows of Governance Tower without needing live third-party integrations.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Third-Party Data Sources</h3>
              <div className="space-y-3">
                <button 
                  onClick={simulateJiraSlip}
                  className="w-full flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl transition-colors text-left group"
                >
                  <Server className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="font-semibold text-gray-200 group-hover:text-white">Simulate Jira Slip</div>
                    <div className="text-xs text-gray-400">Triggers a milestone delay buoy</div>
                  </div>
                </button>

                <button 
                  onClick={simulateTeamsBlocker}
                  className="w-full flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl transition-colors text-left group"
                >
                  <MessageSquareWarning className="w-5 h-5 text-indigo-400" />
                  <div>
                    <div className="font-semibold text-gray-200 group-hover:text-white">Simulate Teams Blocker</div>
                    <div className="text-xs text-gray-400">Detects negative sentiment/blocker</div>
                  </div>
                </button>

                <button 
                  onClick={simulateAhaUpdate}
                  className="w-full flex items-center gap-3 p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl transition-colors text-left group"
                >
                  <Workflow className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="font-semibold text-gray-200 group-hover:text-white">Simulate Aha! Sync</div>
                    <div className="text-xs text-gray-400">Triggers an Owner Confirm/Correct task</div>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">System Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    toast.success('All Buoys cleared globally');
                  }}
                  className="w-full p-3 bg-red-900/20 hover:bg-red-900/40 text-red-400 border border-red-900/50 rounded-xl transition-colors text-sm font-medium"
                >
                  Reset All State
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
