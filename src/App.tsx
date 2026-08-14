import React, { useState } from 'react';
import { ActiveScreen, CivicIssue } from './types';
import { INITIAL_ISSUES } from './data/mockData';
import { TopNavBar } from './components/TopNavBar';
import { LandingView } from './components/LandingView';
import { CitizenDashboardView } from './components/CitizenDashboardView';
import { MunicipalOpsView } from './components/MunicipalOpsView';
import { IssueDetailView } from './components/IssueDetailView';
import { ReportWizardView } from './components/ReportWizardView';
import { IssuesListView } from './components/IssuesListView';
import { HeatmapsView } from './components/HeatmapsView';
import { DepartmentsView } from './components/DepartmentsView';
import { SettingsView } from './components/SettingsView';

export function App() {
  const [currentScreen, setCurrentScreen] = useState<ActiveScreen>('landing');
  const [userRole, setUserRole] = useState<'citizen' | 'staff'>('citizen');
  const [issues, setIssues] = useState<CivicIssue[]>(INITIAL_ISSUES);
  const [selectedIssueId, setSelectedIssueId] = useState<string>('CC-10482');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleToggleRole = () => {
    if (userRole === 'citizen') {
      setUserRole('staff');
      setCurrentScreen('municipal-ops');
      showToast('Switched to Municipal Operations Staff View');
    } else {
      setUserRole('citizen');
      setCurrentScreen('citizen-dashboard');
      showToast('Switched to Citizen Reporting View (Keerthana)');
    }
  };

  const handleSelectIssue = (issueId: string) => {
    setSelectedIssueId(issueId);
    setCurrentScreen('issue-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAffected = (issueId: string) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => {
        if (issue.id === issueId) {
          const isNowVoted = !issue.hasVotedAffected;
          const updatedCount = isNowVoted ? issue.affectedCount + 1 : Math.max(1, issue.affectedCount - 1);
          showToast(isNowVoted ? 'Marked as affected. Community count updated!' : 'Removed affected vote.');
          return {
            ...issue,
            hasVotedAffected: isNowVoted,
            affectedCount: updatedCount
          };
        }
        return issue;
      })
    );
  };

  const handleToggleSubscribe = (issueId: string) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => {
        if (issue.id === issueId) {
          const isNowSubscribed = !issue.isSubscribed;
          showToast(isNowSubscribed ? 'Subscribed to real-time SMS & email status updates!' : 'Unsubscribed from updates.');
          return {
            ...issue,
            isSubscribed: isNowSubscribed
          };
        }
        return issue;
      })
    );
  };

  const handleAddTimelineUpdate = (issueId: string, text: string, newStatus?: string) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => {
        if (issue.id === issueId) {
          const updatedStatus = (newStatus || issue.status) as any;
          const newEvent = {
            id: `t-${Date.now()}`,
            status: updatedStatus,
            title: `Ops Update: ${updatedStatus}`,
            timestamp: 'Just now',
            notes: text,
            isCurrent: true
          };

          const oldTimeline = issue.timeline.map(e => ({ ...e, isCurrent: false }));
          showToast(`Operational update logged for ${issue.id}`);

          return {
            ...issue,
            status: updatedStatus,
            timeline: [newEvent, ...oldTimeline]
          };
        }
        return issue;
      })
    );
  };

  const handleAssignIssue = (issueId: string, department: string) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => {
        if (issue.id === issueId) {
          showToast(`Assigned ${issueId} to ${department}`);
          return {
            ...issue,
            status: 'Assigned',
            assignedDepartment: department
          };
        }
        return issue;
      })
    );
  };

  const handleSubmitNewIssue = (newIssue: CivicIssue) => {
    setIssues(prev => [newIssue, ...prev]);
    setSelectedIssueId(newIssue.id);
    showToast(`Issue ${newIssue.id} submitted and logged!`);
  };

  const currentIssue = issues.find(i => i.id === selectedIssueId) || issues[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8ff] text-[#1a1b22] font-sans antialiased">
      
      {/* Top Global Navigation (except when in fullscreen Report Wizard mode) */}
      {currentScreen !== 'report-wizard' && (
        <TopNavBar
          currentScreen={currentScreen}
          onNavigate={(screen) => {
            setCurrentScreen(screen);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          userRole={userRole}
          onToggleRole={handleToggleRole}
        />
      )}

      {/* Dynamic Screen View Controller */}
      <main className="flex-1 flex flex-col">
        {currentScreen === 'landing' && (
          <LandingView
            onNavigate={setCurrentScreen}
            onSelectIssue={handleSelectIssue}
            issues={issues}
          />
        )}

        {currentScreen === 'citizen-dashboard' && (
          <CitizenDashboardView
            onNavigate={setCurrentScreen}
            onSelectIssue={handleSelectIssue}
            issues={issues}
          />
        )}

        {currentScreen === 'municipal-ops' && (
          <MunicipalOpsView
            onNavigate={setCurrentScreen}
            onSelectIssue={handleSelectIssue}
            issues={issues}
            onAssignIssue={handleAssignIssue}
          />
        )}

        {currentScreen === 'issue-detail' && (
          <IssueDetailView
            issue={currentIssue}
            onBack={() => setCurrentScreen(userRole === 'staff' ? 'municipal-ops' : 'citizen-dashboard')}
            onNavigate={setCurrentScreen}
            onToggleAffected={handleToggleAffected}
            onToggleSubscribe={handleToggleSubscribe}
            onAddTimelineUpdate={handleAddTimelineUpdate}
            userRole={userRole}
          />
        )}

        {currentScreen === 'report-wizard' && (
          <ReportWizardView
            onClose={() => setCurrentScreen('citizen-dashboard')}
            onSubmitIssue={handleSubmitNewIssue}
            onNavigate={setCurrentScreen}
          />
        )}

        {currentScreen === 'issues-list' && (
          <IssuesListView
            issues={issues}
            onSelectIssue={handleSelectIssue}
            onNavigate={setCurrentScreen}
          />
        )}

        {currentScreen === 'heatmaps' && (
          <HeatmapsView
            onNavigate={setCurrentScreen}
            onSelectIssue={handleSelectIssue}
            issues={issues}
          />
        )}

        {currentScreen === 'departments' && (
          <DepartmentsView
            onNavigate={setCurrentScreen}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsView
            onNavigate={setCurrentScreen}
            userRole={userRole}
            onToggleRole={handleToggleRole}
          />
        )}
      </main>

      {/* Floating Global Toast Notification */}
      {toastMessage && (
        <div 
          id="app-toast-notification"
          className="fixed bottom-6 right-6 z-50 bg-[#1a1b22] text-white px-4 py-3 rounded-xl shadow-2xl border border-white/10 text-xs font-semibold flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}

export default App;
