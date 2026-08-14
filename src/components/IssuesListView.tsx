import React, { useState } from 'react';
import { ActiveScreen, CivicIssue, IssueCategory, IssueStatus, IssueSeverity } from '../types';
import { 
  Search, 
  Filter, 
  ArrowUpDown, 
  MapPin, 
  Clock, 
  ChevronRight, 
  PlusCircle,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
  Flame,
  ArrowLeft
} from 'lucide-react';

interface IssuesListViewProps {
  issues: CivicIssue[];
  onSelectIssue: (issueId: string) => void;
  onNavigate: (screen: ActiveScreen) => void;
}

export const IssuesListView: React.FC<IssuesListViewProps> = ({
  issues,
  onSelectIssue,
  onNavigate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = 
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || issue.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;
    const matchesSeverity = selectedSeverity === 'All' || issue.severity === selectedSeverity;

    return matchesSearch && matchesCategory && matchesStatus && matchesSeverity;
  });

  return (
    <div id="issues-list-view" className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={() => onNavigate('municipal-ops')}
            className="text-xs font-semibold text-[#00288e] flex items-center gap-1 mb-1 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Overview
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight">
            City Issues Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#757684]">
            Browse, filter, and track all reported civic incidents across Metropolis
          </p>
        </div>

        <button
          onClick={() => onNavigate('report-wizard')}
          className="bg-[#00288e] text-white px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold hover:bg-[#1e40af] flex items-center justify-center gap-2 shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Report New Issue</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col md:flex-row gap-3">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#757684] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by ID, title, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#fbf8ff] border border-[#c4c5d5] rounded-lg pl-9 pr-4 py-2 text-xs text-[#1a1b22] focus:outline-none focus:border-[#00288e]"
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-[#fbf8ff] border border-[#c4c5d5] rounded-lg px-3 py-2 text-xs text-[#1a1b22]"
        >
          <option value="All">All Categories</option>
          <option value="Road & Infrastructure">Road & Infrastructure</option>
          <option value="Street Lighting">Street Lighting</option>
          <option value="Sanitation & Waste">Sanitation & Waste</option>
          <option value="Water & Utilities">Water & Utilities</option>
          <option value="Traffic & Signals">Traffic & Signals</option>
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-[#fbf8ff] border border-[#c4c5d5] rounded-lg px-3 py-2 text-xs text-[#1a1b22]"
        >
          <option value="All">All Statuses</option>
          <option value="Under Review">Under Review</option>
          <option value="Assigned">Assigned</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        {/* Severity Filter */}
        <select
          value={selectedSeverity}
          onChange={(e) => setSelectedSeverity(e.target.value)}
          className="bg-[#fbf8ff] border border-[#c4c5d5] rounded-lg px-3 py-2 text-xs text-[#1a1b22]"
        >
          <option value="All">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      </div>

      {/* Issues Table / Cards List */}
      <div className="bg-white rounded-xl border border-[#c4c5d5] overflow-hidden shadow-xs">
        <div className="divide-y divide-[#eeedf7]">
          {filteredIssues.length > 0 ? (
            filteredIssues.map((issue) => (
              <div
                key={issue.id}
                onClick={() => onSelectIssue(issue.id)}
                className="p-4 sm:p-5 hover:bg-[#f4f2fc] transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  {/* Photo thumbnail */}
                  <img
                    src={issue.images[0]}
                    alt={issue.title}
                    className="w-16 h-16 rounded-lg object-cover border border-[#c4c5d5] flex-shrink-0"
                  />

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-[#00288e]">
                        {issue.id}
                      </span>
                      <span className="text-[11px] font-semibold text-[#757684] bg-[#eeedf7] px-2 py-0.5 rounded">
                        {issue.category}
                      </span>
                      {issue.severity === 'Critical' && (
                        <span className="text-[10px] font-bold text-[#ba1a1a] bg-[#ffdad6] px-1.5 py-0.5 rounded">
                          Critical
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-[#1a1b22] group-hover:text-[#00288e] transition-colors">
                      {issue.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#757684] mt-1.5">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {issue.location.address}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        {issue.reportedDate}
                      </span>
                      <span>• {issue.affectedCount} affected</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    issue.status === 'In Progress'
                      ? 'bg-[#86f2e4]/30 text-[#006a61]'
                      : issue.status === 'Resolved'
                      ? 'bg-[#dde1ff] text-[#00288e]'
                      : issue.status === 'Assigned'
                      ? 'bg-[#ffdbce] text-[#872d00]'
                      : 'bg-[#eeedf7] text-[#444653]'
                  }`}>
                    {issue.status}
                  </span>

                  <ChevronRight className="w-5 h-5 text-[#757684] group-hover:text-[#00288e] group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-[#757684]">
              <p className="text-base font-semibold text-[#1a1b22]">No issues matched your filters</p>
              <p className="text-xs mt-1">Try searching for a different keyword or resetting your filters.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
