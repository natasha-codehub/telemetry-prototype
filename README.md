# Telemetry-prototype

A portfolio prototype of a **B2B industrial gas telemetry forecasting system** built with React + Vite.

## Overview

This app demonstrates a full multi-screen dashboard for managing gas tank telemetry data for a large railroad account (BNSF Railway). It showcases:

- **Salesforce Lightning Design System** styling with account record pages
- **Fleet map view** using Leaflet.js with color-coded tank status markers
- **Fleet table view** with fill-level bars, status badges, and computed AI forecast columns
- **Tank detail pages** with a semicircular SVG fill gauge, 30-day sparkline chart, weather panel, and an AI-powered forecast card
- **Anthropic API integration** — calls `claude-sonnet-4-20250514` with tank telemetry data to return days-to-empty estimates, threshold type classification, dispatch reasoning, and dispatch recommendation

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Account Page | `/` | Salesforce-style BNSF account record with "Telemetry Dashboard" entry point |
| Fleet View | `/fleet` | Map + Table toggle showing all tanks with status |
| Tank Detail | `/tank/:id` | Deep-dive page with gauge, sparkline, weather, and AI forecast |

## AI Forecast

The forecast card uses the formula:

```
rawDays = (fillPercent / 100 × maxCapacity) / dailyUsage
buffer  = dataRich ? 1.0 : 1.3
daysToEmpty = (rawDays − leadDays) / buffer
```

Clicking **"Run AI Forecast"** sends tank telemetry to the Anthropic API and returns a structured JSON forecast with `daysToEmpty`, `thresholdType`, `reasoning`, and `dispatchRecommendation`.

## Setup

```bash
npm install
# Add your Anthropic API key to .env:
# VITE_ANTHROPIC_API_KEY=sk-ant-...
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Tech Stack

- React 18 + Vite
- React Router v6
- Leaflet + react-leaflet
- Chart.js + react-chartjs-2
- Anthropic Messages API (direct browser fetch)
