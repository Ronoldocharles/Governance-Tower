import type { Initiative, Buoy, Breaker, WaveEvent, ConfirmCorrectTask, FoamInsight } from './types';

export const initiatives: Initiative[] = [
  {
    id: 'INI-001',
    name: 'Medical Content AI Assistant',
    capability: 'ECO AI',
    box: 'BOX 3 AI-Enabled Workflows',
    owner: 'Sarah Chen',
    status: 'On track',
    confidence: 85,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 1,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Deploy AI-powered medical writing assistant to reduce content creation time by 40%',
    timeline: {
      baselineStart: '2026-01-15',
      baselineEnd: '2026-06-30',
      forecastEnd: '2026-06-30'
    }
  },
  {
    id: 'INI-002',
    name: 'Clinical Trial Optimization Platform',
    capability: 'DAAI',
    box: 'BOX 2 Client Automation',
    owner: 'Michael Rodriguez',
    status: 'At risk',
    confidence: 62,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-13',
    sources: ['Aha', 'Jira', 'Teams'],
    buoyCount: 4,
    hasBreaker: true,
    hasPendingApproval: true,
    objective: 'Build predictive analytics platform for clinical trial patient recruitment optimization',
    timeline: {
      baselineStart: '2025-11-01',
      baselineEnd: '2026-05-15',
      forecastEnd: '2026-07-01'
    }
  },
  {
    id: 'INI-003',
    name: 'Omnichannel Engagement Hub',
    capability: 'Omni AI',
    box: 'BOX 2 Client Automation',
    owner: 'Priya Patel',
    status: 'On track',
    confidence: 78,
    confidenceTrend: 'up',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 0,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Unified platform for HCP engagement across digital and traditional channels',
    timeline: {
      baselineStart: '2026-02-01',
      baselineEnd: '2026-08-15',
      forecastEnd: '2026-08-15'
    }
  },
  {
    id: 'INI-004',
    name: 'EMS NextGen Dashboard',
    capability: 'EMS',
    box: 'BOX 1 Internal Transformation',
    owner: 'James Wilson',
    status: 'Delayed',
    confidence: 48,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-10',
    sources: ['Jira', 'PMO Manual'],
    buoyCount: 6,
    hasBreaker: true,
    hasPendingApproval: false,
    objective: 'Modernize enterprise management system with real-time analytics and AI insights',
    timeline: {
      baselineStart: '2025-09-01',
      baselineEnd: '2026-03-31',
      forecastEnd: '2026-06-30'
    }
  },
  {
    id: 'INI-005',
    name: 'Regulatory Intelligence AI',
    capability: 'ECO AI',
    box: 'BOX 3 AI-Enabled Workflows',
    owner: 'Dr. Lisa Thompson',
    status: 'On track',
    confidence: 82,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 2,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'AI system to monitor and interpret global regulatory changes for pharma compliance',
    timeline: {
      baselineStart: '2026-01-10',
      baselineEnd: '2026-07-31',
      forecastEnd: '2026-07-31'
    }
  },
  {
    id: 'INI-006',
    name: 'Patient Adherence Predictor',
    capability: 'DAAI',
    box: 'BOX 2 Client Automation',
    owner: 'Ahmed Hassan',
    status: 'At risk',
    confidence: 58,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-12',
    sources: ['Kickoff Deck', 'Teams', 'Evidence'],
    buoyCount: 3,
    hasBreaker: false,
    hasPendingApproval: true,
    objective: 'ML model to predict patient adherence and trigger personalized intervention strategies',
    timeline: {
      baselineStart: '2026-03-01',
      baselineEnd: '2026-09-15',
      forecastEnd: '2026-10-01'
    }
  },
  {
    id: 'INI-007',
    name: 'Pharma OS Data Layer',
    capability: 'EMS',
    box: 'BOX 4 Pharma OS 2.0',
    owner: 'Rachel Kim',
    status: 'On track',
    confidence: 88,
    confidenceTrend: 'up',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 0,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Foundation data architecture for next-generation Pharma OS platform',
    timeline: {
      baselineStart: '2025-12-01',
      baselineEnd: '2026-06-30',
      forecastEnd: '2026-06-30'
    }
  },
  {
    id: 'INI-008',
    name: 'Scientific Exchange AI Coach',
    capability: 'Omni AI',
    box: 'BOX 3 AI-Enabled Workflows',
    owner: 'Dr. Robert Martinez',
    status: 'Not started',
    confidence: 65,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-08',
    sources: ['PMO Manual', 'Kickoff Deck'],
    buoyCount: 1,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'AI coaching tool for medical science liaisons conducting scientific exchanges with HCPs',
    timeline: {
      baselineStart: '2026-05-20',
      baselineEnd: '2026-11-30',
      forecastEnd: '2026-11-30'
    }
  },
  {
    id: 'INI-009',
    name: 'Market Access Intelligence Hub',
    capability: 'DAAI',
    box: 'BOX 2 Client Automation',
    owner: 'Elena Volkov',
    status: 'At risk',
    confidence: 55,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-13',
    sources: ['Aha', 'Jira', 'Teams'],
    buoyCount: 5,
    hasBreaker: false,
    hasPendingApproval: true,
    objective: 'Centralized platform for payer landscape analysis and market access strategy optimization',
    timeline: {
      baselineStart: '2026-02-15',
      baselineEnd: '2026-08-31',
      forecastEnd: '2026-09-30'
    }
  },
  {
    id: 'INI-010',
    name: 'Connected Care Platform',
    capability: 'Omni AI',
    box: 'BOX 4 Pharma OS 2.0',
    owner: 'Tom Anderson',
    status: 'On track',
    confidence: 75,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 1,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Integrated patient-provider-pharma communication platform with AI-driven insights',
    timeline: {
      baselineStart: '2026-01-05',
      baselineEnd: '2026-07-15',
      forecastEnd: '2026-07-15'
    }
  },
  {
    id: 'INI-011',
    name: 'Real-World Evidence Synthesizer',
    capability: 'ECO AI',
    box: 'BOX 3 AI-Enabled Workflows',
    owner: 'Dr. Samantha Lee',
    status: 'On track',
    confidence: 80,
    confidenceTrend: 'up',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 0,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'AI tool to synthesize and analyze real-world evidence from diverse healthcare data sources',
    timeline: {
      baselineStart: '2026-03-01',
      baselineEnd: '2026-09-30',
      forecastEnd: '2026-09-30'
    }
  },
  {
    id: 'INI-012',
    name: 'Supply Chain Visibility System',
    capability: 'EMS',
    box: 'BOX 1 Internal Transformation',
    owner: 'Marcus Johnson',
    status: 'At risk',
    confidence: 60,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-11',
    sources: ['Jira', 'Teams'],
    buoyCount: 3,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'End-to-end visibility and predictive analytics for pharmaceutical supply chain operations',
    timeline: {
      baselineStart: '2025-10-01',
      baselineEnd: '2026-05-31',
      forecastEnd: '2026-07-15'
    }
  },
  {
    id: 'INI-013',
    name: 'HCP Segmentation Engine',
    capability: 'DAAI',
    box: 'BOX 2 Client Automation',
    owner: 'Jennifer Wu',
    status: 'On track',
    confidence: 83,
    confidenceTrend: 'up',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 0,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Advanced ML-based HCP segmentation for personalized engagement strategies',
    timeline: {
      baselineStart: '2026-02-01',
      baselineEnd: '2026-07-31',
      forecastEnd: '2026-07-31'
    }
  },
  {
    id: 'INI-014',
    name: 'Digital Therapeutics Integration',
    capability: 'Omni AI',
    box: 'BOX 4 Pharma OS 2.0',
    owner: 'Dr. Kevin Park',
    status: 'Delayed',
    confidence: 52,
    confidenceTrend: 'down',
    lastUpdate: '2026-05-09',
    sources: ['Kickoff Deck', 'PMO Manual'],
    buoyCount: 4,
    hasBreaker: true,
    hasPendingApproval: true,
    objective: 'Framework for integrating digital therapeutics with traditional pharma products',
    timeline: {
      baselineStart: '2025-11-15',
      baselineEnd: '2026-04-30',
      forecastEnd: '2026-06-15'
    }
  },
  {
    id: 'INI-015',
    name: 'Adverse Event Signal Detection',
    capability: 'ECO AI',
    box: 'BOX 3 AI-Enabled Workflows',
    owner: 'Dr. Maria Gonzalez',
    status: 'On track',
    confidence: 77,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams', 'Evidence'],
    buoyCount: 1,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'AI-powered early warning system for adverse event signal detection across data sources',
    timeline: {
      baselineStart: '2026-01-20',
      baselineEnd: '2026-08-15',
      forecastEnd: '2026-08-15'
    }
  },
  {
    id: 'INI-016',
    name: 'Collaborative Research Network',
    capability: 'EMS',
    box: 'BOX 4 Pharma OS 2.0',
    owner: 'Alex Turner',
    status: 'On track',
    confidence: 72,
    confidenceTrend: 'stable',
    lastUpdate: '2026-05-14',
    sources: ['Aha', 'Jira', 'Teams'],
    buoyCount: 2,
    hasBreaker: false,
    hasPendingApproval: false,
    objective: 'Platform enabling secure collaboration between internal teams and external research partners',
    timeline: {
      baselineStart: '2026-03-01',
      baselineEnd: '2026-10-31',
      forecastEnd: '2026-10-31'
    }
  }
];

