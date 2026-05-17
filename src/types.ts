import type { Lead } from "./data/leads";

export type ExtractedSignals = {
  company: string;
  industry: string;
  dealValue: number;
  stage: string;
  daysInStage: number;
  lastActivityDays: number;
  budget: "Confirmed" | "Unconfirmed";
  champion: "Identified" | "Not identified";
  competitor: string | null;
  keyNote: string;
};

export type BantBreakdown = {
  score: number;
  reason: string;
};

export type BantScore = {
  budget: BantBreakdown;
  authority: BantBreakdown;
  need: BantBreakdown;
  timeline: BantBreakdown;
  total: number;
  priority: "HIGH PRIORITY" | "MEDIUM PRIORITY" | "LOW PRIORITY";
  reasoning: string;
};

export type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type RiskItem = {
  title: string;
  level: RiskLevel;
  explanation: string;
};

export type RiskAssessment = {
  risks: RiskItem[];
  recommendedUrgency: string;
};

export type OutreachDraft = {
  subject: string;
  body: string;
};

export type SalesSignalState = {
  lead: Lead;
  signals?: ExtractedSignals;
  bantScore?: BantScore;
  riskAssessment?: RiskAssessment;
  outreach?: OutreachDraft;
};
