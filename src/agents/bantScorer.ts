import type { BantScore, ExtractedSignals } from "../types";
import { createModel, formatCurrency, parseJson } from "../utils";

export async function bantScorer(signals: ExtractedSignals): Promise<BantScore> {
  const model = createModel();

  const response = await model.invoke([
    [
      "system",
      [
        "You are Agent 2 in a multi-agent sales intelligence workflow.",
        "Score the lead using BANT and return strict JSON only.",
        "Each category must include a numeric score and concise reason.",
        "Budget, Authority, Need, and Timeline must each be 0 to 25.",
        "Return keys: budget, authority, need, timeline, total, priority, reasoning.",
        "Each category object must have keys: score, reason.",
        'Priority must be one of "HIGH PRIORITY", "MEDIUM PRIORITY", "LOW PRIORITY".',
        "Do not return markdown.",
      ].join(" "),
    ],
    [
      "human",
      [
        "Evaluate this lead using BANT:",
        `Company: ${signals.company}`,
        `Industry: ${signals.industry}`,
        `Deal value: ${formatCurrency(signals.dealValue)}`,
        `Stage: ${signals.stage}`,
        `Days in stage: ${signals.daysInStage}`,
        `Last activity days: ${signals.lastActivityDays}`,
        `Budget: ${signals.budget}`,
        `Champion: ${signals.champion}`,
        `Competitor: ${signals.competitor ?? "None"}`,
        `Key note: ${signals.keyNote}`,
      ].join("\n"),
    ],
  ]);

  return parseJson<BantScore>(response.content.toString());
}
