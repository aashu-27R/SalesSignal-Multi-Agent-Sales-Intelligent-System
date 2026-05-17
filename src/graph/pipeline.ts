import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { bantScorer } from "../agents/bantScorer";
import { outreachWriter } from "../agents/outreachWriter";
import { riskDetector } from "../agents/riskDetector";
import { signalExtractor } from "../agents/signalExtractor";
import type { SalesSignalState } from "../types";

const SalesSignalAnnotation = Annotation.Root({
  lead: Annotation<SalesSignalState["lead"]>,
  signals: Annotation<SalesSignalState["signals"]>,
  bantScore: Annotation<SalesSignalState["bantScore"]>,
  riskAssessment: Annotation<SalesSignalState["riskAssessment"]>,
  outreach: Annotation<SalesSignalState["outreach"]>,
});

const extractSignalsNode = async (state: SalesSignalState) => ({
  signals: await signalExtractor(state.lead),
});

const scoreBantNode = async (state: SalesSignalState) => ({
  bantScore: await bantScorer(state.signals!),
});

const detectRiskNode = async (state: SalesSignalState) => ({
  riskAssessment: await riskDetector(state.signals!, state.bantScore!),
});

const writeOutreachNode = async (state: SalesSignalState) => ({
  outreach: await outreachWriter(
    state.signals!,
    state.bantScore!,
    state.riskAssessment!,
  ),
});

export const salesSignalGraph = new StateGraph(SalesSignalAnnotation)
  .addNode("extractSignals", extractSignalsNode)
  .addNode("scoreBant", scoreBantNode)
  .addNode("detectRisk", detectRiskNode)
  .addNode("writeOutreach", writeOutreachNode)
  .addEdge(START, "extractSignals")
  .addEdge("extractSignals", "scoreBant")
  .addEdge("scoreBant", "detectRisk")
  .addEdge("detectRisk", "writeOutreach")
  .addEdge("writeOutreach", END)
  .compile();

export async function runSalesSignalPipeline(lead: SalesSignalState["lead"]) {
  return salesSignalGraph.invoke({ lead });
}
