export type UserRole = 'PMO' | 'Owner' | 'Leadership';

export type Capability = 'EMS' | 'ECO AI' | 'Omni AI' | 'DAAI';

export type Box = 'BOX 1 Internal Transformation' | 'BOX 2 Client Automation' | 'BOX 3 AI-Enabled Workflows' | 'BOX 4 Pharma OS 2.0';

export type Status = 'Not started' | 'On track' | 'At risk' | 'Delayed' | 'Escalated' | 'Completed';

export type Source = 'Aha' | 'Jira' | 'Teams' | 'Evidence' | 'PMO Manual' | 'Kickoff Deck';

export type TruthState = 'Computed' | 'Proposed' | 'Approved' | 'Overridden';

export type BuoySeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export type BuoyType = 'Milestone slip' | 'Confidence drop' | 'Blocker' | 'Evidence gap' | 'Reporting gap' | 'Action overdue';

export interface Initiative {
  id: string;
  name: string;
  capability: Capability;
  box: Box;
  owner: string;
  status: Status;
  confidence: number;
  confidenceTrend: 'up' | 'down' | 'stable';
  lastUpdate: string;
  sources: Source[];
  buoyCount: number;
  hasBreaker: boolean;
  hasPendingApproval: boolean;
  objective: string;
  timeline: {
    baselineStart: string;
    baselineEnd: string;
    forecastEnd: string;
  };
  integrationMap?: {
    jira: boolean;
    teams: boolean;
    sharepoint: boolean;
  };
  jiraSignals?: {
    issueKey: string;
    status: string;
    statusCategory: string;
    blockedFlag: boolean;
    blockerAgeDays: number;
    dueDate: string;
    dateSlipDays: number;
    scopeChangeCount14d: number;
    noProgressDays: number;
    velocityTrend: 'up' | 'down' | 'stable';
  };
  teamsSignals?: {
    meetingId: string;
    title: string;
    meetingTime: string;
    decisions: Array<{ text: string; owner: string }>;
    actionItems: Array<{ task: string; overdue: boolean }>;
    riskMentions: Array<{ text: string; severity: string }>;
  }[];
  sharepointSignals?: {
    evidenceCoverageRatio: number;
    evidenceFreshnessDays: number;
    evidenceWeight: string;
    evidenceLinks: string[];
  };
}

export interface Buoy {
  id: string;
  initiativeId: string;
  initiativeName: string;
  type: BuoyType;
  severity: BuoySeverity;
  source: Source;
  reason: string;
  recommendedAction: string;
  ageInDays: number;
  status: 'Open' | 'Acknowledged' | 'Resolved';
  owner: string;
}

export interface Breaker {
  id: string;
  initiativeId: string;
  initiativeName: string;
  decisionQuestion: string;
  options: string[];
  impactSummary: string;
  evidenceLinks: string[];
  status: 'Recommended' | 'Approved' | 'Resolved';
  requestedBy: string;
  requestedDate: string;
}

export interface WaveEvent {
  id: string;
  initiativeId: string;
  type: 'Aha update' | 'Jira delta' | 'Teams decision' | 'Evidence link' | 'Manual entry' | 'Approval' | 'Proposal';
  timestamp: string;
  source: Source;
  description: string;
  link?: string;
}

export interface ConfirmCorrectTask {
  id: string;
  initiativeId: string;
  initiativeName: string;
  taskType: 'milestone' | 'blocker' | 'confidence' | 'status';
  question: string;
  proposedValue: string;
  citation: string;
  status: 'Pending' | 'Confirmed' | 'Corrected' | 'Rejected';
}

export interface FoamInsight {
  type: 'summary' | 'flag' | 'action' | 'why';
  title: string;
  description: string;
  relatedInitiatives?: string[];
}
