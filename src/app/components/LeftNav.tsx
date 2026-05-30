import {
  LayoutDashboard,
  FolderKanban,
  AlertCircle,
  Zap,
  Waves,
  Calendar,
  Lightbulb,
  Database,
  Settings,
  Shield,
  Menu
} from 'lucide-react';
import { cn } from '../utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}

interface LeftNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard (Currents)', icon: LayoutDashboard, path: '/dashboard' },
  { id: 'initiatives', label: 'Initiatives (Workspaces)', icon: FolderKanban, path: '/initiatives' },
  { id: 'buoys', label: 'Buoys (Risks & Alerts)', icon: AlertCircle, path: '/buoys' },
  { id: 'breakers', label: 'Breakers (Decisions)', icon: Zap, path: '/breakers' },
  { id: 'tide-review-weekly', label: 'Tide Review (Weekly)', icon: Calendar, path: '/tide-review-weekly' },
  { id: 'tide-reviews', label: 'Tide Pack (Output)', icon: Waves, path: '/tide-reviews' },
  { id: 'foam-insights', label: 'Foam Insights (Patterns)', icon: Lightbulb, path: '/foam-insights' },
  { id: 'data-sources', label: 'Data Sources (Integrations)', icon: Database, path: '/data-sources' },
  { id: 'admin', label: 'Admin (Taxonomy & Access)', icon: Shield, path: '/admin' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' }
];

export function LeftNav({ currentPath, onNavigate, collapsed = false, onToggleCollapse }: LeftNavProps) {
  return (
    <div
      className={cn(
        'h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300',
        collapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#034EA2] flex items-center justify-center flex-shrink-0">
              <Waves className="w-6 h-6 text-white" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <h2 className="font-bold text-gray-900 truncate">Governance Tower</h2>
                <p className="text-xs text-gray-500">AI Governance</p>
              </div>
            )}
          </div>
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path || currentPath.startsWith(item.path + '/');

            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.path)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
                    isActive
                      ? 'bg-[#034EA2] text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!collapsed && <span className="text-sm font-medium truncate">{item.label}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
