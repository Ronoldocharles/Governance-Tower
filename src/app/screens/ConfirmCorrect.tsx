import { useState, useEffect } from 'react';
import { Check, X, AlertCircle, Sparkles } from 'lucide-react';
import { confirmCorrectTasks as initialTasks } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface ConfirmCorrectProps {
  onNavigate: (path: string) => void;
  role: 'Owner' | 'PMO';
}

export function ConfirmCorrect({ onNavigate, role }: ConfirmCorrectProps) {
  const [tasks, setTasks] = useState(initialTasks);
  const pendingTasks = tasks.filter(t => t.status === 'Pending');

  const handleConfirm = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Confirmed' } : t));
    triggerConfettiIfEmpty(pendingTasks.length - 1);
  };

  const handleReject = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'Rejected' } : t));
    triggerConfettiIfEmpty(pendingTasks.length - 1);
  };

  const handleConfirmAll = () => {
    setTasks(prev => prev.map(t => t.status === 'Pending' ? { ...t, status: 'Confirmed' } : t));
    triggerConfettiIfEmpty(0);
  };

  const triggerConfettiIfEmpty = (remaining: number) => {
    if (remaining === 0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#034EA2', '#00C0F3', '#ED0677', '#10b981']
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white transition-colors">Confirm/Correct Center</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 transition-colors">
            {role === 'Owner' ? 'Review and verify AI-detected changes' : 'Review and approve owner submissions'}
          </p>
        </div>
        {role === 'Owner' && pendingTasks.length > 0 && (
          <button
            onClick={handleConfirmAll}
            className="flex items-center gap-2 px-6 py-3 bg-[#034EA2] text-white rounded-xl hover:bg-[#034EA2]/90 transition-all font-bold shadow-md hover:shadow-lg"
          >
            <Sparkles className="w-5 h-5" />
            Confirm All ({pendingTasks.length})
          </button>
        )}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-amber-900 mb-1">Action Required</h3>
          <p className="text-sm text-amber-800">
            {pendingTasks.length} tasks awaiting your review
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {pendingTasks.map(task => (
            <motion.div 
              key={task.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-200 dark:border-gray-700 p-6 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs font-medium uppercase transition-colors">
                      {task.taskType}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{task.initiativeId}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 transition-colors">{task.initiativeName}</h3>
                  <p className="text-gray-700 dark:text-gray-300 transition-colors">{task.question}</p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/30 rounded-xl p-4 mb-4 border border-blue-200 dark:border-blue-800 transition-colors">
                <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Proposed Value:</div>
                <div className="text-gray-900 dark:text-white font-medium">{task.proposedValue}</div>
              </div>

              <div className="text-xs text-gray-600 dark:text-gray-400 mb-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg transition-colors">
                <span className="font-medium">Citation:</span> {task.citation}
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => handleConfirm(task.id)}
                  className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium"
                >
                  <Check className="w-5 h-5" />
                  Confirm
                </button>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-colors font-medium">
                  Correct
                </button>
                <button 
                  onClick={() => handleReject(task.id)}
                  className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  <X className="w-5 h-5" />
                  Reject
                </button>
              </div>

              {role === 'PMO' && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">PMO Approval Gate</h4>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-[#034EA2] text-white rounded-lg hover:bg-[#034EA2]/90 transition-colors text-sm font-medium">
                      Approve Proposal
                    </button>
                    <button className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors text-sm font-medium">
                      Request Revision
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {pendingTasks.length === 0 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 text-gray-500 dark:text-gray-400 transition-colors"
        >
          <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-10 h-10" />
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">All caught up!</p>
          <p className="text-gray-500">You've cleared all pending confirm/correct tasks. Great job!</p>
        </motion.div>
      )}
    </div>
  );
}
