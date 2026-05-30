import { Search, Bell, ChevronDown, User, Sparkles, Moon, Sun, Wand2 } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '../utils';
import type { UserRole } from '../types';

interface TopBarProps {
  role: UserRole;
  onRoleChange?: (role: UserRole) => void;
  showTideSelector?: boolean;
  selectedTide?: string;
  onTideChange?: (tide: string) => void;
  onOpenFoam?: () => void;
  onOpenSimulator?: () => void;
}

export function TopBar({
  role,
  onRoleChange,
  showTideSelector = true,
  selectedTide = 'This week',
  onTideChange,
  onOpenFoam,
  onOpenSimulator
}: TopBarProps) {
  const { theme, setTheme } = useTheme();
  const roleColor = {
    PMO: 'bg-blue-100 text-blue-700',
    Owner: 'bg-purple-100 text-purple-700',
    Leadership: 'bg-emerald-100 text-emerald-700'
  }[role];

  return (
    <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 transition-colors">
      <div className="flex items-center gap-4 flex-1 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search initiatives, buoys, currents…"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#034EA2] focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {showTideSelector && (
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
            <span className="text-sm font-medium text-gray-700">{selectedTide}</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        )}

        {onOpenFoam && (
          <button
            onClick={onOpenFoam}
            className="flex items-center gap-2 px-3 py-2 hover:bg-[#00C0F3]/10 rounded-xl transition-colors group"
            title="Open Insights"
          >
            <Sparkles className="w-5 h-5 text-[#00C0F3]" />
            <span className="text-sm font-medium text-gray-700 group-hover:text-[#00C0F3]">Foam</span>
          </button>
        )}

        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
          title="Toggle Theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-gray-300" />
          ) : (
            <Moon className="w-5 h-5 text-gray-600" />
          )}
        </button>

        {onOpenSimulator && (
          <button 
            onClick={onOpenSimulator}
            className="relative p-2 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-xl transition-colors"
            title="Open Live Simulator"
          >
            <Wand2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </button>
        )}

        <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors">
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#ED0677] rounded-full" />
        </button>

        {onRoleChange ? (
          <div className="flex items-center gap-2">
            <select
              value={role}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className={cn(
                'px-3 py-2 rounded-xl font-medium text-sm cursor-pointer border-none',
                roleColor
              )}
            >
              <option value="PMO">PMO</option>
              <option value="Owner">Owner</option>
              <option value="Leadership">Leadership</option>
            </select>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className={cn('px-3 py-1.5 rounded-xl text-sm font-medium', roleColor)}>
              {role}
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
