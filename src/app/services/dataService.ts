import { supabase } from './supabaseClient';
import type { Initiative, Buoy, Breaker, WaveEvent } from '../types';

// Pure function to calculate confidence score based on the data points from spec
export function calculateConfidence(initiative: Omit<Initiative, 'confidence' | 'confidenceTrend'>): {
  score: number;
  breakdown: string[];
} {
  let score = 100; // Baseline starting score
  const breakdown: string[] = [];

  const jira = initiative.jiraSignals;
  const teams = initiative.teamsSignals || [];
  const sp = initiative.sharepointSignals;

  // 1. Blocker on critical epic
  if (jira?.blockedFlag) {
    score -= 10;
    breakdown.push('Active blocker on Jira epic: -10');
    
    // Blocker age > 7 days
    if (jira.blockerAgeDays > 7) {
      score -= 5;
      breakdown.push('Blocker age > 7 days: -5');
    }
  }

  // 2. No progress >= 10 days
  if (jira && jira.noProgressDays >= 10) {
    score -= 8;
    breakdown.push(`No progress on Jira issue for ${jira.noProgressDays} days: -8`);
  }

  // 3. Scope churn >= 3 changes in 14 days
  if (jira && jira.scopeChangeCount14d >= 3) {
    score -= 6;
    breakdown.push(`Jira scope churn (${jira.scopeChangeCount14d} changes in 14d): -6`);
  }

  // 4. Milestone slip
  const baselineEnd = new Date(initiative.timeline.baselineEnd);
  const forecastEnd = new Date(initiative.timeline.forecastEnd);
  const slipMs = forecastEnd.getTime() - baselineEnd.getTime();
  const slipDays = Math.max(0, Math.ceil(slipMs / (1000 * 60 * 60 * 24)));

  if (slipDays > 7) {
    score -= 10;
    breakdown.push(`Milestone slip > 7 days (${slipDays} days): -10`);
    if (slipDays > 14) {
      score -= 8;
      breakdown.push(`Milestone slip > 14 days (${slipDays} days): -8`);
    }
  }

  // 5. Action items overdue >= 2
  let overdueActionsCount = 0;
  teams.forEach(m => {
    if (m.actionItems) {
      m.actionItems.forEach(item => {
        if (item.overdue) overdueActionsCount++;
      });
    }
  });

  if (overdueActionsCount >= 2) {
    score -= 8;
    breakdown.push(`Teams action items overdue (${overdueActionsCount} items): -8`);
  }

  // 6. Evidence coverage ratio (SharePoint)
  if (sp) {
    const coverage = sp.evidenceCoverageRatio;
    if (coverage < 40) {
      score -= 10;
      breakdown.push(`SharePoint evidence coverage < 40% (${coverage}%): -10`);
    } else if (coverage >= 40 && coverage <= 70) {
      score -= 5;
      breakdown.push(`SharePoint evidence coverage 40-70% (${coverage}%): -5`);
    } else if (coverage > 80) {
      score += 3;
      breakdown.push(`SharePoint evidence coverage > 80% (${coverage}%): +3`);
    }
  }

  // Bound the score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  return { score, breakdown };
}