export const buoys: Buoy[] = [
  {
    id: 'BUY-001',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    type: 'Milestone slip',
    severity: 'High',
    source: 'Jira',
    reason: 'Data integration milestone delayed 2 weeks due to API access issues',
    recommendedAction: 'Escalate API access request to vendor partnership team',
    ageInDays: 5,
    status: 'Open',
    owner: 'Michael Rodriguez'
  },
  {
    id: 'BUY-002',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    type: 'Confidence drop',
    severity: 'Critical',
    source: 'Teams',
    reason: 'Meeting transcript indicates technical blocker on ML model accuracy',
    recommendedAction: 'Schedule technical deep-dive with data science team',
    ageInDays: 3,
    status: 'Acknowledged',
    owner: 'Michael Rodriguez'
  },
  {
    id: 'BUY-003',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    type: 'Action overdue',
    severity: 'Medium',
    source: 'PMO Manual',
    reason: 'Regulatory review action item overdue by 4 days',
    recommendedAction: 'Send reminder to compliance team lead',
    ageInDays: 4,
    status: 'Open',
    owner: 'Michael Rodriguez'
  },
  {
    id: 'BUY-004',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    type: 'Evidence gap',
    severity: 'Medium',
    source: 'Evidence',
    reason: 'Missing updated architecture documentation for Q2',
    recommendedAction: 'Request tech lead to update architecture docs in SharePoint',
    ageInDays: 7,
    status: 'Open',
    owner: 'Michael Rodriguez'
  },
  {
    id: 'BUY-005',
    initiativeId: 'INI-004',
    initiativeName: 'EMS NextGen Dashboard',
    type: 'Milestone slip',
    severity: 'Critical',
    source: 'Jira',
    reason: 'Phase 1 completion delayed 6 weeks',
    recommendedAction: 'Baseline reset recommended - trigger Breaker for approval',
    ageInDays: 12,
    status: 'Open',
    owner: 'James Wilson'
  },
  {
    id: 'BUY-006',
    initiativeId: 'INI-004',
    initiativeName: 'EMS NextGen Dashboard',
    type: 'Blocker',
    severity: 'High',
    source: 'Teams',
    reason: 'Resource constraint - 2 key engineers reassigned to production incident',
    recommendedAction: 'Request temporary contractors or adjust timeline',
    ageInDays: 8,
    status: 'Open',
    owner: 'James Wilson'
  },
  {
    id: 'BUY-007',
    initiativeId: 'INI-004',
    initiativeName: 'EMS NextGen Dashboard',
    type: 'Reporting gap',
    severity: 'Medium',
    source: 'PMO Manual',
    reason: 'No weekly tide update submitted for 2 consecutive weeks',
    recommendedAction: 'Send nudge to initiative owner',
    ageInDays: 14,
    status: 'Open',
    owner: 'James Wilson'
  },
  {
    id: 'BUY-008',
    initiativeId: 'INI-006',
    initiativeName: 'Patient Adherence Predictor',
    type: 'Evidence gap',
    severity: 'High',
    source: 'Evidence',
    reason: 'No evidence links for data privacy impact assessment',
    recommendedAction: 'Request privacy team review documentation',
    ageInDays: 6,
    status: 'Open',
    owner: 'Ahmed Hassan'
  },
  {
    id: 'BUY-009',
    initiativeId: 'INI-006',
    initiativeName: 'Patient Adherence Predictor',
    type: 'Milestone slip',
    severity: 'Medium',
    source: 'Kickoff Deck',
    reason: 'Model training milestone estimated 2 weeks behind baseline',
    recommendedAction: 'Confirm delay and update forecast',
    ageInDays: 4,
    status: 'Open',
    owner: 'Ahmed Hassan'
  },
  {
    id: 'BUY-010',
    initiativeId: 'INI-009',
    initiativeName: 'Market Access Intelligence Hub',
    type: 'Confidence drop',
    severity: 'High',
    source: 'Teams',
    reason: 'Stakeholder meeting revealed scope creep concerns',
    recommendedAction: 'Conduct scope review session with PMO and leadership',
    ageInDays: 2,
    status: 'Open',
    owner: 'Elena Volkov'
  }
];

