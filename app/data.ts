export type Evidence = {
  label: string;
  source: string;
  time: string;
  quote: string;
  reading: string;
  verbatim: boolean;
};

export type Demand = {
  id: string;
  creator: string;
  avatar: string;
  origin: "自动发现" | "素材导入";
  certainty: "明确需求" | "待验证";
  category: string;
  title: string;
  summary: string;
  keyQuote: string;
  keySource: string;
  metric: string;
  metricLabel: string;
  status: string;
  statusNote: string;
  job: string;
  people: string;
  buyer: string;
  workaround: string;
  cost: string;
  payment: string;
  community: string;
  grades: string[];
  evidence: Evidence[];
  comments: { quote: string; reading: string }[];
  product: {
    title: string;
    description: string;
    steps: string[];
    demo: string;
    boundary: string;
  };
  sourceNote: string;
  url?: string;
};

export const demands: Demand[] = [
  {
    id: "yigou-content",
    creator: "一勾",
    avatar: "勾",
    origin: "素材导入",
    certainty: "明确需求",
    category: "内容资产",
    title: "把多年口播内容，变成专属创作助手",
    summary: "博主愿意付费，把自己的表达方法变成粉丝也能用的 AI；随后亲自整理了 133 条口播。",
    keyQuote: "我会愿意付费来购买智能体",
    keySource: "视频 1 · 00:34 · 原始口播转写",
    metric: "133",
    metricLabel: "条口播，博主自述已整理",
    status: "已有承接",
    statusNote: "据用户后续补充，一勾已找到人帮她做。这个案例用于发现同类产品机会，不代表她目前仍在等待接单。",
    job: "将成熟账号的内容和隐性创作经验，变成自己、团队和粉丝都能调用的创作能力。",
    people: "有大量内容积累的口播博主、知识 IP，以及希望学习其创作方法的粉丝。",
    buyer: "博主购买；博主、内容团队和粉丝使用。",
    workaround: "人工筛出口播，整理逐字稿、链接、时间和点赞数据，再按类别排序，交给通用 AI 学习。",
    cost: "筛选与归档需要人工完成；资料发给粉丝以后，仍有人不会使用。素材没有可核实的耗时金额。",
    payment: "明确说愿意付费购买，再免费开放给粉丝；未披露预算或成交金额。",
    community: "粉丝不会使用是博主自述。本案例没有评论区原始证据，因此不能宣称群体购买需求已验证。",
    grades: ["D4 · 明确付费", "B0 · 单人证据", "A2 · 核心辅助", "展示适配 · 高"],
    evidence: [
      { label: "主动求助", source: "视频 1 · 用户提供", time: "00:04–00:09", quote: "能够帮我把我的大号里面的所有的视频\n扒下来然后分析我的文本风格", reading: "输入对象明确：自己的全部账号内容；目标是提炼长期形成的表达风格。", verbatim: true },
      { label: "付费意愿", source: "视频 1 · 用户提供", time: "00:31–00:39", quote: "然后这个我会付费\n就是我会愿意付费来购买智能体\n然后再免费公开给我的所有粉丝们", reading: "购买者和使用者不同：博主付费，粉丝使用。", verbatim: true },
      { label: "现实行动", source: "视频 2 · 用户提供", time: "00:46–00:54", quote: "我去掉之后把纯口播的133条视频\n按照分类和点赞的排序全部列出来了", reading: "她已经建立手工替代方案。133 是博主自述，不是雷达抓取数。", verbatim: true },
      { label: "验收边界", source: "视频 2 · 用户提供", time: "00:19 / 02:21", quote: "智能体或者 skill 写出来的那个文案是不能够直接用的\n……\n我只是说让它帮我写开头", reading: "产品应支持分环节共创和多个候选，不能把一键生成终稿当承诺。", verbatim: true },
    ],
    comments: [],
    product: {
      title: "博主作品文案库 + 分环节创作助手",
      description: "把账号沉淀成可检索的作品库，再从高表现样本提炼选题、开头和结构方法，供创作者局部调用。",
      steps: ["导入账号作品", "生成文案表格", "提炼高赞模式", "辅助局部创作"],
      demo: "打开一份博主作品文案表，筛选高赞口播，输入一个新主题，展示三个开头及每个开头参考的真实样本。",
      boundary: "第一轮需要验证生成内容是否真能辅助博主，不能用“复刻本人”或“保证爆款”作为承诺。",
    },
    sourceNote: "来源为用户提供的 1.mp4、2.mp4 及其本地转写。未取得公开原视频链接、账号粉丝数和评论数据。",
  },
  {
    id: "tong-workflow",
    creator: "TONG",
    avatar: "T",
    origin: "自动发现",
    certainty: "明确需求",
    category: "创作流程",
    title: "知道 AI 能提效，却不会搭自己的创作流程",
    summary: "一位 11.7 万粉博主公开寻找 AI 陪跑，愿意为跑通自媒体流程付费；评论里有人提出拼单。",
    keyQuote: "要不我们两个拼个单吧",
    keySource: "原视频可见评论 · 2026.09.09 采集",
    metric: "11.7万",
    metricLabel: "粉丝 · 采集日主页快照",
    status: "历史求助",
    statusNote: "这是 2026 年 7 月的公开求助，9 月 9 日完成采集。没有证据证明她现在仍有采购需求。",
    job: "围绕真实的内容工作，帮助 AI 新手搭建一套能上手、能重复执行的创作流程。",
    people: "刚接触 AI、希望提高内容生产效率的自媒体创作者。该账号是高价值例外样本，AI 知识内容数量未核实达标。",
    buyer: "博主本人；评论出现共同购买的初步表达。",
    workaround: "公开发视频说明现状，寻找能带自己跑通逻辑的前辈。现有内部流程和实际耗时没有完整证据。",
    cost: "知道工具可能有用，但缺少把工具落实到自身工作的路径。具体损失与使用频率尚未核实。",
    payment: "平台章节摘要记录作者愿意付费；主页另一作品标题含“有偿”。预算与成交均未取得。",
    community: "评论出现“拼单”，属于初步共鸣；另一条评论提供了账号工作台方案，不能算作买家需求。",
    grades: ["D4 · 页面证据", "B1 · 浅共鸣", "A2 · 核心辅助", "展示适配 · 高"],
    evidence: [
      { label: "需求说明", source: "抖音页面章节摘要", time: "00:24", quote: "作者希望找到有经验的前辈，帮助自己跑通 AI 自媒体的逻辑，创建各种角色。", reading: "这是平台摘要，不是博主逐字原话；它支持“需要落地帮助”的判断。", verbatim: false },
      { label: "付费意愿", source: "抖音页面章节摘要", time: "01:00", quote: "作者愿意付费，也欢迎其他小白关注学习。", reading: "存在明确付费的页面证据，完整口播逐字稿尚未取得。", verbatim: false },
      { label: "连续求助", source: "作者主页另一作品标题", time: "2026.09.09 采集", quote: "Vibe coding、Builder、Agent 有偿！真心换真心！", reading: "两条作品形成连续需求链；该条作品的单独链接尚未解析。", verbatim: true },
    ],
    comments: [
      { quote: "要不我们两个拼个单吧", reading: "存在共同购买的初步意愿，但没有展开具体任务，只能记为 B1。" },
      { quote: "我自己就是用 codex + 各种工具做 opc 公司管理……+ 账号工作台", reading: "这是方案提供者回应，可帮助构想交付形式，不计为第二位买家。" },
    ],
    product: {
      title: "自媒体 AI 工作台 + 首次上手陪跑",
      description: "把选题、素材、脚本和发布准备组织成可完成的步骤，并带创作者用自己的真实内容跑通一次。",
      steps: ["了解现有流程", "配置任务角色", "带做一条内容", "沉淀复用流程"],
      demo: "展示一个真实选题如何经过素材整理、脚本草稿和人工修改，进入待拍摄状态。",
      boundary: "需要继续区分用户愿意购买的是工具、人工陪跑，还是两者结合；目前不能推断订阅意愿。",
    },
    sourceNote: "2026.09.09 自动采集。原视频发布于 2026.07.11。需求正文来自平台章节摘要，评论来自当时可见页面，并非全量评论。",
    url: "https://www.douyin.com/video/7661258876360199433",
  },
  {
    id: "yigou-action",
    creator: "一勾",
    avatar: "勾",
    origin: "素材导入",
    certainty: "待验证",
    category: "知识落地",
    title: "课买了很多，下一步到底该怎么做？",
    summary: "博主描述自己带团队学习、反复买课，却发现方法彼此冲突。问题明确，是否愿意用 AI 解决还没有证据。",
    keyQuote: "我总是在找一套很好的、完美的方法论",
    keySource: "视频 3 · 01:07 · 原始口播转写",
    metric: "待验证",
    metricLabel: "AI 产品购买意愿",
    status: "待补证据",
    statusNote: "这条素材表达的是学习和执行问题，没有主动提出购买 AI 产品，因此保留为产品假设。",
    job: "根据创作者当前阶段、能力和目标，选择适用的方法，并落实为当下能执行的动作。",
    people: "学过多套自媒体方法、却难以判断适用场景的创作者与内容团队。",
    buyer: "潜在使用者明确；AI 产品的购买者与付费意愿未确认。",
    workaround: "继续买课、参加线下学习、带团队听课，再自行比较和试错。",
    cost: "反复投入学习费用和团队时间；素材没有具体金额，课程支出不能替代 AI 产品预算证据。",
    payment: "只有购买课程的行动，没有购买 AI 工具或 AI 陪跑的直接意愿。",
    community: "暂无评论区证据，也没有其他账号的独立复现。",
    grades: ["D2 · 现实投入", "B0 · 单人证据", "A2 · 分析判断", "展示适配 · 中"],
    evidence: [
      { label: "持续困扰", source: "视频 3 · 用户提供", time: "01:04–01:12", quote: "就是我有非常强烈的知识焦虑\n我总是在找一套很好的\n我觉得完美方法论", reading: "问题和场景明确，但这里没有提到 AI。", verbatim: true },
      { label: "团队投入", source: "视频 3 · 用户提供", time: "00:45–00:50", quote: "而且我去上线下课不是我一个人上\n我会带着团队一起去上", reading: "已经为解决问题投入团队时间；不能据此推断愿意购买 AI 产品。", verbatim: true },
      { label: "适用条件", source: "视频 3 · 用户提供", time: "02:13–02:18", quote: "是他面向的人群不同\n画像不同\n阶段不同\n状态不同", reading: "“结合个人阶段做选择”是从原话推导的产品方向。", verbatim: true },
    ],
    comments: [],
    product: {
      title: "创作者阶段诊断与行动建议",
      description: "先了解创作者处境，再给一个当前可以执行的动作，帮助把已有知识落实到具体创作。",
      steps: ["说明当前困扰", "识别适用阶段", "选择一个行动", "根据反馈调整"],
      demo: "输入两个处在不同阶段的创作者资料，对比同一个问题如何得到不同的行动建议。",
      boundary: "先补充 AI 使用意愿和行动效果证据，再决定是否独立做产品。",
    },
    sourceNote: "来源为用户提供的 3.mp4 及其本地转写。未取得公开原视频链接与评论；AI 方案由分析者推导。",
  },
];
