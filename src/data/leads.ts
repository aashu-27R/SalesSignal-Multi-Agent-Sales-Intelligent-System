export type Lead = {
  company: string;
  industry: string;
  employees: number;
  deal_value: number;
  deal_stage: string;
  days_in_stage: number;
  last_activity_days: number;
  budget_confirmed: boolean;
  champion_identified: boolean;
  competitor: string | null;
  meeting_notes: string;
};

export const leads: Lead[] = [
  {
    company: "Notion",
    industry: "SaaS",
    employees: 500,
    deal_value: 120000,
    deal_stage: "Proposal",
    days_in_stage: 30,
    last_activity_days: 21,
    budget_confirmed: true,
    champion_identified: true,
    competitor: "Salesforce",
    meeting_notes:
      "Champion pushing internally but needs CFO approval. Competitor Salesforce also in the running. Budget confirmed at 120k. Q2 deadline.",
  },
  {
    company: "Figma",
    industry: "Design SaaS",
    employees: 1000,
    deal_value: 200000,
    deal_stage: "Negotiation",
    days_in_stage: 7,
    last_activity_days: 2,
    budget_confirmed: true,
    champion_identified: true,
    competitor: null,
    meeting_notes:
      "Very positive. Champion fully bought in. No competitor. Budget approved. Wants to close end of Q2.",
  },
  {
    company: "Rippling",
    industry: "HR SaaS",
    employees: 2000,
    deal_value: 80000,
    deal_stage: "Demo",
    days_in_stage: 45,
    last_activity_days: 30,
    budget_confirmed: false,
    champion_identified: false,
    competitor: "HubSpot",
    meeting_notes:
      "Went cold after demo. No response to last three emails. HubSpot already has a pilot running.",
  },
  {
    company: "Linear",
    industry: "Productivity SaaS",
    employees: 300,
    deal_value: 60000,
    deal_stage: "Prospecting",
    days_in_stage: 5,
    last_activity_days: 1,
    budget_confirmed: false,
    champion_identified: true,
    competitor: null,
    meeting_notes:
      "Fresh lead. Strong interest shown. Champion engaged. Budget conversation not started yet. High energy on the call.",
  },
  {
    company: "Brex",
    industry: "Fintech",
    employees: 1500,
    deal_value: 300000,
    deal_stage: "Negotiation",
    days_in_stage: 14,
    last_activity_days: 3,
    budget_confirmed: true,
    champion_identified: true,
    competitor: null,
    meeting_notes:
      "Legal review in progress. Champion is CRO, fully committed. Board approved budget. Likely to close this month.",
  },
];
