import { Waves, Users, Briefcase, TrendingUp } from 'lucide-react';
import type { UserRole } from '../types';

interface RoleRoutingProps {
  onSelectRole: (role: UserRole) => void;
}

export function RoleRouting({ onSelectRole }: RoleRoutingProps) {
  const roles = [
    {
      role: 'PMO' as UserRole,
      icon: Briefcase,
      title: 'Enter as PMO',
      description: 'Full portfolio oversight, governance controls, and approval gates',
      color: 'bg-blue-500'
    },
    {
      role: 'Owner' as UserRole,
      icon: Users,
      title: 'Enter as Owner',
      description: 'Initiative management, updates, and confirm/correct workflows',
      color: 'bg-purple-500'
    },
    {
      role: 'Leadership' as UserRole,
      icon: TrendingUp,
      title: 'Enter as Leadership',
      description: 'Executive view with breakers, trends, and tide pack reviews',
      color: 'bg-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#034EA2]/5 via-white to-[#00C0F3]/5 flex items-center justify-center p-8">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#034EA2] mb-6">
            <Waves className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Governance Tower</h1>
          <p className="text-xl text-gray-600 mb-2">AI Governance Platform</p>
          <p className="text-sm text-gray-500 italic">Finding your Tide…</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.role}
                onClick={() => onSelectRole(item.role)}
                className="group bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-[#034EA2] hover:shadow-xl transition-all duration-300 text-left"
              >
                <div className={`w-16 h-16 rounded-xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          <p>Indegene Pharma OS 2.0 • Wave-based AI Governance</p>
        </div>
      </div>
    </div>
  );
}
