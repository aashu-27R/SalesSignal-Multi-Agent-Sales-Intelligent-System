import type { BantScore, ExtractedSignals, RiskAssessment } from "../types";
import { createModel, parseJson } from "../utils";

export async function riskDetector(
  signals: ExtractedSignals,
  bantScore: BantScore,
): Promise<RiskAssessment> {
  const model = createModel();

  const response = await model.invoke([
    [
      "system",
      [
        "You are Agent 3 in a multi-agent sales intelligence workflow.",
        "Identify the top deal risks and urgency level.",
        "Return strict JSON only with keys: risks, recommendedUrgency.",
        "risks must be an array of up to 3 objects with keys: title, level, explanation.",
        'level must be one of "CRITICAL", "HIGH", "MEDIUM", "LOW".',
        "Do not return markdown.",
      ].join(" "),
    ],
    ["human", JSON.stringify({ signals, bantScore }, null, 2)],
  ]);

  return parseJson<RiskAssessment>(response.content.toString());
}
