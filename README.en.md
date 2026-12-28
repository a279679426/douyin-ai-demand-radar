# Douyin AI Demand Radar

[简体中文](README.md) · **English**

Explore AI use cases found in Douyin videos and comments. Open a demand card to trace the observation back to its source and see what still needs verification.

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
