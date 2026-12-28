import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "抖音 AI 需求雷达",
  description: "从博主的公开求助、口播和评论中，发现有证据的 AI 产品需求。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
