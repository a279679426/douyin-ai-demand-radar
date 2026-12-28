# Douyin AI Demand Radar

[简体中文](README.md) · **English** · [Project details](https://a279679426.github.io/en/douyin-ai-demand-radar.html) · [Read the guide](https://a279679426.github.io/en/guide-douyin-ai-demand-radar.html)

## How can I trace an AI product idea back to comments on Douyin?

Explore AI use cases found in Douyin videos and comments. Open a demand card to trace the observation back to its source and see what still needs verification.

Find one specific request, check its wording and record what the person already tried. Look for an independent second case before generalizing.

Next.js loaded 115 scan records. The 133 clips mentioned in a separate case are creator-reported, with no purchase data.

![Scan counts, demand cards and evidence panel](docs/preview.png)

## Quick start

Preview the scan snapshot directly with Node.js 24 and Next.js. The vinext launcher depends on hosting files absent from this checkout.

```sh
npm ci
npx next dev --webpack --hostname 127.0.0.1
```

Open the printed URL. The dashboard shows 115 scanned records. Select a demand card and check the timestamp, verbatim flag and interpretation.

## Usage notes

The snapshot covers a scan on September 9, 2026. Public interactions cannot establish completion rates, private messages or sales. Those require creator-authorized data.

## Files and resources

[app/page.tsx](app/page.tsx) · [app/data.ts](app/data.ts) · [app/scan-data.ts](app/scan-data.ts) · [generate-scan-data.mjs](generate-scan-data.mjs)
