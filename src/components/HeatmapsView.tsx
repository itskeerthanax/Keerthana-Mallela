import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from '../types';
import { Flame, ArrowLeft, Layers, Filter, Eye, ShieldAlert, Sparkles } from 'lucide-react';

interface HeatmapsViewProps {
  onNavigate: (screen: ActiveScreen) => void;
  onSelectIssue: (issueId: string) => void;
  issues: CivicIssue[];
}

export const HeatmapsView: React.FC<HeatmapsViewProps> = ({
  onNavigate,
  onSelectIssue,
  issues
}) => {
  const [filterLayer, setFilterLayer] = useState<'All' | 'Roads' | 'Lighting' | 'Water'>('All');

  return (
    <div id="heatmaps-view" className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => onNavigate('municipal-ops')}
            className="text-xs font-semibold text-[#00288e] flex items-center gap-1 mb-1 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Municipal Ops
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight flex items-center gap-2.5">
            <Flame className="w-7 h-7 text-amber-600" />
            <span>Metropolis Civic Heatmaps & GIS Density</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#757684]">
            Spatial analysis of open work orders, resident hazard reports, and infrastructure vulnerability zones.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#c4c5d5] shadow-xs">
          {['All', 'Roads', 'Lighting', 'Water'].map((layer) => (
            <button
              key={layer}
              onClick={() => setFilterLayer(layer as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterLayer === layer
                  ? 'bg-[#00288e] text-white shadow-xs'
                  : 'text-[#444653] hover:bg-[#f4f2fc]'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Main Heatmap Stage */}
      <div className="bg-white rounded-2xl border border-[#c4c5d5] p-5 shadow-xs flex flex-col gap-4">
        <div className="relative rounded-xl overflow-hidden h-[480px] bg-slate-950 border border-[#c4c5d5]">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb61MV9uIXJRxDFaXNR2y4AxeqiZefIkcJ1rVKEO2pHMTpNsNdyvmG9pkzGt3cjwkzSHSOl9w4Gm0t4wFau66mtG93z5IqAfE_siJTF_vbM03q-2Agdeyga5R-b2Y4tZEbHQWcWrQvEB-_CFkWfRUcqbcVZL8xQfqzSDnPoS05VRoDhIqxnXZVc3TU-4DWaaQtj8Gdy4vB3_kDAqfsDaU5Abm-imhKHjL7vKv5ndcoKNqoAwINBi9IyQ"
            alt="Heatmap full visualization"
            className="w-full h-full object-cover opacity-90"
          />

          {/* Interactive Density Hotspot 1 */}
          <div 
            onClick={() => onSelectIssue('CC-10482')}
            className="absolute top-[42%] left-[45%] group cursor-pointer"
          >
            <div className="w-10 h-10 bg-red-500/40 rounded-full animate-ping absolute -inset-2"></div>
            <div className="w-6 h-6 bg-red-600 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-xl relative z-10">
              !
            </div>
            <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-white text-xs px-3 py-1.5 rounded shadow-xl whitespace-nowrap z-30">
              Main Road Zone: 14 High Impact Reports
            </div>
          </div>

          {/* Hotspot 2 */}
          <div 
            onClick={() => onSelectIssue('CC-1042')}
            className="absolute top-[28%] right-[32%] group cursor-pointer"
          >
            <div className="w-6 h-6 bg-amber-500 text-white rounded-full border-2 border-white flex items-center justify-center font-bold text-xs shadow-xl">
              •
            </div>
            <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 text-white text-xs px-3 py-1.5 rounded shadow-xl whitespace-nowrap z-30">
              Market St: Lighting Cluster #1042
            </div>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 rounded-xl border border-[#c4c5d5] flex items-center gap-3 text-xs font-mono text-[#1a1b22]">
            <span>Low Risk (0-3)</span>
            <div className="w-32 h-2.5 rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 via-amber-400 to-red-600"></div>
            <span>Critical Density (15+)</span>
          </div>
        </div>

        {/* Breakdown by Ward */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-[#f4f2fc] rounded-xl border border-[#eeedf7]">
            <span className="text-xs text-[#757684]">Ward 4 (Northbound Corridor)</span>
            <p className="text-xl font-bold text-[#ba1a1a] mt-1">42 Active Incidents</p>
            <p className="text-xs text-[#444653] mt-1">Primary issue: Road asphalt weathering</p>
          </div>

          <div className="p-4 bg-[#f4f2fc] rounded-xl border border-[#eeedf7]">
            <span className="text-xs text-[#757684]">Ward 2 (Downtown & Commercial)</span>
            <p className="text-xl font-bold text-[#006a61] mt-1">28 Active Incidents</p>
            <p className="text-xs text-[#444653] mt-1">Primary issue: Streetlight bulb replacements</p>
          </div>

          <div className="p-4 bg-[#f4f2fc] rounded-xl border border-[#eeedf7]">
            <span className="text-xs text-[#757684]">Ward 6 (Harbor & Industrial)</span>
            <p className="text-xl font-bold text-[#00288e] mt-1">19 Active Incidents</p>
            <p className="text-xs text-[#444653] mt-1">Primary issue: Water pressure valves</p>
          </div>
        </div>
      </div>

    </div>
  );
};
