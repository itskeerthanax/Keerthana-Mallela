import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from '../types';
import { PhotoLightboxModal } from './PhotoLightboxModal';
import { 
  ArrowLeft, 
  Share2, 
  Bell, 
  BellRing, 
  MapPin, 
  Users, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ExternalLink,
  MessageSquarePlus,
  Heart,
  Send,
  AlertTriangle,
  Check
} from 'lucide-react';

interface IssueDetailViewProps {
  issue: CivicIssue;
  onBack: () => void;
  onNavigate: (screen: ActiveScreen) => void;
  onToggleAffected: (issueId: string) => void;
  onToggleSubscribe: (issueId: string) => void;
  onAddTimelineUpdate?: (issueId: string, text: string, newStatus?: string) => void;
  userRole?: 'citizen' | 'staff';
}

export const IssueDetailView: React.FC<IssueDetailViewProps> = ({
  issue,
  onBack,
  onNavigate,
  onToggleAffected,
  onToggleSubscribe,
  onAddTimelineUpdate,
  userRole = 'citizen'
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [copiedShare, setCopiedShare] = useState(false);
  const [newStaffNote, setNewStaffNote] = useState('');
  const [newStatusSelect, setNewStatusSelect] = useState<string>(issue.status);
  const [showStaffUpdateForm, setShowStaffUpdateForm] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handlePostStaffUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffNote.trim()) return;
    if (onAddTimelineUpdate) {
      onAddTimelineUpdate(issue.id, newStaffNote, newStatusSelect);
    }
    setNewStaffNote('');
    setShowStaffUpdateForm(false);
  };

  // Status badge colors
  const getStatusBadge = () => {
    switch (issue.status) {
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#86f2e4]/30 text-[#006a61] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#006a61] animate-pulse"></span>
            IN PROGRESS
          </span>
        );
      case 'Resolved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dde1ff] text-[#00288e] text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            RESOLVED
          </span>
        );
      case 'Assigned':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ffdbce] text-[#872d00] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#872d00]"></span>
            ASSIGNED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eeedf7] text-[#444653] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#757684]"></span>
            UNDER REVIEW
          </span>
        );
    }
  };

  return (
    <div id="issue-detail-view" className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      
      {/* Top Contextual Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#c4c5d5]/60">
        
        {/* Back & Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            id="issue-back-btn"
            onClick={onBack}
            className="p-2 rounded-lg bg-white border border-[#c4c5d5] hover:bg-[#f4f2fc] text-[#1a1b22] transition-colors shadow-xs"
            title="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-2 text-xs font-semibold text-[#757684] tracking-wide">
            <span className="font-mono text-[#00288e] font-bold">ISSUE {issue.id}</span>
            <span>/</span>
            <span className="text-[#444653]">{issue.category}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            id="issue-share-btn"
            onClick={handleShare}
            className="px-3 py-1.5 bg-white border border-[#c4c5d5] text-xs font-semibold text-[#444653] rounded-lg hover:bg-[#f4f2fc] transition-colors flex items-center gap-1.5 shadow-xs"
          >
            {copiedShare ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>

          <button
            id="issue-subscribe-btn"
            onClick={() => onToggleSubscribe(issue.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs border ${
              issue.isSubscribed
                ? 'bg-[#00288e] text-white border-[#00288e]'
                : 'bg-white border-[#c4c5d5] text-[#00288e] hover:bg-[#dde1ff]/40'
            }`}
          >
            {issue.isSubscribed ? (
              <>
                <BellRing className="w-3.5 h-3.5 text-white" />
                <span>Subscribed</span>
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5" />
                <span>Subscribe to Updates</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Main Issue Header */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {getStatusBadge()}
          <span className="text-xs font-mono text-[#757684]">Reported {issue.reportedDate}</span>
          {issue.severity === 'Critical' && (
            <span className="text-[11px] font-bold text-[#ba1a1a] bg-[#ffdad6] px-2 py-0.5 rounded-full">
              Critical Hazard
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1b22] tracking-tight">
          {issue.title}
        </h1>

        <p className="text-sm sm:text-base text-[#444653] leading-relaxed">
          {issue.description}
        </p>
      </div>

      {/* Bento Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl overflow-hidden bg-white p-2 border border-[#c4c5d5] shadow-xs">
        
        {/* Main Large Photo (2 cols on md) */}
        <div 
          onClick={() => handleOpenLightbox(0)}
          className="md:col-span-2 relative h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden group cursor-pointer"
        >
          <img
            src={issue.images[0] || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80'}
            alt="Main close up of civic issue"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <span className="text-white text-xs font-medium bg-black/60 px-3 py-1 rounded-full backdrop-blur-xs">
              Click to view high-res photo 1 of {issue.images.length}
            </span>
          </div>
        </div>

        {/* Secondary Images Column (1 col on md) */}
        <div className="grid grid-cols-2 md:grid-cols-1 gap-3 h-64 sm:h-80 md:h-96">
          
          {/* Top secondary image */}
          <div 
            onClick={() => handleOpenLightbox(1)}
            className="relative h-full rounded-xl overflow-hidden group cursor-pointer"
          >
            <img
              src={issue.images[1] || issue.images[0]}
              alt="Secondary context angle"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Bottom tile (+3 more overlay) */}
          <div 
            onClick={() => handleOpenLightbox(2)}
            className="relative h-full rounded-xl overflow-hidden group cursor-pointer bg-slate-900"
          >
            <img
              src={issue.images[2] || issue.images[0]}
              alt="Additional angles"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40 group-hover:bg-black/30 transition-colors">
              <span className="text-xl sm:text-2xl font-bold font-mono">
                +{issue.images.length > 2 ? issue.images.length - 2 : 2}
              </span>
              <span className="text-xs font-medium mt-0.5 text-slate-200">more photos</span>
            </div>
          </div>

        </div>

      </div>

      {/* Community Impact Banner */}
      <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          {/* Avatars */}
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-[#00288e] text-white flex items-center justify-center text-xs font-bold border-2 border-white shadow-xs">
              MR
            </div>
            <div className="w-8 h-8 rounded-full bg-[#006a61] text-white flex items-center justify-center text-xs font-bold border-2 border-white shadow-xs">
              AL
            </div>
            {issue.hasVotedAffected && (
              <div className="w-8 h-8 rounded-full bg-indigo-700 text-white flex items-center justify-center text-xs font-bold border-2 border-white shadow-xs">
                KM
              </div>
            )}
            <div className="w-8 h-8 rounded-full bg-[#eeedf7] text-[#444653] flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-xs">
              +{issue.affectedCount > 2 ? issue.affectedCount - 2 : 1}
            </div>
          </div>

          <div>
            <p className="text-xs sm:text-sm font-bold text-[#1a1b22]">
              {issue.affectedCount} people affected
            </p>
            <p className="text-xs text-[#757684]">
              This issue has been marked as high impact by the community
            </p>
          </div>
        </div>

        {/* I'm affected too button */}
        <button
          id="btn-vote-affected"
          onClick={() => onToggleAffected(issue.id)}
          className={`px-4 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shadow-xs active:scale-95 border ${
            issue.hasVotedAffected
              ? 'bg-[#86f2e4]/40 text-[#006a61] border-[#006a61]'
              : 'bg-[#00288e] text-white border-transparent hover:bg-[#1e40af]'
          }`}
        >
          {issue.hasVotedAffected ? (
            <>
              <Check className="w-4 h-4 text-[#006a61]" />
              <span>You marked affected</span>
            </>
          ) : (
            <>
              <Users className="w-4 h-4" />
              <span>I'm affected too</span>
            </>
          )}
        </button>

      </div>

      {/* Split Section: Location & Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Location Details (5 cols) */}
        <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#1a1b22] mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#00288e]" />
              <span>Location Details</span>
            </h3>

            {/* Map Preview Box */}
            <div className="relative rounded-lg overflow-hidden h-40 border border-[#c4c5d5] mb-4 bg-slate-100">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9fFlu9ZduySrYBkIgjws4diWLIYYy59tvpDWcnsq4_Tj485VKFM7a2Yn9FrPvd7PrDxfhbIXorVL5azGcd1LbOzsgZTVS61X-6be2Vk9zuROk9dBYDaogWPANtX17WByIKoL1hrVbj6bJt9KBL744KKpPXK-gI6RsJxecsLAqnyE8K4CTC87ZpVQW9I6w48vlkf776k6Af5pV12fMgPK2PsMohEhdQYyyFDZbAgTEKBa5zhiZ2DAEQ"
                alt="Location pin preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-6 h-6 bg-[#ba1a1a] text-white rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[#757684] block">Address:</span>
                <span className="font-semibold text-[#1a1b22]">{issue.location.address}</span>
              </div>

              <div>
                <span className="text-[#757684] block">City / Postal:</span>
                <span className="font-semibold text-[#1a1b22]">{issue.location.city}, {issue.location.state} {issue.location.zip}</span>
              </div>

              {issue.location.coordinatesText && (
                <div>
                  <span className="text-[#757684] block">GPS Coordinates:</span>
                  <span className="font-mono text-[#00288e] bg-[#eeedf7] px-2 py-0.5 rounded inline-block mt-0.5">
                    {issue.location.coordinatesText}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#eeedf7] flex items-center justify-between text-xs text-[#757684]">
            <span>District: Ward 4 (North)</span>
            <span className="font-mono">Zone DPW-12</span>
          </div>
        </div>

        {/* Activity Timeline (7 cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-[#c4c5d5] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-[#1a1b22] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#757684]" />
                <span>Activity Timeline</span>
              </h3>

              {userRole === 'staff' && (
                <button
                  onClick={() => setShowStaffUpdateForm(!showStaffUpdateForm)}
                  className="text-xs font-semibold text-[#00288e] hover:underline flex items-center gap-1"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  {showStaffUpdateForm ? 'Close' : 'Post Ops Note'}
                </button>
              )}
            </div>

            {/* Staff Post Update Form */}
            {showStaffUpdateForm && (
              <form onSubmit={handlePostStaffUpdate} className="mb-6 p-4 bg-[#f4f2fc] rounded-lg border border-[#c4c5d5] space-y-3">
                <p className="text-xs font-bold text-[#1a1b22]">Post Official Operational Status Note</p>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={newStatusSelect}
                    onChange={(e) => setNewStatusSelect(e.target.value)}
                    className="border border-[#c4c5d5] rounded p-1.5 text-xs text-[#1a1b22] bg-white"
                  >
                    <option value="In Progress">Status: In Progress</option>
                    <option value="Assigned">Status: Assigned</option>
                    <option value="Resolved">Status: Resolved</option>
                  </select>
                </div>
                <textarea
                  value={newStaffNote}
                  onChange={(e) => setNewStaffNote(e.target.value)}
                  placeholder="e.g., Road crew completed asphalt leveling. Inspection passed."
                  rows={2}
                  className="w-full border border-[#c4c5d5] rounded p-2 text-xs text-[#1a1b22] bg-white"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#00288e] text-white text-xs font-semibold rounded hover:bg-[#1e40af] flex items-center gap-1"
                >
                  <Send className="w-3 h-3" /> Post Update
                </button>
              </form>
            )}

            {/* Timeline Steps */}
            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-[#c4c5d5]">
              {issue.timeline.map((event, idx) => (
                <div key={event.id || idx} className="relative">
                  {/* Step Icon */}
                  <span className={`absolute -left-6 bg-white border w-5 h-5 rounded-full flex items-center justify-center z-10 top-0.5 ${
                    event.isCurrent
                      ? 'border-[#00288e] ring-2 ring-[#dde1ff]'
                      : 'border-[#c4c5d5]'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${
                      event.isCurrent ? 'bg-[#00288e]' : 'bg-[#757684]'
                    }`}></span>
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className={`text-xs font-bold ${event.isCurrent ? 'text-[#00288e]' : 'text-[#1a1b22]'}`}>
                        {event.title}
                      </p>
                      <span className="text-[11px] font-mono text-[#757684]">{event.timestamp}</span>
                    </div>

                    {event.notes && (
                      <p className="text-xs text-[#444653] mt-1 bg-[#f4f2fc]/70 p-2 rounded-lg border border-[#eeedf7] leading-relaxed">
                        {event.notes}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Department Footer */}
          {issue.assignedDepartment && (
            <div className="mt-6 pt-3 border-t border-[#eeedf7] flex items-center justify-between text-xs text-[#444653]">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#006a61]" />
                {issue.assignedDepartment}
              </span>
              {issue.eta && <span className="font-mono text-[#00288e]">{issue.eta}</span>}
            </div>
          )}
        </div>

      </div>

      {/* Lightbox Modal */}
      <PhotoLightboxModal
        isOpen={lightboxOpen}
        images={issue.images}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
        title={issue.id}
      />

    </div>
  );
};
