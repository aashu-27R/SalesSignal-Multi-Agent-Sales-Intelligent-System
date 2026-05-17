import type {
  BantScore,
  ExtractedSignals,
  OutreachDraft,
  RiskAssessment,
} from "../types";
import { createModel, formatCurrency, parseJson } from "../utils";

export async function outreachWriter(
  signals: ExtractedSignals,
  bantScore: BantScore,
  riskAssessment: RiskAssessment,
): Promise<OutreachDraft> {
  const model = createModel();

  const response = await model.invoke([
    [
      "system",
      [
        "You are Agent 4 in a multi-agent sales intelligence workflow.",
        "Write a personalized sales outreach email using the context provided.",
        "Return strict JSON only with keys: subject, body.",
        "The email should sound concise, credible, and specific to the lead.",
        "Use placeholders like [Champion] and [Signature] when the contact name is unknown.",
        "Do not return markdown.",
      ].join(" "),
    ],
    [
      "human",
      [
        `Signals: ${JSON.stringify(signals)}`,
        `BANT: ${JSON.stringify(bantScore)}`,
        `Risks: ${JSON.stringify(riskAssessment)}`,
        `Deal value: ${formatCurrency(signals.dealValue)}`,
      ].join("\n"),
    ],
  ]);

  return parseJson<OutreachDraft>(response.content.toString());
}
