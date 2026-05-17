# SalesSignal

SalesSignal is a multi-agent sales intelligence demo built with Node.js, TypeScript, LangGraph.js, and OpenAI. It reads synthetic B2B leads, extracts deal signals, scores each lead with BANT, flags deal risk, and drafts personalized outreach with no manual handoff between steps.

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

Run the app:

```bash
npm run dev
```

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
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=your_langsmith_api_key_here
LANGSMITH_PROJECT=salessignal-demo
```

LangSmith tracing is controlled through environment variables supported by LangChain, so once the keys are set the graph runs will appear there automatically.

## Braintrust

The app is ready for a Braintrust evaluation harness on top of the pipeline outputs. Good first evals would cover signal extraction consistency, BANT scoring quality, risk ranking quality, and outreach personalization.
