# 抖音 AI 需求雷达

**简体中文** · [English](README.en.md) · [项目详情](https://a279679426.github.io/douyin-ai-demand-radar.html) · [图文教程](https://a279679426.github.io/guide-douyin-ai-demand-radar.html)

## 怎么从抖音评论里找出值得做的 AI 产品需求？

把视频和评论里的具体问题整理成需求卡。点开一条需求，就能查看是谁提出的、证据在哪，以及哪些信息还需验证。

先找明确说出问题的人，回到原话，记录对方已经采取的行动。再找第二个独立案例，检查同一问题是否重复出现。

用 Next.js 打开了 115 条扫描记录。案例里提到的 133 条口播来自另一份补充材料，是博主自述，尚无成交数据。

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