export const breakers: Breaker[] = [
  {
    id: 'BRK-001',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    decisionQuestion: 'Approve 6-week timeline extension and additional $120K budget for enhanced data integration?',
    options: [
      'Approve extension with full budget increase',
      'Approve extension with reduced scope to stay on budget',
      'Reject - maintain original timeline and explore alternative solutions',
      'Escalate to executive steering committee'
    ],
    impactSummary: '6-week delay affects downstream dependencies. Budget increase required for premium API tier. Risk: Missing Q2 delivery commitment to client.',
    evidenceLinks: [
      'Teams meeting transcript 2026-05-10',
      'Vendor proposal document (SharePoint)',
      'Technical feasibility analysis (Confluence)'
    ],
    status: 'Recommended',
    requestedBy: 'Michael Rodriguez (Owner)',
    requestedDate: '2026-05-13'
  },
  {
    id: 'BRK-002',
    initiativeId: 'INI-004',
    initiativeName: 'EMS NextGen Dashboard',
    decisionQuestion: 'Reset baseline or maintain current forecast despite 3-month delay?',
    options: [
      'Reset baseline to new realistic date (Sep 30)',
      'Maintain baseline, mark as officially delayed',
      'Reduce scope to meet original timeline',
      'Cancel initiative'
    ],
    impactSummary: 'Current delay is 3 months. Maintaining baseline creates unrealistic expectations. Resetting preserves credibility but requires stakeholder communication.',
    evidenceLinks: [
      'Resource allocation analysis (Jira)',
      'Project retrospective notes (Teams)',
      'Risk register (SharePoint)'
    ],
    status: 'Approved',
    requestedBy: 'PMO',
    requestedDate: '2026-05-11'
  },
  {
    id: 'BRK-003',
    initiativeId: 'INI-014',
    initiativeName: 'Digital Therapeutics Integration',
    decisionQuestion: 'Proceed with current vendor or switch to alternative solution given compliance concerns?',
    options: [
      'Continue with current vendor - address compliance issues',
      'Switch to alternative vendor (causes 8-week delay)',
      'Build in-house solution (10-12 week delay, higher cost)',
      'Pause initiative pending compliance resolution'
    ],
    impactSummary: 'Current vendor has unresolved compliance questions around patient data handling. Switching vendors resets progress. In-house build provides control but requires significant resources.',
    evidenceLinks: [
      'Compliance team assessment (OneDrive)',
      'Vendor comparison matrix (SharePoint)',
      'Legal review memo (Confidential)'
    ],
    status: 'Recommended',
    requestedBy: 'Dr. Kevin Park (Owner)',
    requestedDate: '2026-05-09'
  }
];