// Fetch all initiatives and calculate their status/confidence from live Supabase data
export async function getLiveInitiatives(): Promise<Initiative[]> {
  try {
    // 1. Fetch Aha Initiatives
    const { data: ahaData, error: ahaError } = await supabase
      .from('aha_initiatives')
      .select('*');

    if (ahaError) throw ahaError;
    if (!ahaData) return [];

    // 2. Fetch Jira signals
    const { data: jiraData, error: jiraError } = await supabase
      .from('jira_signals')
      .select('*');
      
    if (jiraError) console.error('Error loading Jira signals:', jiraError);

    // 3. Fetch Teams signals
    const { data: teamsData, error: teamsError } = await supabase
      .from('teams_signals')
      .select('*');
      
    if (teamsError) console.error('Error loading Teams signals:', teamsError);

    // 4. Fetch SharePoint signals
    const { data: spData, error: spError } = await supabase
      .from('sharepoint_signals')
      .select('*');
      
    if (spError) console.error('Error loading SharePoint signals:', spError);

    // Map rows into TS model
    return ahaData.map(row => {
      const initId = row.initiative_id;

      // Find matching Jira signals
      const jiraRow = jiraData?.find(j => j.initiative_id === initId);
      const jiraSignals = jiraRow ? {
        issueKey: jiraRow.issue_key,
        status: jiraRow.status,
        statusCategory: jiraRow.status_category,
        blockedFlag: jiraRow.blocked_flag,
        blockerAgeDays: jiraRow.blocker_age_days,
        dueDate: jiraRow.due_date,
        dateSlipDays: jiraRow.date_slip_days,
        scopeChangeCount14d: jiraRow.scope_change_count_14d,
        noProgressDays: jiraRow.no_progress_days,
        velocityTrend: jiraRow.velocity_trend || 'stable'
      } : undefined;

      // Find matching Teams signals
      const teamsRows = teamsData?.filter(t => t.initiative_id === initId) || [];
      const teamsSignals = teamsRows.map(t => ({
        meetingId: t.meeting_id,
        title: t.title,
        meetingTime: t.meeting_time,
        decisions: t.decisions || [],
        actionItems: t.action_items || [],
        riskMentions: t.risk_mentions || []
      }));

      // Find matching SharePoint signals
      const spRow = spData?.find(s => s.initiative_id === initId);
      const sharepointSignals = spRow ? {
        evidenceCoverageRatio: Number(spRow.evidence_coverage_ratio),
        evidenceFreshnessDays: spRow.evidence_freshness_days,
        evidenceWeight: spRow.evidence_weight,
        evidenceLinks: spRow.evidence_links || []
      } : undefined;

      const sources: ('Aha' | 'Jira' | 'Teams' | 'Evidence')[] = ['Aha'];
      if (jiraSignals) sources.push('Jira');
      if (teamsSignals.length > 0) sources.push('Teams');
      if (sharepointSignals) sources.push('Evidence');

      // Draft the initial struct for confidence calc
      const partialInit: Omit<Initiative, 'confidence' | 'confidenceTrend'> = {
        id: row.initiative_id,
        name: row.initiative_name,
        capability: row.capability,
        box: row.box,
        owner: row.owner,
        status: (jiraSignals?.status || 'On track') as any, // Mapped status
        lastUpdate: row.target_date,
        sources,
        buoyCount: (jiraSignals?.blockedFlag ? 1 : 0) + (sharepointSignals && sharepointSignals.evidenceCoverageRatio < 40 ? 1 : 0),
        hasBreaker: false,
        hasPendingApproval: false,
        objective: row.objective || '',
        timeline: {
          baselineStart: row.baseline_start_date,
          baselineEnd: row.baseline_end_date,
          forecastEnd: row.forecast_end_date
        },
        integrationMap: row.integration_map || { jira: true, teams: true, sharepoint: true },
        jiraSignals,
        teamsSignals,
        sharepointSignals
      };

      // Calculate live confidence score
      const calcResult = calculateConfidence(partialInit);

      let trend: 'up' | 'down' | 'stable' = 'stable';
      if (jiraSignals && (jiraSignals.blockedFlag || jiraSignals.dateSlipDays > 7)) {
        trend = 'down';
      } else if (jiraSignals && jiraSignals.velocityTrend === 'up') {
        trend = 'up';
      }

      return {
        ...partialInit,
        confidence: calcResult.score,
        confidenceTrend: trend
      } as Initiative;
    });

  } catch (error) {
    console.error('Failed to get live initiatives from Supabase:', error);
    return [];
  }
}

