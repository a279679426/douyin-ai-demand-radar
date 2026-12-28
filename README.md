# 抖音 AI 需求雷达

**简体中文** · [English](README.en.md)

把视频和评论里的具体问题整理成需求卡。点开一条需求，就能查看是谁提出的、证据在哪，以及哪些信息还需验证。

![扫描记录、需求卡和证据面板](docs/preview.png)

## 快速开始

用 Node.js 24 和 Next.js 直接打开扫描快照。仓库的 vinext 启动脚本依赖未附带的托管配置。

```sh
npm ci
npx next dev --webpack --hostname 127.0.0.1
```

打开终端给出的地址。首页显示 115 条扫描记录。选择一条需求，核对证据的时间、原话标记和分析意见。

## 使用说明

快照来自 2026 年 9 月 9 日的扫描。公开互动无法直接说明完播率、私信或成交，判断转化需要创作者授权的数据。

## 相关文件

[app/page.tsx](app/page.tsx) · [app/data.ts](app/data.ts) · [app/scan-data.ts](app/scan-data.ts) · [generate-scan-data.mjs](generate-scan-data.mjs)
