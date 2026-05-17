import "dotenv/config";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { leads } from "./data/leads";
import { runSalesSignalPipeline } from "./graph/pipeline";
import type { SalesSignalState } from "./types";

type ApiResponse = {
  company: string;
  lead: SalesSignalState["lead"];
  signals: SalesSignalState["signals"];
  bantScore: SalesSignalState["bantScore"];
  riskAssessment: SalesSignalState["riskAssessment"];
  outreach: SalesSignalState["outreach"];
};

function sendJson(
  response: ServerResponse,
  statusCode: number,
  payload: unknown,
) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(payload, null, 2));
}

function formatLeadSummary() {
  return leads.map((lead, index) => ({
    id: index,
    company: lead.company,
    industry: lead.industry,
    dealStage: lead.deal_stage,
    dealValue: lead.deal_value,
  }));
}

function toApiResponse(result: SalesSignalState): ApiResponse {
  const { lead, signals, bantScore, riskAssessment, outreach } = result;

  if (!signals || !bantScore || !riskAssessment || !outreach) {
    throw new Error("Pipeline did not return a complete result.");
  }

  return {
    company: lead.company,
    lead,
    signals,
    bantScore,
    riskAssessment,
    outreach,
  };
}

async function analyzeLeadByIndex(index: number) {
  const lead = leads[index];

  if (!lead) {
    return null;
  }

  const result = await runSalesSignalPipeline(lead);
  return toApiResponse(result);
}

async function analyzeAllLeads() {
  const results: ApiResponse[] = [];

  for (const lead of leads) {
    const result = await runSalesSignalPipeline(lead);
    results.push(toApiResponse(result));
  }

  return results;
}

function getLeadIndex(request: IncomingMessage) {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");
  const rawIndex = url.searchParams.get("lead");

  if (rawIndex === null) {
    return 0;
  }

  const parsed = Number.parseInt(rawIndex, 10);
  return Number.isNaN(parsed) ? -1 : parsed;
}

async function requestHandler(
  request: IncomingMessage,
  response: ServerResponse,
) {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");

  if (request.method !== "GET") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }

  if (url.pathname === "/healthz") {
    sendJson(response, 200, {
      ok: true,
      service: "SalesSignal",
      openAiConfigured: Boolean(process.env.OPENAI_API_KEY),
    });
    return;
  }

  if (url.pathname === "/api/leads") {
    sendJson(response, 200, {
      count: leads.length,
      leads: formatLeadSummary(),
    });
    return;
  }

  if (url.pathname === "/api/analyze") {
    if (!process.env.OPENAI_API_KEY) {
      sendJson(response, 500, {
        error: "OPENAI_API_KEY is missing.",
      });
      return;
    }

    const leadIndex = getLeadIndex(request);

    if (leadIndex < 0) {
      sendJson(response, 400, {
        error: "lead must be a non-negative integer.",
      });
      return;
    }

    const result = await analyzeLeadByIndex(leadIndex);

    if (!result) {
      sendJson(response, 404, {
        error: `No lead found at index ${leadIndex}.`,
      });
      return;
    }

    sendJson(response, 200, result);
    return;
  }

  if (url.pathname === "/api/analyze-all") {
    if (!process.env.OPENAI_API_KEY) {
      sendJson(response, 500, {
        error: "OPENAI_API_KEY is missing.",
      });
      return;
    }

    const results = await analyzeAllLeads();
    sendJson(response, 200, {
      count: results.length,
      results,
    });
    return;
  }

  sendJson(response, 200, {
    name: "SalesSignal",
    description:
      "Multi-agent sales intelligence demo that extracts signals, scores BANT, detects risk, and drafts outreach.",
    endpoints: {
      health: "/healthz",
      leads: "/api/leads",
      analyzeFirstLead: "/api/analyze",
      analyzeSpecificLead: "/api/analyze?lead=2",
      analyzeAllLeads: "/api/analyze-all",
    },
  });
}

async function main() {
  if (!process.env.OPENAI_API_KEY) {
    console.warn(
      "OPENAI_API_KEY is missing. The server will start, but analysis endpoints will return an error until it is configured.",
    );
  }

  const port = Number.parseInt(process.env.PORT ?? "10000", 10);
  const host = "0.0.0.0";
  const server = createServer((request, response) => {
    requestHandler(request, response).catch((error: unknown) => {
      console.error("Request failed:", error);
      sendJson(response, 500, {
        error: "Internal server error",
      });
    });
  });

  server.listen(port, host, () => {
    console.log(`SalesSignal listening on http://${host}:${port}`);
  });
}

main().catch((error) => {
  console.error("SalesSignal failed:", error);
  process.exitCode = 1;
});
