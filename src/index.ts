import "dotenv/config";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { leads } from "./data/leads";
import { demoResults, type DemoApiResponse } from "./demoResults";
import { runSalesSignalPipeline } from "./graph/pipeline";
import type { SalesSignalState } from "./types";

type ApiResponse = DemoApiResponse;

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

function sendHtml(response: ServerResponse, html: string) {
  response.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
  });
  response.end(html);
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

function getDemoMode() {
  return (process.env.DEMO_MODE ?? "true").toLowerCase() !== "false";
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
  if (getDemoMode()) {
    return demoResults[index] ?? null;
  }

  const lead = leads[index];

  if (!lead) {
    return null;
  }

  const result = await runSalesSignalPipeline(lead);
  return toApiResponse(result);
}

async function analyzeAllLeads() {
  if (getDemoMode()) {
    return demoResults;
  }

  const results: ApiResponse[] = [];

  for (const lead of leads) {
    const result = await runSalesSignalPipeline(lead);
    results.push(toApiResponse(result));
  }

  return results;
}

function renderHomePage(results: ApiResponse[]) {
  const cards = results
    .map(
      (result) => `
        <section class="card">
          <div class="row">
            <div>
              <p class="eyebrow">${result.lead.industry}</p>
              <h2>${result.company}</h2>
            </div>
            <div class="pill">${result.bantScore.priority}</div>
          </div>
          <p class="meta">$${result.lead.deal_value.toLocaleString()} • ${result.lead.deal_stage} • ${result.lead.last_activity_days} days since last activity</p>
          <div class="grid">
            <div class="panel">
              <h3>Signal Extractor</h3>
              <p><strong>Key note:</strong> ${result.signals.keyNote}</p>
              <p><strong>Competitor:</strong> ${result.signals.competitor ?? "None"}</p>
              <p><strong>Champion:</strong> ${result.signals.champion}</p>
            </div>
            <div class="panel">
              <h3>BANT Score</h3>
              <p class="score">${result.bantScore.total}/100</p>
              <p>${result.bantScore.reasoning}</p>
            </div>
            <div class="panel">
              <h3>Risk Detector</h3>
              <ul>
                ${result.riskAssessment.risks
                  .map(
                    (risk) =>
                      `<li><strong>${risk.level}:</strong> ${risk.title}</li>`,
                  )
                  .join("")}
              </ul>
              <p><strong>Urgency:</strong> ${result.riskAssessment.recommendedUrgency}</p>
            </div>
          </div>
          <div class="email">
            <h3>Outreach Writer</h3>
            <p><strong>${result.outreach.subject}</strong></p>
            <pre>${result.outreach.body}</pre>
          </div>
        </section>
      `,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>SalesSignal Demo</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f5efe4;
        --paper: #fffdf8;
        --ink: #1f2937;
        --muted: #6b7280;
        --accent: #c2410c;
        --accent-soft: #ffedd5;
        --line: #eadfce;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        background:
          radial-gradient(circle at top left, #fde68a 0, transparent 22%),
          linear-gradient(180deg, #fbf7ef 0%, var(--bg) 100%);
        color: var(--ink);
      }
      .wrap {
        max-width: 1180px;
        margin: 0 auto;
        padding: 40px 20px 64px;
      }
      .hero {
        padding: 28px;
        border: 1px solid var(--line);
        background: rgba(255, 253, 248, 0.88);
        backdrop-filter: blur(6px);
        box-shadow: 0 20px 60px rgba(89, 52, 19, 0.08);
      }
      h1, h2, h3 { margin: 0; }
      h1 {
        font-size: clamp(2.4rem, 4vw, 4.8rem);
        line-height: 0.95;
        letter-spacing: -0.04em;
        max-width: 10ch;
      }
      .subtitle {
        max-width: 60ch;
        margin-top: 16px;
        font-family: Arial, sans-serif;
        font-size: 1rem;
        line-height: 1.7;
        color: var(--muted);
      }
      .hero-meta {
        margin-top: 18px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        font-family: Arial, sans-serif;
      }
      .tag, .pill {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--line);
        background: var(--accent-soft);
        color: var(--accent);
        padding: 8px 12px;
        font-size: 0.85rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }
      .cards {
        display: grid;
        gap: 22px;
        margin-top: 28px;
      }
      .card {
        padding: 24px;
        border: 1px solid var(--line);
        background: var(--paper);
        box-shadow: 0 16px 40px rgba(89, 52, 19, 0.06);
      }
      .row {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: start;
      }
      .eyebrow, .meta, li, p {
        font-family: Arial, sans-serif;
      }
      .eyebrow {
        margin: 0 0 6px;
        color: var(--accent);
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-weight: 700;
        font-size: 0.78rem;
      }
      h2 {
        font-size: clamp(1.6rem, 3vw, 2.3rem);
        letter-spacing: -0.04em;
      }
      .meta {
        color: var(--muted);
        margin: 10px 0 0;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 14px;
        margin-top: 20px;
      }
      .panel {
        padding: 16px;
        background: #fffaf1;
        border: 1px solid var(--line);
      }
      .panel h3, .email h3 {
        font-size: 1rem;
        margin-bottom: 10px;
      }
      .score {
        font-size: 2.2rem;
        margin: 0 0 10px;
        color: var(--accent);
        font-weight: 700;
      }
      ul {
        margin: 0;
        padding-left: 18px;
      }
      li + li {
        margin-top: 8px;
      }
      .email {
        margin-top: 16px;
        padding: 16px;
        border: 1px solid var(--line);
        background: #fff;
      }
      pre {
        margin: 12px 0 0;
        white-space: pre-wrap;
        font-family: Arial, sans-serif;
        line-height: 1.7;
        color: var(--ink);
      }
      .footer {
        margin-top: 24px;
        color: var(--muted);
        font-family: Arial, sans-serif;
      }
      a {
        color: var(--accent);
      }
      @media (max-width: 900px) {
        .grid {
          grid-template-columns: 1fr;
        }
        .row {
          flex-direction: column;
        }
      }
    </style>
  </head>
  <body>
    <main class="wrap">
      <section class="hero">
        <div class="tag">SalesSignal Demo Mode</div>
        <h1>Multi-agent sales intelligence that opens ready.</h1>
        <p class="subtitle">
          This demo shows five B2B leads moving through four agents: Signal Extractor, BANT Scorer, Risk Detector, and Outreach Writer.
          The homepage is precomputed so judges and recruiters can click once and instantly see the full workflow.
        </p>
        <div class="hero-meta">
          <span class="tag">No login required</span>
          <span class="tag">Instant load</span>
          <span class="tag">LangGraph + OpenAI architecture</span>
        </div>
      </section>
      <section class="cards">
        ${cards}
      </section>
      <p class="footer">
        API endpoints are still available at <a href="/api/leads">/api/leads</a>, <a href="/api/analyze">/api/analyze</a>, and <a href="/api/analyze-all">/api/analyze-all</a>.
      </p>
    </main>
  </body>
</html>`;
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
    if (!getDemoMode() && !process.env.OPENAI_API_KEY) {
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
    if (!getDemoMode() && !process.env.OPENAI_API_KEY) {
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

  const results = await analyzeAllLeads();
  sendHtml(response, renderHomePage(results));
}

async function main() {
  if (!getDemoMode() && !process.env.OPENAI_API_KEY) {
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
