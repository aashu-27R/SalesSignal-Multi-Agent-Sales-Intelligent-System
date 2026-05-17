import { leads } from "./data/leads";
import type { SalesSignalState } from "./types";

export type DemoApiResponse = {
  company: string;
  lead: SalesSignalState["lead"];
  signals: NonNullable<SalesSignalState["signals"]>;
  bantScore: NonNullable<SalesSignalState["bantScore"]>;
  riskAssessment: NonNullable<SalesSignalState["riskAssessment"]>;
  outreach: NonNullable<SalesSignalState["outreach"]>;
};

export const demoResults: DemoApiResponse[] = [
  {
    company: "Notion",
    lead: leads[0],
    signals: {
      company: "Notion",
      industry: "SaaS",
      dealValue: 120000,
      stage: "Proposal",
      daysInStage: 30,
      lastActivityDays: 21,
      budget: "Confirmed",
      champion: "Identified",
      competitor: "Salesforce",
      keyNote: "Champion needs CFO approval and the Q2 deadline is approaching.",
    },
    bantScore: {
      budget: { score: 25, reason: "Budget is confirmed at $120k." },
      authority: {
        score: 15,
        reason: "A champion exists, but CFO approval is still missing.",
      },
      need: {
        score: 20,
        reason: "There is clear internal momentum and an active use case.",
      },
      timeline: {
        score: 15,
        reason: "Q2 timing is real, but inactivity adds uncertainty.",
      },
      total: 75,
      priority: "HIGH PRIORITY",
      reasoning:
        "Strong deal value and confirmed budget make this attractive, but executive approval and recent inactivity create real stall risk.",
    },
    riskAssessment: {
      risks: [
        {
          title: "Salesforce is actively in the deal",
          level: "CRITICAL",
          explanation: "A named competitor is already in the running during proposal stage.",
        },
        {
          title: "Deal momentum is fading",
          level: "HIGH",
          explanation: "There has been no activity for 21 days while the deal has sat in stage for a month.",
        },
        {
          title: "CFO approval is a bottleneck",
          level: "MEDIUM",
          explanation: "The internal champion cannot close the deal without finance leadership involvement.",
        },
      ],
      recommendedUrgency: "ACT THIS WEEK",
    },
    outreach: {
      subject: "Quick question before your Q2 deadline",
      body:
        "Hi [Champion],\n\nI know your team is pushing toward a Q2 decision, and it sounds like CFO approval is the remaining hurdle. Since Salesforce is also in the mix, I would love to show exactly where SalesSignal creates faster visibility into stalled opportunities and rep follow-up risk.\n\nWould Tuesday or Wednesday work for a quick 20-minute call?\n\n[Signature]",
    },
  },
  {
    company: "Figma",
    lead: leads[1],
    signals: {
      company: "Figma",
      industry: "Design SaaS",
      dealValue: 200000,
      stage: "Negotiation",
      daysInStage: 7,
      lastActivityDays: 2,
      budget: "Confirmed",
      champion: "Identified",
      competitor: null,
      keyNote: "Budget is approved and the buyer wants to close by the end of Q2.",
    },
    bantScore: {
      budget: { score: 25, reason: "Budget is fully approved." },
      authority: {
        score: 22,
        reason: "Champion is fully bought in and driving the process.",
      },
      need: {
        score: 22,
        reason: "The evaluation is positive and close-stage oriented.",
      },
      timeline: {
        score: 22,
        reason: "There is a clear end-of-Q2 close target with recent activity.",
      },
      total: 91,
      priority: "HIGH PRIORITY",
      reasoning:
        "This is a late-stage, high-confidence opportunity with budget approval, no named competitor, and active buying intent.",
    },
    riskAssessment: {
      risks: [
        {
          title: "Late-stage slippage could push the close date",
          level: "MEDIUM",
          explanation: "Even strong negotiation-stage deals can stall if procurement steps expand.",
        },
        {
          title: "Single-threaded champion risk",
          level: "LOW",
          explanation: "The champion is strong, but broader stakeholder mapping is still worth validating.",
        },
      ],
      recommendedUrgency: "STAY CLOSE THIS WEEK",
    },
    outreach: {
      subject: "Ready to help you close by end of Q2",
      body:
        "Hi [Champion],\n\nIt sounds like the process is moving in a strong direction and that budget is already approved. Since your team wants to close by the end of Q2, I can help keep momentum high and make sure the final steps stay simple.\n\nWould it be helpful to lock a short working session this week to map the cleanest path to signature?\n\n[Signature]",
    },
  },
  {
    company: "Rippling",
    lead: leads[2],
    signals: {
      company: "Rippling",
      industry: "HR SaaS",
      dealValue: 80000,
      stage: "Demo",
      daysInStage: 45,
      lastActivityDays: 30,
      budget: "Unconfirmed",
      champion: "Not identified",
      competitor: "HubSpot",
      keyNote: "The deal went cold after the demo and HubSpot already has a pilot running.",
    },
    bantScore: {
      budget: { score: 5, reason: "Budget has not been confirmed." },
      authority: {
        score: 5,
        reason: "There is no internal champion or power sponsor identified.",
      },
      need: {
        score: 12,
        reason: "There was enough need to reach demo stage, but engagement has collapsed.",
      },
      timeline: {
        score: 4,
        reason: "No credible buying timeline is visible after a month of silence.",
      },
      total: 26,
      priority: "LOW PRIORITY",
      reasoning:
        "This deal is cold, under-sponsored, and undercut by an active competitor pilot. It likely needs requalification rather than normal follow-up.",
    },
    riskAssessment: {
      risks: [
        {
          title: "HubSpot already has live traction",
          level: "CRITICAL",
          explanation: "A competitor pilot creates a major displacement barrier.",
        },
        {
          title: "The opportunity has gone cold",
          level: "HIGH",
          explanation: "Thirty days since last activity and no replies to three emails indicate very low momentum.",
        },
        {
          title: "No budget or champion is in place",
          level: "HIGH",
          explanation: "Without either, there is no reliable path to a purchase decision.",
        },
      ],
      recommendedUrgency: "REQUALIFY BEFORE INVESTING MORE TIME",
    },
    outreach: {
      subject: "Worth reopening this, or should we close the loop?",
      body:
        "Hi [Champion],\n\nI wanted to check in one last time since we have not heard back after the demo. I also understand HubSpot already has a pilot running, so if priorities have shifted, I am happy to close the loop for now.\n\nIf the team still wants to compare options, I can send a short side-by-side view focused on where our workflow differs most.\n\n[Signature]",
    },
  },
  {
    company: "Linear",
    lead: leads[3],
    signals: {
      company: "Linear",
      industry: "Productivity SaaS",
      dealValue: 60000,
      stage: "Prospecting",
      daysInStage: 5,
      lastActivityDays: 1,
      budget: "Unconfirmed",
      champion: "Identified",
      competitor: null,
      keyNote: "Interest is high and the champion is engaged, but budget discovery has not started.",
    },
    bantScore: {
      budget: {
        score: 10,
        reason: "Budget is not yet discussed, so qualification is incomplete.",
      },
      authority: {
        score: 18,
        reason: "A responsive champion is already engaged early.",
      },
      need: {
        score: 18,
        reason: "The call showed strong interest and clear energy from the buyer.",
      },
      timeline: {
        score: 14,
        reason: "Momentum is fresh, but no firm purchase date is established yet.",
      },
      total: 60,
      priority: "MEDIUM PRIORITY",
      reasoning:
        "This is a promising early-stage lead with real engagement, but it still needs budget and timeline qualification before it becomes a top-priority deal.",
    },
    riskAssessment: {
      risks: [
        {
          title: "Budget is still undefined",
          level: "HIGH",
          explanation: "A positive early conversation can fade quickly without budget qualification.",
        },
        {
          title: "Timeline is still soft",
          level: "MEDIUM",
          explanation: "There is enthusiasm, but no buying deadline has been attached to the opportunity.",
        },
      ],
      recommendedUrgency: "ADVANCE THIS WEEK",
    },
    outreach: {
      subject: "Strong start — want to map budget and next steps?",
      body:
        "Hi [Champion],\n\nI appreciated the energy on our last conversation. It sounds like there is strong interest, and this feels like a good time to turn that momentum into a concrete plan.\n\nWould it help to use a short follow-up call to map budget, timeline, and what a successful rollout would need?\n\n[Signature]",
    },
  },
  {
    company: "Brex",
    lead: leads[4],
    signals: {
      company: "Brex",
      industry: "Fintech",
      dealValue: 300000,
      stage: "Negotiation",
      daysInStage: 14,
      lastActivityDays: 3,
      budget: "Confirmed",
      champion: "Identified",
      competitor: null,
      keyNote: "Legal review is in progress, the CRO is championing the deal, and budget is board approved.",
    },
    bantScore: {
      budget: { score: 25, reason: "Budget is already board approved." },
      authority: {
        score: 24,
        reason: "The champion is the CRO, which provides strong executive authority.",
      },
      need: {
        score: 23,
        reason: "The deal is already in negotiation with active internal support.",
      },
      timeline: {
        score: 23,
        reason: "The buyer expects to close this month and activity is recent.",
      },
      total: 95,
      priority: "HIGH PRIORITY",
      reasoning:
        "This is the cleanest opportunity in the set: executive sponsorship, approved budget, and a near-term close make it highly actionable.",
    },
    riskAssessment: {
      risks: [
        {
          title: "Legal review could delay signature",
          level: "MEDIUM",
          explanation: "Late-stage contracts often slip on redlines or procurement process.",
        },
        {
          title: "Month-end compression",
          level: "LOW",
          explanation: "A close-this-month target increases pressure on every remaining approval step.",
        },
      ],
      recommendedUrgency: "PRIORITIZE FOR CLOSE",
    },
    outreach: {
      subject: "Helping keep legal review moving toward signature",
      body:
        "Hi [Champion],\n\nIt sounds like this is progressing well and that legal review is the main item left between the team and signature. With board-approved budget and strong executive sponsorship already in place, I would love to help remove anything that could slow the final step.\n\nIf useful, I can join a short call this week to unblock open legal or rollout questions.\n\n[Signature]",
    },
  },
];
