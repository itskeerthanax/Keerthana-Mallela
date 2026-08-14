export type IssueStatus = 'Under Review' | 'Verified' | 'Assigned' | 'In Progress' | 'Resolved';
export type IssueSeverity = 'Low' | 'Medium' | 'High' | 'Critical';
export type IssueCategory = 
  | 'Road & Infrastructure'
  | 'Street Lighting'
  | 'Sanitation & Waste'
  | 'Water & Utilities'
  | 'Parks & Public Spaces'
  | 'Traffic & Signals';

export interface TimelineEvent {
  id: string;
  status: string;
  title: string;
  timestamp: string;
  notes?: string;
  actor?: string;
  isCurrent?: boolean;
}

export interface CivicIssue {
  id: string; // e.g. "CC-10482"
  title: string;
  category: IssueCategory;
  description: string;
  status: IssueStatus;
  severity: IssueSeverity;
  reportedDate: string;
  reportedTime: string;
  reportedBy: {
    name: string;
    avatar?: string;
    initials: string;
  };
  location: {
    address: string;
    secondaryAddress?: string;
    city: string;
    state: string;
    zip: string;
    lat: number;
    lng: number;
    coordinatesText?: string;
  };
  images: string[];
  affectedCount: number;
  hasVotedAffected?: boolean;
  isSubscribed?: boolean;
  assignedDepartment?: string;
  assignedWorker?: string;
  timeline: TimelineEvent[];
  eta?: string;
}

export type ActiveScreen = 'landing' | 'citizen-dashboard' | 'municipal-ops' | 'issue-detail' | 'report-wizard' | 'issues-list' | 'heatmaps' | 'departments' | 'settings';
