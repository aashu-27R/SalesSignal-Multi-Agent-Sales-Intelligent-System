import type { Lead } from "../data/leads";
import type { ExtractedSignals } from "../types";
import { createModel, parseJson } from "../utils";

export async function signalExtractor(lead: Lead): Promise<ExtractedSignals> {
  const model = createModel();

  const response = await model.invoke([
    [
      "system",
      [
        "You are Agent 1 in a multi-agent sales intelligence workflow.",
        "Read a raw B2B lead profile and extract the most important signals.",
        "Return strict JSON only with keys:",
        "company, industry, dealValue, stage, daysInStage, lastActivityDays, budget, champion, competitor, keyNote",
        'Set budget to "Confirmed" or "Unconfirmed".',
        'Set champion to "Identified" or "Not identified".',
        "Do not wrap the JSON in markdown.",
      ].join(" "),
    ],
    ["human", JSON.stringify(lead, null, 2)],
  ]);

  return parseJson<ExtractedSignals>(response.content.toString());
}
