# SalesSignal

SalesSignal is a multi-agent sales intelligence demo built with Node.js, TypeScript, LangGraph.js, and OpenAI. It reads synthetic B2B leads, extracts deal signals, scores each lead with BANT, flags deal risk, and drafts personalized outreach with no manual handoff between steps.

It now runs as a small HTTP service, which makes it easy to deploy on Render for a live demo.
It also supports `DEMO_MODE`, so the homepage can open with precomputed results and no live model call.

## Architecture

The pipeline runs four agents in sequence:

1. `Signal Extractor` converts the raw lead object into a clean set of structured sales signals.
2. `BANT Scorer` scores the lead from `0-100` with reasoning across budget, authority, need, and timeline.
3. `Risk Detector` surfaces the top issues that could kill momentum.
4. `Outreach Writer` drafts a tailored follow-up email using the previous agent outputs.

The workflow is orchestrated by LangGraph in [pipeline.ts](/Users/aashrithasankineni/Desktop/SalesSignal-Multi Agent Sales Intelligent System/salesSignal/src/graph/pipeline.ts).

## Project Structure

```text
salesSignal/
├── src/
│   ├── agents/
│   │   ├── signalExtractor.ts
│   │   ├── bantScorer.ts
│   │   ├── riskDetector.ts
│   │   └── outreachWriter.ts
│   ├── data/
│   │   └── leads.ts
│   ├── graph/
│   │   └── pipeline.ts
│   ├── index.ts
│   ├── types.ts
│   └── utils.ts
├── .env
├── package.json
├── README.md
└── tsconfig.json
```

## Setup

Install dependencies:

```bash
npm install
```

Run the app locally:

```bash
npm run dev
```

Open these endpoints after startup:

```text
http://localhost:10000/healthz
http://localhost:10000/api/leads
http://localhost:10000/api/analyze
http://localhost:10000/api/analyze?lead=2
http://localhost:10000/api/analyze-all
```

In `DEMO_MODE=true`, the homepage `/` instantly renders a polished demo view with all five leads and their precomputed agent outputs.

Build the app:

```bash
npm run build
```

Run the compiled output:

```bash
npm start
```

## Environment Variables

Set these in `.env`:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o
DEMO_MODE=true
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=your_langsmith_api_key_here
LANGSMITH_PROJECT=salessignal-demo
```

LangSmith tracing is controlled through environment variables supported by LangChain, so once the keys are set the graph runs will appear there automatically.

When `DEMO_MODE=true`, the app does not require `OPENAI_API_KEY` for the homepage or API demo responses. Set `DEMO_MODE=false` when you want live OpenAI-backed analysis again.

## Render Deploy

Render's current docs say Node web services should bind to `0.0.0.0`, use a start command such as `npm start`, and default to port `10000`. Free web services also spin down after 15 minutes without inbound traffic.

Sources:

- [Render Web Services](https://render.com/docs/web-services/)
- [Render Deploys](https://render.com/docs/deploys/)
- [Render Free Tier](https://render.com/free)

This repo includes [render.yaml](/Users/aashrithasankineni/Desktop/SalesSignal-Multi Agent Sales Intelligent System/salesSignal/render.yaml), so you can deploy it with Render Blueprints or by creating a Web Service manually.

Manual settings if you create the service in the dashboard:

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Health check path: `/healthz`
- Environment variables: `OPENAI_API_KEY`, optional `LANGSMITH_API_KEY`, optional `LANGSMITH_PROJECT`, optional `OPENAI_MODEL`
- Recommended public demo setting: `DEMO_MODE=true`

## Braintrust

The app is ready for a Braintrust evaluation harness on top of the pipeline outputs. Good first evals would cover signal extraction consistency, BANT scoring quality, risk ranking quality, and outreach personalization.
