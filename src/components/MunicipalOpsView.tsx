import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from '../types';
import { 
  Building2, 
  Search, 
  TrendingUp, 
  AlertOctagon, 
  Activity, 
  CheckCircle, 
  Clock, 
  Layers, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Flame, 
  ChevronRight, 
  Plus, 
  ShieldAlert, 
  UserCheck, 
  SlidersHorizontal,
  ZoomIn,
  ZoomOut
} from 'lucide-react';

interface MunicipalOpsViewProps {
  onNavigate: (screen: ActiveScreen) => void;
  onSelectIssue: (issueId: string) => void;
  issues: CivicIssue[];
  onAssignIssue?: (issueId: string, department: string) => void;
}

export const MunicipalOpsView: React.FC<MunicipalOpsViewProps> = ({
  onNavigate,
  onSelectIssue,
  issues,
  onAssignIssue
}) => {
  const [selectedMapLayer, setSelectedMapLayer] = useState<'density' | 'clusters' | 'crews'>('density');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAssignIssue, setSelectedAssignIssue] = useState<CivicIssue | null>(null);
  const [assignDeptInput, setAssignDeptInput] = useState('Dept of Public Works');

  const filteredIssues = issues.filter(i => 
    i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    i.location.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const criticalIssues = filteredIssues.filter(i => i.severity === 'Critical' || i.severity === 'High');

  return (
    <div id="municipal-ops-view" className="w-full flex bg-[#fbf8ff] min-h-[calc(100vh-64px)]">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#f4f2fc] border-r border-[#c4c5d5] p-5 hidden md:flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Municipal Header */}
          <div className="flex items-center gap-3 mb-6 px-1">
            <div className="w-10 h-10 rounded-lg bg-[#00288e] text-white flex items-center justify-center shadow-xs">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#1a1b22] leading-tight">Municipal Ops</h2>
              <p className="text-xs text-[#757684]">City of Metropolis</p>
            </div>
          </div>

          {/* Quick Action: Report Critical */}
          <button
            id="sidebar-report-critical-btn"
            onClick={() => onNavigate('report-wizard')}
            className="w-full bg-[#ffdad6] text-[#ba1a1a] border border-[#ba1a1a]/30 font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 mb-6 hover:bg-[#ffb4ab]/40 transition-colors shadow-xs"
          >
            <ShieldAlert className="w-4 h-4 text-[#ba1a1a]" />
            <span>Report Critical Issue</span>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1 text-xs font-semibold">
            <button
              id="sidebar-link-overview"
              onClick={() => onNavigate('municipal-ops')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#00288e] text-white transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">dashboard</span>
              <span>Overview</span>
            </button>

            <button
              id="sidebar-link-issues"
              onClick={() => onNavigate('issues-list')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[#444653] hover:bg-[#eeedf7] transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px]">list_alt</span>
                <span>Issues</span>
              </div>
              <span className="bg-[#eeedf7] border border-[#c4c5d5] text-[#1a1b22] text-[10px] font-mono px-1.5 py-0.5 rounded">
                124
              </span>
            </button>

            <button
              id="sidebar-link-heatmaps"
              onClick={() => onNavigate('heatmaps')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#444653] hover:bg-[#eeedf7] transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
              <span>Heatmaps</span>
            </button>

            <button
              id="sidebar-link-departments"
              onClick={() => onNavigate('departments')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#444653] hover:bg-[#eeedf7] transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">account_balance</span>
              <span>Departments</span>
            </button>

            <button
              id="sidebar-link-settings"
              onClick={() => onNavigate('settings')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#444653] hover:bg-[#eeedf7] transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">settings</span>
              <span>Settings</span>
            </button>
          </nav>
        </div>

        {/* Footer info in sidebar */}
        <div className="pt-4 border-t border-[#c4c5d5]/60 space-y-1 text-xs text-[#757684]">
          <button 
            onClick={() => onNavigate('settings')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[#444653] hover:bg-[#eeedf7] transition-colors text-left"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </button>
          <button 
            onClick={() => onNavigate('landing')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[#ba1a1a] hover:bg-[#ffdad6]/40 transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Citizen Portal View</span>
          </button>
        </div>
      </aside>

      {/* Main Operations Canvas */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 overflow-y-auto max-w-7xl">
        
        {/* Header with Search & Officer Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1a1b22] tracking-tight">Municipal Operations</h1>
            <p className="text-xs sm:text-sm text-[#757684]">Real-time status of city infrastructure and reported issues</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#757684] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search ID or Location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border border-[#c4c5d5] rounded-lg pl-9 pr-4 py-2 text-xs w-52 sm:w-64 focus:outline-none focus:border-[#00288e] text-[#1a1b22]"
              />
            </div>

            {/* Officer Profile Badge */}
            <div className="flex items-center gap-2.5 bg-white border border-[#c4c5d5] p-1.5 pr-3 rounded-lg shadow-xs">
              <div className="relative">
                <img
                  className="w-7 h-7 rounded-md object-cover"
                  alt="Staff officer profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0RZtQwEvRgrHM24dY95QpQW6SZqB98yzNiZY-xsMjAUIgTIxWyREUQ9LG5MQa0LWcEkeVAxMH-4sgseOMNkdKbRus6pas0wHOaraKXMiXsJEVM460WpKNHlbvjliA8gxeXlLxMIkkvGZuLL56ZzdCJ6oQRkF_V2EdxdNoO5bhj5PmkHQYOm078mb-pgydGJPJ_3YRZ3RgwEHtCS4p8E-6LVa9yqAQ5tSCw-OTek99o5XnO7S-RgQzzw"
                />
                <span className="w-2 h-2 bg-emerald-500 rounded-full absolute -top-0.5 -right-0.5 border border-white"></span>
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-[#1a1b22] leading-none">Officer Mercer</p>
                <p className="text-[10px] text-[#757684]">Duty Lead</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          
          {/* Card 1: Total Open */}
          <div className="bg-white p-4 rounded-xl border border-[#c4c5d5] shadow-xs">
            <p className="text-xs text-[#757684]">Total Open</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#1a1b22]">124</span>
              <span className="text-[11px] font-semibold text-[#006a61] bg-[#86f2e4]/30 px-1.5 py-0.5 rounded">
                +12% wk
              </span>
            </div>
          </div>

          {/* Card 2: Critical */}
          <div className="bg-white p-4 rounded-xl border border-[#ba1a1a]/40 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#ba1a1a]"></div>
            <p className="text-xs text-[#757684]">Critical</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#ba1a1a]">18</span>
              <span className="text-[11px] font-semibold text-[#ba1a1a] bg-[#ffdad6] px-1.5 py-0.5 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ba1a1a] animate-pulse"></span>
                Action Req
              </span>
            </div>
          </div>

          {/* Card 3: In Progress */}
          <div className="bg-white p-4 rounded-xl border border-[#c4c5d5] shadow-xs">
            <p className="text-xs text-[#757684]">In Progress</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#1a1b22]">62</span>
              <div className="w-12 bg-[#eeedf7] h-2 rounded-full overflow-hidden">
                <div className="bg-[#00288e] h-full w-1/2"></div>
              </div>
            </div>
          </div>

          {/* Card 4: Resolved (Mo) */}
          <div className="bg-white p-4 rounded-xl border border-[#c4c5d5] shadow-xs">
            <p className="text-xs text-[#757684]">Resolved (Mo)</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#1a1b22]">347</span>
              <span className="material-symbols-outlined text-[#006a61] text-[18px]">trending_up</span>
            </div>
          </div>

          {/* Card 5: Avg Resolution */}
          <div className="bg-white p-4 rounded-xl border border-[#c4c5d5] shadow-xs col-span-2 sm:col-span-1">
            <p className="text-xs text-[#757684]">Avg Resolution</p>
            <div className="flex items-baseline justify-between mt-2">
              <span className="text-2xl font-bold text-[#1a1b22]">2.4<span className="text-xs font-normal text-[#757684] ml-0.5">d</span></span>
              <span className="text-[11px] font-mono text-[#006a61]">-0.3d</span>
            </div>
          </div>

        </div>

        {/* City Activity Heatmap & Priority Queue Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Heatmap Section (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-[#c4c5d5] p-5 shadow-xs flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="text-sm font-bold text-[#1a1b22] flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-600" />
                <span>City Activity Heatmap</span>
              </h2>

              {/* Map Layer Switcher */}
              <div className="flex items-center gap-1 bg-[#eeedf7] p-0.5 rounded-lg text-[11px] font-medium border border-[#c4c5d5]/60">
                <button
                  onClick={() => setSelectedMapLayer('density')}
                  className={`px-2.5 py-1 rounded-md transition-all ${selectedMapLayer === 'density' ? 'bg-white text-[#00288e] shadow-xs font-semibold' : 'text-[#444653]'}`}
                >
                  Density
                </button>
                <button
                  onClick={() => setSelectedMapLayer('clusters')}
                  className={`px-2.5 py-1 rounded-md transition-all ${selectedMapLayer === 'clusters' ? 'bg-white text-[#00288e] shadow-xs font-semibold' : 'text-[#444653]'}`}
                >
                  Incident Clusters
                </button>
                <button
                  onClick={() => setSelectedMapLayer('crews')}
                  className={`px-2.5 py-1 rounded-md transition-all ${selectedMapLayer === 'crews' ? 'bg-white text-[#00288e] shadow-xs font-semibold' : 'text-[#444653]'}`}
                >
                  Crews on Duty
                </button>
              </div>
            </div>

            {/* Heatmap Graphic Area */}
            <div className="relative rounded-lg overflow-hidden h-[340px] bg-slate-900 border border-[#c4c5d5]">
              <img
                className="w-full h-full object-cover opacity-85"
                alt="City Activity Heatmap visual"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb61MV9uIXJRxDFaXNR2y4AxeqiZefIkcJ1rVKEO2pHMTpNsNdyvmG9pkzGt3cjwkzSHSOl9w4Gm0t4wFau66mtG93z5IqAfE_siJTF_vbM03q-2Agdeyga5R-b2Y4tZEbHQWcWrQvEB-_CFkWfRUcqbcVZL8xQfqzSDnPoS05VRoDhIqxnXZVc3TU-4DWaaQtj8Gdy4vB3_kDAqfsDaU5Abm-imhKHjL7vKv5ndcoKNqoAwINBi9IyQ"
              />

              {/* Map Zoom Controls */}
              <div className="absolute top-3 right-3 flex flex-col gap-1 z-10">
                <button className="w-7 h-7 bg-white/90 rounded border border-[#c4c5d5] flex items-center justify-center text-[#1a1b22] hover:bg-white text-xs shadow-xs font-bold">
                  +
                </button>
                <button className="w-7 h-7 bg-white/90 rounded border border-[#c4c5d5] flex items-center justify-center text-[#1a1b22] hover:bg-white text-xs shadow-xs font-bold">
                  -
                </button>
              </div>

              {/* Interactive Hot Spot Marker (Pothole CC-10482) */}
              <div 
                onClick={() => onSelectIssue('CC-10482')}
                className="absolute top-[40%] left-[48%] group cursor-pointer z-20"
              >
                <div className="w-6 h-6 bg-red-600 text-white rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold shadow-lg animate-bounce">
                  !
                </div>
                <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-white text-[11px] px-2.5 py-1 rounded shadow-xl whitespace-nowrap z-30">
                  CC-10482 • High Density Cluster (Main Rd)
                </div>
              </div>

              {/* Density Gradient Legend */}
              <div className="absolute bottom-3 left-3 glass-panel px-3 py-1.5 rounded-md border border-[#c4c5d5]/60 flex items-center gap-2 text-[10px] font-mono text-[#1a1b22]">
                <span>Low</span>
                <div className="w-24 h-2 rounded-full bg-gradient-to-r from-cyan-400 via-yellow-400 via-orange-500 to-red-600"></div>
                <span>High</span>
              </div>
            </div>
          </div>

          {/* Priority Queue (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#c4c5d5] p-5 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-[#1a1b22]">Priority Queue</h2>
                  <span className="bg-[#ffdad6] text-[#ba1a1a] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    18 Critical
                  </span>
                </div>
                <button 
                  onClick={() => onNavigate('issues-list')}
                  className="text-xs font-semibold text-[#00288e] hover:underline"
                >
                  Manage All
                </button>
              </div>

              {/* Queue Items */}
              <div className="space-y-3">
                
                {/* Critical Item 1: Open Manhole */}
                <div className="p-3 rounded-lg border border-[#ba1a1a]/30 bg-[#ffdad6]/20 hover:bg-[#ffdad6]/40 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-[#ba1a1a] flex items-center gap-1.5">
                        <AlertOctagon className="w-3.5 h-3.5 text-[#ba1a1a]" />
                        Open Manhole Cover
                      </h3>
                      <p className="text-[11px] text-[#757684] mt-0.5">Intersection 4th & Main • 2h ago</p>
                    </div>
                    <span className="text-[10px] font-mono text-[#ba1a1a] bg-[#ffdad6] px-1.5 py-0.5 rounded font-bold">
                      CC-10488
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#ba1a1a]/20 text-[11px]">
                    <button
                      onClick={() => setSelectedAssignIssue(issues.find(i => i.id === 'CC-10488') || null)}
                      className="bg-white border border-[#ba1a1a]/40 text-[#ba1a1a] px-2.5 py-1 rounded font-semibold hover:bg-[#ba1a1a] hover:text-white transition-colors"
                    >
                      Assign
                    </button>
                    <button
                      onClick={() => onSelectIssue('CC-10488')}
                      className="text-[#00288e] hover:underline font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* Critical Item 2: Major Water Leakage */}
                <div className="p-3 rounded-lg border border-[#c4c5d5] bg-white hover:bg-[#f4f2fc] transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-[#1a1b22]">Major Water Leakage</h3>
                      <p className="text-[11px] text-[#757684] mt-0.5">1200 Block, West Ave • 5h ago</p>
                    </div>
                    <span className="text-[10px] font-mono text-[#006a61] bg-[#86f2e4]/30 px-1.5 py-0.5 rounded font-bold">
                      CC-10489
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#eeedf7] text-[11px]">
                    <button
                      onClick={() => setSelectedAssignIssue(issues.find(i => i.id === 'CC-10489') || null)}
                      className="bg-white border border-[#c4c5d5] text-[#444653] px-2.5 py-1 rounded font-semibold hover:border-[#00288e] hover:text-[#00288e] transition-colors"
                    >
                      Assign
                    </button>
                    <button
                      onClick={() => onSelectIssue('CC-10489')}
                      className="text-[#00288e] hover:underline font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                {/* Critical Item 3: Traffic Light Malfunction */}
                <div className="p-3 rounded-lg border border-[#c4c5d5] bg-white hover:bg-[#f4f2fc] transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-[#1a1b22]">Traffic Light Malfunction</h3>
                      <p className="text-[11px] text-[#757684] mt-0.5">North Blvd & 8th St • Yesterday</p>
                    </div>
                    <span className="text-[10px] font-mono text-[#757684] bg-[#eeedf7] px-1.5 py-0.5 rounded font-bold">
                      CC-10475
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-[#eeedf7] text-[11px]">
                    <button
                      onClick={() => setSelectedAssignIssue(issues.find(i => i.id === 'CC-10475') || null)}
                      className="bg-white border border-[#c4c5d5] text-[#444653] px-2.5 py-1 rounded font-semibold hover:border-[#00288e] hover:text-[#00288e] transition-colors"
                    >
                      Assign
                    </button>
                    <button
                      onClick={() => onSelectIssue('CC-10475')}
                      className="text-[#00288e] hover:underline font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>

              </div>
            </div>

            <button
              id="view-all-open-issues-btn"
              onClick={() => onNavigate('issues-list')}
              className="w-full mt-4 bg-[#eeedf7] hover:bg-[#dde1ff] text-[#00288e] font-semibold text-xs py-2.5 rounded-lg transition-colors text-center border border-[#c4c5d5]"
            >
              View All Open Issues ({issues.length})
            </button>
          </div>

        </div>

      </main>

      {/* Assignment Modal */}
      {selectedAssignIssue && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-[#c4c5d5]">
            <h3 className="text-lg font-bold text-[#1a1b22] mb-1">
              Assign Dispatch Order
            </h3>
            <p className="text-xs text-[#757684] mb-4">
              Issue ID: <strong className="font-mono text-[#00288e]">{selectedAssignIssue.id}</strong> — {selectedAssignIssue.title}
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1a1b22] mb-1">Department</label>
                <select
                  value={assignDeptInput}
                  onChange={(e) => setAssignDeptInput(e.target.value)}
                  className="w-full border border-[#c4c5d5] rounded-lg p-2 text-xs text-[#1a1b22]"
                >
                  <option value="Dept of Public Works - Road Maintenance">Dept of Public Works - Road Maintenance</option>
                  <option value="Metropolis Water & Sewer Authority">Metropolis Water & Sewer Authority</option>
                  <option value="Bureau of Electrical & Street Lighting">Bureau of Electrical & Street Lighting</option>
                  <option value="Sanitation & Solid Waste Management">Sanitation & Solid Waste Management</option>
                  <option value="Traffic Signal Operations">Traffic Signal Operations</option>
                </select>
              </div>

              <div className="p-3 bg-[#f4f2fc] rounded-lg text-xs text-[#444653]">
                <p><strong>Location:</strong> {selectedAssignIssue.location.address}</p>
                <p className="mt-1"><strong>Severity:</strong> {selectedAssignIssue.severity}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setSelectedAssignIssue(null)}
                className="px-4 py-2 text-xs font-medium text-[#444653] hover:bg-[#f4f2fc] rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (onAssignIssue) {
                    onAssignIssue(selectedAssignIssue.id, assignDeptInput);
                  }
                  setSelectedAssignIssue(null);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#00288e] text-white rounded-lg hover:bg-[#1e40af]"
              >
                Confirm Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