export const waveEvents: WaveEvent[] = [
  {
    id: 'EVT-001',
    initiativeId: 'INI-002',
    type: 'Jira delta',
    timestamp: '2026-05-14T09:23:00Z',
    source: 'Jira',
    description: '3 story points moved from "In Progress" to "Blocked"',
    link: 'jira://project/CTO/epic/123'
  },
  {
    id: 'EVT-002',
    initiativeId: 'INI-002',
    type: 'Teams decision',
    timestamp: '2026-05-13T14:30:00Z',
    source: 'Teams',
    description: 'Decision: Request timeline extension from PMO',
    link: 'teams://channel/clinical-trial-opt/message/456'
  },
  {
    id: 'EVT-003',
    initiativeId: 'INI-002',
    type: 'Manual entry',
    timestamp: '2026-05-13T16:45:00Z',
    source: 'PMO Manual',
    description: 'PMO confirmed vendor engagement for API access escalation',
  },
  {
    id: 'EVT-004',
    initiativeId: 'INI-002',
    type: 'Proposal',
    timestamp: '2026-05-13T17:00:00Z',
    source: 'PMO Manual',
    description: 'Proposed confidence override from 58 to 62 pending issue resolution',
  }
];

export const confirmCorrectTasks: ConfirmCorrectTask[] = [
  {
    id: 'CCT-001',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    taskType: 'milestone',
    question: 'Confirm data integration milestone slip of 2 weeks',
    proposedValue: 'Milestone "Data Integration Complete" moved from May 15 to May 29',
    citation: 'Source: Jira epic CTO-123, updated 2026-05-14',
    status: 'Pending'
  },
  {
    id: 'CCT-002',
    initiativeId: 'INI-002',
    initiativeName: 'Clinical Trial Optimization Platform',
    taskType: 'confidence',
    question: 'Confirm confidence change from 68 to 62',
    proposedValue: 'Confidence score decreased 6 points due to technical blocker and milestone slip',
    citation: 'Drivers: blocker_age_days=3, milestone_slip_days=14, action_overdue_count=1',
    status: 'Pending'
  },
  {
    id: 'CCT-003',
    initiativeId: 'INI-006',
    initiativeName: 'Patient Adherence Predictor',
    taskType: 'blocker',
    question: 'Confirm privacy review is blocking progress',
    proposedValue: 'Privacy impact assessment pending, blocking model training phase',
    citation: 'Source: Teams meeting 2026-05-12, Evidence gap detected',
    status: 'Pending'
  },
  {
    id: 'CCT-004',
    initiativeId: 'INI-009',
    initiativeName: 'Market Access Intelligence Hub',
    taskType: 'status',
    question: 'Confirm status change from "On track" to "At risk"',
    proposedValue: 'Status: At risk (due to scope creep concerns from stakeholder meeting)',
    citation: 'Source: Teams transcript 2026-05-13, Confidence drop to 55',
    status: 'Pending'
  }
];

export const foamInsights: FoamInsight[] = [
  {
    type: 'summary',
    title: 'Portfolio Confidence Drift',
    description: '4 initiatives showed confidence drops this tide. Pattern: primarily integration and compliance-related blockers.',
    relatedInitiatives: ['INI-002', 'INI-004', 'INI-006', 'INI-009']
  },
  {
    type: 'flag',
    title: 'Evidence Gaps Increasing',
    description: 'Evidence link compliance dropped from 78% to 71% this tide. Highest gaps in DAAI capability initiatives.',
    relatedInitiatives: ['INI-002', 'INI-006', 'INI-009']
  },
  {
    type: 'action',
    title: 'Overdue Confirm/Correct Tasks',
    description: '6 initiatives have pending confirm/correct tasks over 3 days old. Recommend bulk nudge.',
    relatedInitiatives: ['INI-002', 'INI-004', 'INI-006', 'INI-009', 'INI-012', 'INI-014']
  },
  {
    type: 'why',
    title: 'Why Confidence Dropped (INI-002)',
    description: 'Top drivers: Milestone slip (+14 days weight -8pts), Active blocker (weight -6pts), Overdue action (weight -2pts). Total: -16pts from baseline 78.',
  }
];
