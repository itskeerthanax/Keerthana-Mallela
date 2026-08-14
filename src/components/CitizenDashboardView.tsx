import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from '../types';
import { 
  Plus, 
  MapPin, 
  Clock, 
  FileText, 
  RotateCw, 
  CheckCircle2, 
  Globe, 
  History, 
  AlertCircle,
  ChevronRight,
  TrendingUp,
  Search,
  SlidersHorizontal
} from 'lucide-react';

interface CitizenDashboardViewProps {
  onNavigate: (screen: ActiveScreen) => void;
  onSelectIssue: (issueId: string) => void;
  issues: CivicIssue[];
}

export const CitizenDashboardView: React.FC<CitizenDashboardViewProps> = ({
  onNavigate,
  onSelectIssue,
  issues
}) => {
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [selectedAreaFilter, setSelectedAreaFilter] = useState<'All' | 'My Ward' | 'High Impact'>('All');

  // Stats calculation
  const totalCount = issues.length;
  const underReviewCount = issues.filter(i => i.status === 'Under Review').length;
  const inProgressCount = issues.filter(i => i.status === 'In Progress' || i.status === 'Assigned').length;
  const resolvedCount = issues.filter(i => i.status === 'Resolved').length;

  return (
    <div id="citizen-dashboard-view" className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6 sm:gap-8 min-h-screen">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight">
            Good afternoon, Keerthana 👋
          </h1>
          <p className="text-base text-[#444653] mt-1">
            Here’s what’s happening in your neighborhood.
          </p>
        </div>

        <button
          id="citizen-dashboard-report-btn"
          onClick={() => onNavigate('report-wizard')}
          className="bg-[#00288e] text-white font-medium text-sm px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[#1e40af] transition-all shadow-xs active:scale-95 border-t border-white/20"
        >
          <Plus className="w-4 h-4" />
          <span>+ Report an Issue</span>
        </button>
      </header>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Left Column: My Reports & Map (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#1a1b22]">My Reports</h2>
            <button 
              onClick={() => onNavigate('issues-list')}
              className="text-xs font-semibold text-[#00288e] hover:underline flex items-center gap-1"
            >
              View All History <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4 Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            {/* Total */}
            <div 
              onClick={() => onNavigate('issues-list')}
              className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between cursor-pointer hover:border-[#00288e] transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[#444653]">Total</span>
                <span className="material-symbols-outlined text-[#757684] text-[20px]">summarize</span>
              </div>
              <span className="text-3xl sm:text-4xl font-bold text-[#1a1b22]">{totalCount}</span>
            </div>

            {/* Under Review */}
            <div className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-14 h-14 bg-[#3755c3]/10 rounded-bl-full pointer-events-none"></div>
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-xs font-medium text-[#444653]">Under Review</span>
                <span className="material-symbols-outlined text-[#3755c3] text-[20px]">pending_actions</span>
              </div>
              <span className="text-3xl sm:text-4xl font-bold text-[#1a1b22] relative z-10">{underReviewCount || 1}</span>
            </div>

            {/* In Progress */}
            <div className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-14 h-14 bg-[#006a61]/10 rounded-bl-full pointer-events-none"></div>
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-xs font-medium text-[#444653]">In Progress</span>
                <span className="material-symbols-outlined text-[#006a61] text-[20px]">autorenew</span>
              </div>
              <span className="text-3xl sm:text-4xl font-bold text-[#1a1b22] relative z-10">{inProgressCount || 2}</span>
            </div>

            {/* Resolved */}
            <div className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-14 h-14 bg-[#00288e]/10 rounded-bl-full pointer-events-none"></div>
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-xs font-medium text-[#444653]">Resolved</span>
                <span className="material-symbols-outlined text-[#00288e] text-[20px]">check_circle</span>
              </div>
              <span className="text-3xl sm:text-4xl font-bold text-[#1a1b22] relative z-10">{resolvedCount || 1}</span>
            </div>

          </div>

          {/* Interactive Nearby Reports Map */}
          <div className="bg-white rounded-xl border border-[#c4c5d5] overflow-hidden h-[400px] relative shadow-xs group">
            {/* Map image */}
            <img
              className="absolute inset-0 w-full h-full object-cover"
              alt="Nearby Reports interactive map"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHB-YhyixfYT-IcGjO1dmcAQN7FtZaE9LJaWEKAr4HtmM8xQq3No33iOrUSsjLyM04YZpZrPRTtHq1aAENraySJ5jzF2nWKOjSWFfYIivzKXreLMQosyDUIHTWwoOe72t_bxsNl61ewra5_jF-92LT3mpGIkNsXAXzRz_m79cmpcNP34w01BeY_KzvofhLFqK_8TCdyQLRnzFCnpRQluqjYg9VTtVuAq9B7narWa-ZhjB1f3X7a7tTLg"
            />

            {/* Top glass pill */}
            <div className="absolute top-4 left-4 glass-panel px-3.5 py-2 rounded-lg border border-[#c4c5d5]/60 shadow-xs flex items-center gap-2 z-10">
              <span className="material-symbols-outlined text-[#444653] text-[18px]">map</span>
              <span className="text-xs font-semibold text-[#1a1b22]">Nearby Reports</span>
              <span className="text-[10px] bg-[#00288e] text-white px-1.5 py-0.2 rounded font-mono ml-1">
                {issues.length} active
              </span>
            </div>

            {/* Interactive Pin 1: Pothole Main Road (CC-10482) */}
            <div 
              id="citizen-map-pin-10482"
              onClick={() => onSelectIssue('CC-10482')}
              onMouseEnter={() => setHoveredPin('CC-10482')}
              onMouseLeave={() => setHoveredPin(null)}
              className="absolute top-[48%] left-[45%] group/pin cursor-pointer z-20"
            >
              <div className="w-5 h-5 bg-[#00288e] rounded-full border-2 border-white shadow-md flex items-center justify-center hover:scale-125 transition-transform">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
              <div className="absolute inset-0 bg-[#00288e] rounded-full animate-ping opacity-40 pointer-events-none"></div>

              {/* Pin Popover */}
              <div className={`absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md p-3 rounded-lg border border-[#c4c5d5] shadow-lg whitespace-nowrap z-30 w-52 transition-all ${
                hoveredPin === 'CC-10482' ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none sm:group-hover/pin:opacity-100 sm:group-hover/pin:scale-100 sm:group-hover/pin:pointer-events-auto'
              }`}>
                <p className="text-xs font-bold text-[#1a1b22] truncate">Large pothole near Main Rd</p>
                <p className="text-[11px] font-mono text-[#757684]">Reported Aug 14 • CC-10482</p>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#006a61] bg-[#86f2e4]/30 px-2 py-0.5 rounded-full w-fit font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#006a61]"></span> In Progress
                </div>
              </div>
            </div>

            {/* Interactive Pin 2: Streetlight (#1042) */}
            <div 
              id="citizen-map-pin-1042"
              onClick={() => onSelectIssue('CC-1042')}
              onMouseEnter={() => setHoveredPin('CC-1042')}
              onMouseLeave={() => setHoveredPin(null)}
              className="absolute top-[32%] left-[53%] group/pin cursor-pointer z-20"
            >
              <div className="w-4 h-4 bg-cyan-700 rounded-full border-2 border-white shadow-md flex items-center justify-center hover:scale-125 transition-transform">
                <div className="w-1 bg-white rounded-full"></div>
              </div>

              <div className={`absolute bottom-full mb-2.5 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md p-3 rounded-lg border border-[#c4c5d5] shadow-lg whitespace-nowrap z-30 w-48 transition-all ${
                hoveredPin === 'CC-1042' ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none sm:group-hover/pin:opacity-100 sm:group-hover/pin:scale-100 sm:group-hover/pin:pointer-events-auto'
              }`}>
                <p className="text-xs font-bold text-[#1a1b22] truncate">Streetlight not working</p>
                <p className="text-[11px] font-mono text-[#757684]">Reported 2h ago</p>
                <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#802a00] bg-[#ffdbce]/40 px-2 py-0.5 rounded-full w-fit font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#802a00]"></span> Assigned
                </div>
              </div>
            </div>

            {/* Interactive Pin 3: Water Leak */}
            <div 
              id="citizen-map-pin-10489"
              onClick={() => onSelectIssue('CC-10489')}
              className="absolute top-[62%] left-[42%] group/pin cursor-pointer z-20"
            >
              <div className="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-md flex items-center justify-center hover:scale-125 transition-transform">
                <div className="w-1 bg-white rounded-full"></div>
              </div>
            </div>

            {/* Bottom map action bar */}
            <div className="absolute bottom-3 right-3 glass-panel px-3 py-1.5 rounded-lg border border-[#c4c5d5]/60 text-xs font-mono text-[#1a1b22] flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-[#00288e]">my_location</span>
              <span>Ward 4, Metropolis City</span>
            </div>
          </div>

        </div>

        {/* Right Column: Stats & Activity (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Community Impact Stats Card */}
          <div className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs">
            <h3 className="text-sm font-bold text-[#1a1b22] mb-4 flex items-center gap-2 border-b border-[#eeedf7] pb-3">
              <Globe className="w-4 h-4 text-[#00288e]" />
              <span>Community Impact</span>
            </h3>

            <div className="grid grid-cols-2 gap-y-4 gap-x-3">
              <div>
                <p className="text-xs text-[#757684]">Reported (30d)</p>
                <p className="text-2xl font-bold text-[#1a1b22]">1,248</p>
              </div>

              <div>
                <p className="text-xs text-[#757684]">Resolved (30d)</p>
                <p className="text-2xl font-bold text-[#1a1b22]">934</p>
              </div>

              <div>
                <p className="text-xs text-[#757684]">Resolution Rate</p>
                <p className="text-2xl font-bold text-[#00288e]">82%</p>
              </div>

              <div>
                <p className="text-xs text-[#757684]">Avg. Time</p>
                <p className="text-2xl font-bold text-[#1a1b22]">
                  2.4<span className="text-xs font-normal text-[#757684] ml-1">days</span>
                </p>
              </div>
            </div>
          </div>

          {/* Recent Activity Timeline Card */}
          <div className="bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex-1 flex flex-col">
            <h3 className="text-sm font-bold text-[#1a1b22] mb-4 flex items-center gap-2 border-b border-[#eeedf7] pb-3">
              <History className="w-4 h-4 text-[#757684]" />
              <span>Recent Activity</span>
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-[#c4c5d5] mt-2 flex-1">
              
              {/* Timeline Item 1 */}
              <div 
                onClick={() => onSelectIssue('CC-1042')}
                className="relative cursor-pointer group"
              >
                <span className="absolute -left-6 bg-white border border-[#c4c5d5] w-5 h-5 rounded-full flex items-center justify-center z-10 top-0.5 group-hover:border-[#00288e]">
                  <span className="w-2 h-2 bg-[#3755c3] rounded-full"></span>
                </span>
                <p className="text-xs font-medium text-[#1a1b22] leading-tight group-hover:text-[#00288e] transition-colors">
                  Streetlight issue assigned
                </p>
                <p className="text-[11px] font-mono text-[#757684] mt-1">Today, 10:42 AM</p>
              </div>

              {/* Timeline Item 2 */}
              <div 
                onClick={() => onSelectIssue('CC-10482')}
                className="relative cursor-pointer group"
              >
                <span className="absolute -left-6 bg-white border border-[#c4c5d5] w-5 h-5 rounded-full flex items-center justify-center z-10 top-0.5 group-hover:border-[#006a61]">
                  <span className="w-2 h-2 bg-[#006a61] rounded-full"></span>
                </span>
                <p className="text-xs font-medium text-[#1a1b22] leading-tight group-hover:text-[#006a61] transition-colors">
                  Road pothole work started
                </p>
                <p className="text-[11px] font-mono text-[#757684] mt-1">Yesterday, 2:15 PM</p>
              </div>

              {/* Timeline Item 3 */}
              <div 
                onClick={() => onSelectIssue('CC-10450')}
                className="relative cursor-pointer group"
              >
                <span className="absolute -left-6 bg-white border border-[#c4c5d5] w-5 h-5 rounded-full flex items-center justify-center z-10 top-0.5 group-hover:border-[#00288e]">
                  <span className="w-2 h-2 bg-[#00288e] rounded-full"></span>
                </span>
                <p className="text-xs font-medium text-[#1a1b22] leading-tight group-hover:text-[#00288e] transition-colors">
                  Garbage complaint resolved
                </p>
                <p className="text-[11px] font-mono text-[#757684] mt-1">Oct 24, 09:30 AM</p>
              </div>

            </div>

            <button
              onClick={() => onNavigate('issues-list')}
              className="mt-4 pt-3 border-t border-[#eeedf7] text-xs font-semibold text-[#00288e] hover:underline text-center w-full"
            >
              View Full Incident Stream
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
