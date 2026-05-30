import { ReactNode, useState } from 'react';
import { LeftNav } from './LeftNav';
import { TopBar } from './TopBar';
import { FoamDrawer } from './drawers/FoamDrawer';
import { SimulatorDrawer } from './drawers/SimulatorDrawer';
import type { UserRole } from '../types';

interface AppShellProps {
  children: ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  role: UserRole;
  onRoleChange?: (role: UserRole) => void;
  showTideSelector?: boolean;
}

export function AppShell({
  children,
  currentPath,
  onNavigate,
  role,
  onRoleChange,
  showTideSelector = true
}: AppShellProps) {
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [foamDrawerOpen, setFoamDrawerOpen] = useState(false);
  const [simulatorDrawerOpen, setSimulatorDrawerOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors">
      <TopBar
        role={role}
        onRoleChange={onRoleChange}
        showTideSelector={showTideSelector}
        onOpenFoam={() => setFoamDrawerOpen(true)}
        onOpenSimulator={() => setSimulatorDrawerOpen(true)}
      />
      <div className="flex-1 flex overflow-hidden">
        <LeftNav
          currentPath={currentPath}
          onNavigate={onNavigate}
          collapsed={navCollapsed}
          onToggleCollapse={() => setNavCollapsed(!navCollapsed)}
        />
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 transition-colors">
          <div className="p-8">{children}</div>
        </main>
      </div>

      <FoamDrawer
        isOpen={foamDrawerOpen}
        onClose={() => setFoamDrawerOpen(false)}
      />
      
      <SimulatorDrawer
        isOpen={simulatorDrawerOpen}
        onClose={() => setSimulatorDrawerOpen(false)}
      />
    </div>
  );
}