export function getLiveBuoys(initiativesList: Initiative[]): Buoy[] {
  const buoysList: Buoy[] = [];
  let buoyIdCounter = 1;

  initiativesList.forEach(init => {
    const jira = init.jiraSignals;
    const teams = init.teamsSignals || [];
    const sp = init.sharepointSignals;

    // 1. Blocker Buoy
    if (jira?.blockedFlag) {
      buoysList.push({
        id: `BUY-00${buoyIdCounter++}`,
        initiativeId: init.id,
        initiativeName: init.name,
        type: 'Blocker',
        severity: jira.blockerAgeDays > 7 ? 'Critical' : 'High',
        source: 'Jira',
        reason: `Active blocker on Jira epic: ${jira.issueKey || 'Unknown'} (Age: ${jira.blockerAgeDays} days)`,
        recommendedAction: 'Schedule technical deep-dive with tech lead and partner team',
        ageInDays: jira.blockerAgeDays,
        status: 'Open',
        owner: init.owner
      });
    }

    // 2. Milestone Slip Buoy
    const baselineEnd = new Date(init.timeline.baselineEnd);
    const forecastEnd = new Date(init.timeline.forecastEnd);
    const slipMs = forecastEnd.getTime() - baselineEnd.getTime();
    const slipDays = Math.max(0, Math.ceil(slipMs / (1000 * 60 * 60 * 24)));
    if (slipDays > 7) {
      buoysList.push({
        id: `BUY-00${buoyIdCounter++}`,
        initiativeId: init.id,
        initiativeName: init.name,
        type: 'Milestone slip',
        severity: slipDays > 14 ? 'Critical' : 'High',
        source: 'Aha',
        reason: `Milestone forecast completion delayed by ${slipDays} days compared to baseline`,
        recommendedAction: 'Trigger baseline reset review (Breaker) to align stakeholder expectations',
        ageInDays: slipDays,
        status: 'Open',
        owner: init.owner
      });
    }

    // 3. Evidence Gap Buoy
    if (sp && sp.evidenceCoverageRatio < 40) {
      buoysList.push({
        id: `BUY-00${buoyIdCounter++}`,
        initiativeId: init.id,
        initiativeName: init.name,
        type: 'Evidence gap',
        severity: 'High',
        source: 'Evidence',
        reason: `Missing critical compliance evidence links. Current coverage is ${sp.evidenceCoverageRatio}%`,
        recommendedAction: 'Request compliance and tech lead to upload required documents to SharePoint',
        ageInDays: sp.evidenceFreshnessDays,
        status: 'Open',
        owner: init.owner
      });
    }

    // 4. Action Overdue Buoy
    let overdueCount = 0;
    teams.forEach(m => {
      m.actionItems?.forEach(item => {
        if (item.overdue) overdueCount++;
      });
    });

    if (overdueCount >= 2) {
      buoysList.push({
        id: `BUY-00${buoyIdCounter++}`,
        initiativeId: init.id,
        initiativeName: init.name,
        type: 'Action overdue',
        severity: 'Medium',
        source: 'Teams',
        reason: `${overdueCount} critical action items from Teams meeting transcripts are overdue`,
        recommendedAction: 'Send automated Teams nudge to owners to complete tasks',
        ageInDays: 4,
        status: 'Open',
        owner: init.owner
      });
    }
  });

  return buoysList;
}

export function getLiveBreakers(initiativesList: Initiative[]): Breaker[] {
  const breakersList: Breaker[] = [];
  let breakerIdCounter = 1;

  initiativesList.forEach(init => {
    const jira = init.jiraSignals;
    
    // Create baseline reset breaker if slip is high
    const baselineEnd = new Date(init.timeline.baselineEnd);
    const forecastEnd = new Date(init.timeline.forecastEnd);
    const slipMs = forecastEnd.getTime() - baselineEnd.getTime();
    const slipDays = Math.max(0, Math.ceil(slipMs / (1000 * 60 * 60 * 24)));

    if (slipDays > 14) {
      breakersList.push({
        id: `BRK-00${breakerIdCounter++}`,
        initiativeId: init.id,
        initiativeName: init.name,
        decisionQuestion: `Approve timeline extension of ${slipDays} days for "${init.name}"?`,
        options: [
          'Reset baseline to current forecast date',
          'Maintain original baseline and accept delayed status',
          'Reduce project scope to meet baseline end date',
          'Cancel/Pause initiative'
        ],
        impactSummary: `Timeline delay is ${slipDays} days. Resetting baseline will restore "On track" status but requires formal sponsor review.`,
        evidenceLinks: init.sharepointSignals?.evidenceLinks || [],
        status: 'Recommended',
        requestedBy: init.owner,
        requestedDate: new Date().toISOString().split('T')[0]
      });
    }
  });

  return breakersList;
}

