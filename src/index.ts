import "dotenv/config";
import { leads } from "./data/leads";
import { runSalesSignalPipeline } from "./graph/pipeline";
import type { BantBreakdown, RiskAssessment, SalesSignalState } from "./types";
import { formatCurrency } from "./utils";

function printBantLine(label: string, breakdown: BantBreakdown) {
  console.log(`${label}: ${breakdown.score}/25 - ${breakdown.reason}`);
}

function printRisks(riskAssessment: RiskAssessment) {
  riskAssessment.risks.forEach((risk, index) => {
    console.log(
      `Risk ${index + 1} - ${risk.level}: ${risk.title}. ${risk.explanation}`,
    );
  });
}

function printLeadResult(result: SalesSignalState) {
  const { lead, signals, bantScore, riskAssessment, outreach } = result;

  console.log(`\n=== ${lead.company} ===`);

  if (!signals || !bantScore || !riskAssessment || !outreach) {
    console.log("Pipeline did not return a complete result.");
    return;
  }

  console.log("\nAgent 1 - Signal Extractor");
  console.log(`Company: ${signals.company}`);
  console.log(`Industry: ${signals.industry}`);
  console.log(`Deal value: ${formatCurrency(signals.dealValue)}`);
  console.log(`Stage: ${signals.stage} - stuck ${signals.daysInStage} days`);
  console.log(`Last activity: ${signals.lastActivityDays} days ago`);
  console.log(`Budget: ${signals.budget}`);
  console.log(`Champion: ${signals.champion}`);
  console.log(`Competitor: ${signals.competitor ?? "None"}`);
  console.log(`Key note: ${signals.keyNote}`);

  console.log("\nAgent 2 - BANT Scorer");
  printBantLine("Budget", bantScore.budget);
  printBantLine("Authority", bantScore.authority);
  printBantLine("Need", bantScore.need);
  printBantLine("Timeline", bantScore.timeline);
  console.log(`Total: ${bantScore.total}/100 - ${bantScore.priority}`);
  console.log(`Reasoning: ${bantScore.reasoning}`);

  console.log("\nAgent 3 - Risk Detector");
  printRisks(riskAssessment);
  console.log(`Recommended urgency: ${riskAssessment.recommendedUrgency}`);

  console.log("\nAgent 4 - Outreach Writer");
  console.log(`Subject: ${outreach.subject}`);
  console.log(outreach.body);
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error(
      "OPENAI_API_KEY is missing. Add it to .env before running the pipeline.",
    );
  }

  for (const lead of leads) {
    const result = await runSalesSignalPipeline(lead);
    printLeadResult(result);
  }
}

main().catch((error) => {
  console.error("SalesSignal failed:", error);
  process.exitCode = 1;
});
