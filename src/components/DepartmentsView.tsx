import React from 'react';
import { ActiveScreen } from '../types';
import { Building2, ArrowLeft, Users, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

interface DepartmentsViewProps {
  onNavigate: (screen: ActiveScreen) => void;
}

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({ onNavigate }) => {
  const departments = [
    {
      name: 'Dept of Public Works - Road Maintenance',
      lead: 'Director Thomas Hayes',
      activeCrew: '14 crews on duty',
      openOrders: 42,
      resolvedMonth: 184,
      avgResponse: '1.8 days',
      status: 'Active Operations'
    },
    {
      name: 'Bureau of Electrical & Street Lighting',
      lead: 'Lead Engineer Sarah Chen',
      activeCrew: '8 technicians',
      openOrders: 28,
      resolvedMonth: 95,
      avgResponse: '1.2 days',
      status: 'Normal Response'
    },
    {
      name: 'Metropolis Water & Sewer Authority',
      lead: 'Supervisor Raymond Scott',
      activeCrew: '6 emergency units',
      openOrders: 18,
      resolvedMonth: 64,
      avgResponse: '3.1 hours (Emergency)',
      status: 'High Alert'
    },
    {
      name: 'Sanitation & Solid Waste Management',
      lead: 'Operations Officer Elena Ramos',
      activeCrew: '22 route vehicles',
      openOrders: 36,
      resolvedMonth: 310,
      avgResponse: '14 hours',
      status: 'Active Operations'
    }
  ];

  return (
    <div id="departments-view" className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      <div>
        <button
          onClick={() => onNavigate('municipal-ops')}
          className="text-xs font-semibold text-[#00288e] flex items-center gap-1 mb-1 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Municipal Ops
        </button>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight">
          Municipal Departments Directory
        </h1>
        <p className="text-xs sm:text-sm text-[#757684]">
          Operational divisions responsible for triaging and resolving citizen reports in Metropolis
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {departments.map((dept, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#dde1ff] text-[#00288e]">
                  {dept.status}
                </span>
                <span className="text-xs font-mono text-[#757684]">{dept.activeCrew}</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-[#1a1b22]">{dept.name}</h2>
              <p className="text-xs text-[#757684] mt-1">{dept.lead}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#eeedf7] text-center">
              <div className="p-2 bg-[#f4f2fc] rounded-lg">
                <span className="text-[11px] text-[#757684] block">Open</span>
                <span className="text-base font-bold text-[#1a1b22]">{dept.openOrders}</span>
              </div>
              <div className="p-2 bg-[#f4f2fc] rounded-lg">
                <span className="text-[11px] text-[#757684] block">Resolved (Mo)</span>
                <span className="text-base font-bold text-[#006a61]">{dept.resolvedMonth}</span>
              </div>
              <div className="p-2 bg-[#f4f2fc] rounded-lg">
                <span className="text-[11px] text-[#757684] block">Avg Response</span>
                <span className="text-base font-bold text-[#00288e]">{dept.avgResponse}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
