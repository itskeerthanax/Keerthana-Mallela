import React from 'react';
import { ActiveScreen } from '../types';
import { 
  Building2, 
  PlusCircle, 
  ShieldAlert, 
  User, 
  LayoutDashboard, 
  Compass, 
  Layers
} from 'lucide-react';

interface TopNavBarProps {
  currentScreen: ActiveScreen;
  onNavigate: (screen: ActiveScreen) => void;
  userRole: 'citizen' | 'staff';
  onToggleRole: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentScreen,
  onNavigate,
  userRole,
  onToggleRole
}) => {
  return (
    <nav 
      id="top-navigation-bar"
      className="flex justify-between items-center w-full px-4 sm:px-6 lg:px-8 h-16 sticky top-0 z-50 bg-[#fbf8ff]/95 backdrop-blur-md border-b border-[#c4c5d5]/80 shadow-xs transition-all duration-300"
    >
      {/* Brand & Main navigation */}
      <div className="flex items-center gap-6 md:gap-8">
        <button 
          id="nav-logo-btn"
          onClick={() => onNavigate('landing')}
          className="text-xl md:text-2xl font-bold text-[#00288e] flex items-center gap-2 tracking-tight group"
        >
          <div className="w-9 h-9 rounded-lg bg-[#00288e] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-[22px]" data-weight="fill">location_city</span>
          </div>
          <span className="text-[#00288e] font-semibold tracking-tight">CivicConnect</span>
        </button>

        {/* View Quick-Tabs for effortless exploration */}
        <div className="hidden lg:flex items-center gap-1 bg-[#eeedf7]/70 p-1 rounded-lg border border-[#c4c5d5]/40">
          <button
            id="nav-tab-landing"
            onClick={() => onNavigate('landing')}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
              currentScreen === 'landing'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#00288e]'
            }`}
          >
            Home
          </button>
          <button
            id="nav-tab-citizen"
            onClick={() => onNavigate('citizen-dashboard')}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
              currentScreen === 'citizen-dashboard'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#00288e]'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            Citizen Dashboard
          </button>
          <button
            id="nav-tab-municipal"
            onClick={() => onNavigate('municipal-ops')}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
              currentScreen === 'municipal-ops'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#00288e]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            Municipal Ops
          </button>
          <button
            id="nav-tab-detail"
            onClick={() => onNavigate('issue-detail')}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
              currentScreen === 'issue-detail'
                ? 'bg-white text-[#00288e] shadow-xs'
                : 'text-[#444653] hover:text-[#00288e]'
            }`}
          >
            Issue View (CC-10482)
          </button>
        </div>
      </div>

      {/* Right Action buttons */}
      <div className="flex items-center gap-3">
        {/* Role toggle badge */}
        <button
          id="nav-role-switcher"
          onClick={onToggleRole}
          title="Click to switch view mode between Citizen and Municipal Staff"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c4c5d5] bg-white text-xs font-medium text-[#444653] hover:bg-[#f4f2fc] transition-colors"
        >
          <span className={`w-2 h-2 rounded-full ${userRole === 'staff' ? 'bg-amber-600' : 'bg-emerald-600'}`}></span>
          <span>Role: <strong className="text-[#1a1b22] capitalize">{userRole}</strong></span>
        </button>

        {userRole === 'staff' ? (
          <button
            id="nav-staff-dashboard-btn"
            onClick={() => onNavigate('municipal-ops')}
            className="hidden md:flex text-[#444653] font-medium text-sm px-3.5 py-2 hover:bg-[#f4f2fc] rounded-lg transition-colors items-center gap-1.5"
          >
            <LayoutDashboard className="w-4 h-4 text-[#00288e]" />
            Staff Ops
          </button>
        ) : (
          <button
            id="nav-citizen-portal-btn"
            onClick={() => onNavigate('citizen-dashboard')}
            className="hidden md:flex text-[#444653] font-medium text-sm px-3.5 py-2 hover:bg-[#f4f2fc] rounded-lg transition-colors items-center gap-1.5"
          >
            <User className="w-4 h-4 text-[#00288e]" />
            My Reports
          </button>
        )}

        <button
          id="nav-report-issue-btn"
          onClick={() => onNavigate('report-wizard')}
          className="bg-[#00288e] text-white font-medium text-sm px-4 py-2 rounded-lg hover:bg-[#1e40af] shadow-xs transition-all active:scale-95 border-t border-white/20 flex items-center gap-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Report an Issue</span>
        </button>
      </div>
    </nav>
  );
};
