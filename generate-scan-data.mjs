import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const source = resolve("../抖音初步实测_2026-09-09_最终/raw-results.jsonl");
const output = resolve("app/scan-data.ts");
const candidateIds = new Set([
  "9fb80d0a5d52e1231bd4",
  "b1eda4111267eb8feaf5",
  "0178d6331d8c4dcab86b",
]);

// Only verified, immutable video URLs belong in the evidence table. Search
// pages change over time and cannot prove which creator/video was captured.
const verifiedVideoUrls = new Map([
  ["9fb80d0a5d52e1231bd4", "https://www.douyin.com/video/7661258876360199433"],
]);

const rows = readFileSync(source, "utf8")
  .trim()
  .split("\n")
  .map((line, index) => {
    const item = JSON.parse(line);
    const creator = item.creator_label || "搜索联想词";
    const isCandidate = candidateIds.has(item.id);
    const needsReview = !isCandidate && item.signal_score >= 4 && item.creator_label && item.ai_context && !item.promotional_context;
    let reason = "未检测到可用的求助、行动或付费信号";
    if (!item.creator_label) reason = "搜索页联想词，不是视频内容";
    else if (item.promotional_context) reason = "营销或教程语境，不能直接当作本人需求";
    else if (isCandidate) reason = "规则候选，进入人工复核";
    else if (needsReview) reason = "存在强词，但仍需核对是否为第一人称需求";

    return {
      row: index + 1,
      id: item.id,
      creator,
      published: item.published_label?.replace(/^·\s*/, "") || "日期不可见",
      duration: item.duration_label || "—",
      engagement: item.engagement_label || "—",
      caption: item.caption || "无可见标题",
      query: item.query,
      score: item.signal_score,
      signals: item.signals,
      aiContext: item.ai_context,
      promotional: item.promotional_context,
      status: isCandidate ? "规则候选" : needsReview ? "待人工复核" : "已排除",
      reason,
      videoUrl: verifiedVideoUrls.get(item.id) ?? null,
    };
  });

const sourceText = `export type ScanSignal = {
  row: number;
  id: string;
  creator: string;
  published: string;
  duration: string;
  engagement: string;
  caption: string;
  query: string;
  score: number;
  signals: string[];
  aiContext: boolean;
  promotional: boolean;
  status: "规则候选" | "待人工复核" | "已排除";
  reason: string;
  videoUrl: string | null;
};

export const scanSignals: ScanSignal[] = ${JSON.stringify(rows, null, 2)};
`;

writeFileSync(output, sourceText);
console.log(`Generated ${rows.length} scan rows at ${output}`);
