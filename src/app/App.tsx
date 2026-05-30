import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { AppShell } from './components/AppShell';
import { RoleRouting } from './screens/RoleRouting';
import { DashboardPMO } from './screens/DashboardPMO';
import { DashboardLeadership } from './screens/DashboardLeadership';
import { InitiativesList } from './screens/InitiativesList';
import { WorkspaceDetail } from './screens/WorkspaceDetail';
import { BuoysList } from './screens/BuoysList';
import { BreakersList } from './screens/BreakersList';
import { BreakerDetail } from './screens/BreakerDetail';
import { TideReviews } from './screens/TideReviews';
import { TideReviewWeekly } from './screens/TideReviewWeekly';
import { FoamInsights } from './screens/FoamInsights';
import { DataSources } from './screens/DataSources';
import { Admin } from './screens/Admin';
import { ConfirmCorrect } from './screens/ConfirmCorrect';
import { CreateInitiative } from './screens/CreateInitiative';
import { ManualInput } from './screens/ManualInput';
import { Lineage } from './screens/Lineage';
import type { UserRole, Initiative, Buoy, Breaker } from './types';
import { getLiveInitiatives, getLiveBuoys, getLiveBreakers } from './services/dataService';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [currentPath, setCurrentPath] = useState('/');
  const [initiativesList, setInitiativesList] = useState<Initiative[]>([]);
  const [buoysList, setBuoysList] = useState<Buoy[]>([]);
  const [breakersList, setBreakersList] = useState<Breaker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const liveInits = await getLiveInitiatives();
        if (liveInits && liveInits.length > 0) {
          setInitiativesList(liveInits);
          setBuoysList(getLiveBuoys(liveInits));
          setBreakersList(getLiveBreakers(liveInits));
        } else {
          // Fallback to mock data if Supabase tables are empty
          const mockData = await import('./data');
          setInitiativesList(mockData.initiatives);
          setBuoysList(mockData.buoys);
          setBreakersList(mockData.breakers);
        }
      } catch (e) {
        console.error('Error fetching Supabase data, using mock data:', e);
        const mockData = await import('./data');
        setInitiativesList(mockData.initiatives);
        setBuoysList(mockData.buoys);
        setBreakersList(mockData.breakers);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSelectRole = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'PMO') {
      setCurrentPath('/dashboard');
    } else if (role === 'Owner') {
      setCurrentPath('/confirm-correct');
    } else if (role === 'Leadership') {
      setCurrentPath('/dashboard');
    }
  };

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#034EA2] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-600 font-semibold animate-pulse">Connecting to Governance Tower...</p>
      </div>
    );
  }

  if (!currentRole) {
    return (
      <>
        <RoleRouting onSelectRole={handleSelectRole} />
        <Toaster position="top-right" richColors />
      </>
    );
  }

  const renderScreen = () => {
    if (currentPath === '/dashboard') {
      return currentRole === 'Leadership' ? (
        <DashboardLeadership 
          onNavigate={handleNavigate} 
          initiativesList={initiativesList}
          buoysList={buoysList}
          breakersList={breakersList}
        />
      ) : (
        <DashboardPMO 
          onNavigate={handleNavigate} 
          initiativesList={initiativesList}
          buoysList={buoysList}
        />
      );
    }

    if (currentPath === '/initiatives') {
      return <InitiativesList onNavigate={handleNavigate} filterByOwner={currentRole === 'Owner'} initiativesList={initiativesList} />;
    }

    if (currentPath.startsWith('/initiatives/') && currentPath !== '/initiatives/create') {
      const parts = currentPath.split('/');
      const initiativeId = parts[2]?.split('?')[0];
      const params = new URLSearchParams(currentPath.split('?')[1] || '');
      const tab = params.get('tab') || 'overview';
      return (
        <WorkspaceDetail 
          initiativeId={initiativeId} 
          onNavigate={handleNavigate} 
          defaultTab={tab} 
          initiativesList={initiativesList}
          buoysList={buoysList}
        />
      );
    }

    if (currentPath === '/initiatives/create') {
      return <CreateInitiative onNavigate={handleNavigate} />;
    }

    if (currentPath === '/buoys') {
      return <BuoysList onNavigate={handleNavigate} buoysList={buoysList} />;
    }

    if (currentPath === '/breakers') {
      return <BreakersList onNavigate={handleNavigate} breakersList={breakersList} />;
    }

    if (currentPath.startsWith('/breakers/')) {
      const breakerId = currentPath.split('/')[2];
      return <BreakerDetail breakerId={breakerId} onNavigate={handleNavigate} breakersList={breakersList} initiativesList={initiativesList} />;
    }

    if (currentPath === '/tide-reviews') {
      return <TideReviews onNavigate={handleNavigate} initiativesList={initiativesList} buoysList={buoysList} />;
    }

    if (currentPath === '/tide-review-weekly') {
      return <TideReviewWeekly onNavigate={handleNavigate} initiativesList={initiativesList} buoysList={buoysList} breakersList={breakersList} />;
    }

    if (currentPath === '/foam-insights') {
      return <FoamInsights onNavigate={handleNavigate} initiativesList={initiativesList} />;
    }

    if (currentPath === '/data-sources' || currentPath === '/data-sources/mapping') {
      return <DataSources onNavigate={handleNavigate} />;
    }

    if (currentPath === '/admin') {
      return <Admin onNavigate={handleNavigate} />;
    }

    if (currentPath === '/confirm-correct') {
      return <ConfirmCorrect onNavigate={handleNavigate} role={currentRole as 'Owner' | 'PMO'} />;
    }

    if (currentPath === '/manual-input') {
      return <ManualInput onNavigate={handleNavigate} />;
    }

    if (currentPath === '/lineage') {
      return <Lineage onNavigate={handleNavigate} />;
    }

    if (currentPath === '/settings') {
      return (
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">User preferences and system configuration</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">User Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-gray-900">Current Role</div>
                  <div className="text-sm text-gray-600 mt-1">You are logged in as {currentRole}</div>
                </div>
                <button
                  onClick={() => {
                    setCurrentRole(null);
                    setCurrentPath('/');
                  }}
                  className="px-4 py-2 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Switch Role
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-gray-900">Theme</div>
                  <div className="text-sm text-gray-600 mt-1">Light mode (default)</div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-gray-900">Notifications</div>
                  <div className="text-sm text-gray-600 mt-1">Email and in-app notifications enabled</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return <DashboardPMO onNavigate={handleNavigate} initiativesList={initiativesList} buoysList={buoysList} />;
  };

  return (
    <>
      <AppShell
        currentPath={currentPath}
        onNavigate={handleNavigate}
        role={currentRole}
        onRoleChange={handleSelectRole}
      >
        {renderScreen()}
      </AppShell>
      <Toaster position="top-right" richColors />
    </>
  );
}
