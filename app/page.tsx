"use client";

import { useEffect, useMemo, useState } from "react";
import { demands, type Demand } from "./data";
import { scanSignals, type ScanSignal } from "./scan-data";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    radar: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 19 5M12 3v2M3 12h2M12 19v2M19 12h2"/><circle cx="12" cy="12" r="1"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
    bookmark: <path d="M6 4h12v17l-6-4-6 4Z"/>,
    source: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></>,
    spark: <><path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/><path d="M20 2v4M18 4h4"/></>,
    play: <path d="m8 4 12 8-12 8Z"/>,
    arrow: <path d="M5 12h14m-5-5 5 5-5 5"/>,
    external: <><path d="M14 3h7v7m0-7L10 14"/><path d="M10 4H4v16h16v-6"/></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 16v5h16v-5"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    message: <path d="M4 4h16v13H9l-5 4Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    collapse: <><path d="m14 6-6 6 6 6"/><path d="M20 4v16"/></>,
    expand: <><path d="m10 6 6 6-6 6"/><path d="M4 4v16"/></>,
    rows: <><path d="M5 6h14M5 12h14M5 18h14"/><circle cx="3" cy="6" r=".5" fill="currentColor"/><circle cx="3" cy="12" r=".5" fill="currentColor"/><circle cx="3" cy="18" r=".5" fill="currentColor"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name] ?? paths.spark}</svg>;
}

const demoSteps = ["发现问题", "核对证据", "确认人群", "形成产品"];

function demandMarkdown(d: Demand) {
  return `# ${d.title}\n\n博主：${d.creator}\n来源：${d.origin}\n判断：${d.certainty}\n状态：${d.status}\n\n## 真正的需求\n${d.job}\n\n## 谁需要\n${d.people}\n${d.buyer}\n\n## 当前替代方案\n${d.workaround}\n\n## 付费与群体证据\n${d.payment}\n${d.community}\n\n## 原始证据\n${d.evidence.map(e => `### ${e.label}｜${e.source}｜${e.time}\n${e.verbatim ? "原始转写或发布文本" : "平台摘要，非逐字原话"}\n\n> ${e.quote.replaceAll("\n", "\n> ")}\n\n${e.reading}`).join("\n\n")}\n\n## 产品机会（方案假设）\n${d.product.title}\n${d.product.description}\n${d.product.steps.join(" → ")}\n\n${d.product.boundary}\n\n## 证据覆盖\n${d.grades.join(" / ")}\n${d.sourceNote}\n`;
}

export default function Home() {
  const [selectedId, setSelectedId] = useState(demands[0].id);
  const [filter, setFilter] = useState("全部");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("需求解读");
  const [page, setPage] = useState<"发现" | "扫描" | "收藏" | "来源">("发现");
  const [collapsed, setCollapsed] = useState(true);
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [demo, setDemo] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const value = JSON.parse(localStorage.getItem("demand-radar-saved") || "[]");
        if (Array.isArray(value)) setSaved(value.filter(id => demands.some(d => d.id === id)));
      } catch {}
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("demand-radar-saved", JSON.stringify(saved)); }, [saved, ready]);
  useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(""), 2600); return () => window.clearTimeout(timer); }, [notice]);
  useEffect(() => {
    if (!demo) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDemo(false);
      if (event.key === "ArrowRight") setDemoStep(s => Math.min(3, s + 1));
      if (event.key === "ArrowLeft") setDemoStep(s => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [demo]);

  const visible = useMemo(() => demands.filter(d => {
    const matchesFilter = filter === "全部" || d.certainty === filter;
    const matchesSaved = page !== "收藏" || saved.includes(d.id);
    const text = [d.creator, d.title, d.summary, d.category].join(" ").toLowerCase();
    return matchesFilter && matchesSaved && text.includes(query.trim().toLowerCase());
  }), [filter, page, query, saved]);
  const current = visible.find(d => d.id === selectedId) || visible[0];

  function toggleSave(d: Demand) {
    const exists = saved.includes(d.id);
    setSaved(exists ? saved.filter(id => id !== d.id) : [...saved, d.id]);
    setNotice(exists ? "已取消收藏" : "已收藏到当前浏览器");
  }
  function download(d: Demand) {
    const objectUrl = URL.createObjectURL(new Blob([demandMarkdown(d)], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `${d.creator}_${d.title}.md`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    setNotice("需求卡已导出");
  }

  const pageName = page === "发现" ? "需求发现" : page === "扫描" ? "扫描全量" : page === "收藏" ? "我的收藏" : "素材来源";

  return <div className={`app${collapsed ? " nav-collapsed" : ""}${demo ? " presenting" : ""}`}>
    <aside className="sidebar">
      <div className="side-head"><button className="brand" onClick={() => setPage("发现")}><span className="brand-mark"><Icon name="radar" size={25}/></span><span>需求雷达<small>DEMAND RADAR</small></span></button><button className="collapse-button" aria-label={collapsed ? "展开侧边栏" : "收起侧边栏"} title={collapsed ? "展开侧边栏" : "收起侧边栏"} onClick={() => setCollapsed(value => !value)}><Icon name={collapsed ? "expand" : "collapse"} size={18}/></button></div>
      <p className="nav-label">创作者产品实验室</p>
      <nav>
        <button title="需求发现" className={page === "发现" ? "nav-active" : ""} onClick={() => setPage("发现")}><Icon name="radar"/><b>需求发现</b><span>3</span></button>
        <button title="扫描全量" className={page === "扫描" ? "nav-active" : ""} onClick={() => setPage("扫描")}><Icon name="rows"/><b>扫描全量</b><span>115</span></button>
        <button title="我的收藏" className={page === "收藏" ? "nav-active" : ""} onClick={() => setPage("收藏")}><Icon name="bookmark"/><b>我的收藏</b><span>{saved.length}</span></button>
        <button title="素材来源" className={page === "来源" ? "nav-active" : ""} onClick={() => setPage("来源")}><Icon name="source"/><b>素材来源</b></button>
      </nav>
      <div className="sidebar-story"><Icon name="radar" size={48}/><strong>让真实求助，被看见。</strong><p>从博主的公开表达里，找到值得解决的问题。</p></div>
      <div className="audience"><span>创</span><div>短视频知识博主<small>当前关注人群</small></div></div>
    </aside>

    <main>
      <header className="topbar"><span>工作空间　/　<strong>{pageName}</strong></span><div><span className="dataset"><i/>115 条扫描记录已接入</span>{current && page !== "来源" && page !== "扫描" && <button className="primary" onClick={() => { setDemo(true); setDemoStep(0); }}><Icon name="play" size={15}/>演示模式</button>}</div></header>

      {page === "来源" ? <SourcePage onOpen={() => { setPage("发现"); setSelectedId(demands[0].id); setTab("原始证据"); }} onScan={() => setPage("扫描")}/>
      : page === "扫描" ? <SignalsPage/>
      : <>
        <section className="heading"><div><p>FROM SIGNALS TO OPPORTUNITIES</p><h1>{page === "收藏" ? "值得继续做的需求" : "博主的真实问题，你的下一个产品。"}</h1><span>115 条扫描结果经过筛选、取证，形成 1 条自动需求链；另有 2 条来自一勾素材。</span></div><div className="count"><strong>{page === "收藏" ? saved.length : "115"}</strong><small>{page === "收藏" ? "已收藏需求" : "条原始扫描记录"}</small></div></section>
        {page === "发现" && <ScanFunnel onScan={() => setPage("扫描")}/>}
        <section className="workspace">
          <div className="results">
            <div className="controls"><div><strong>{page === "收藏" ? "收藏夹" : "发现结果"}</strong><span>{visible.length} 条</span></div><label><Icon name="search" size={17}/><input aria-label="搜索需求" value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索需求或博主"/></label><div className="filters">{["全部", "明确需求", "待验证"].map(item => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
            <div className="result-list">{visible.map(d => <button key={d.id} className={current?.id === d.id ? "result-card active" : "result-card"} onClick={() => { setSelectedId(d.id); setTab("需求解读"); }}><div className="creator"><span className={d.avatar === "T" ? "avatar blue" : "avatar"}>{d.avatar}</span><strong>@{d.creator}</strong><small>{d.origin}</small></div><h2>{d.title}</h2><p>{d.summary}</p><div className="card-flags"><span className={d.certainty === "明确需求" ? "confirmed" : "pending"}><i/>{d.certainty}</span><span>{d.evidence.length + d.comments.length} 组证据 <Icon name="arrow" size={14}/></span></div></button>)}</div>
            {!visible.length && <div className="empty"><Icon name={page === "收藏" ? "bookmark" : "search"} size={35}/><strong>{page === "收藏" && !saved.length ? "收藏夹还是空的" : "没有匹配的需求"}</strong><p>回到需求列表，选择一条值得继续研究的需求。</p><button onClick={() => { setPage("发现"); setQuery(""); setFilter("全部"); }}>查看全部需求</button></div>}
            <p className="result-foot"><Icon name="source" size={14}/>1 条自动发现 · 2 条来自导入素材</p>
          </div>
          {current ? <DemandDetail demand={current} tab={tab} setTab={setTab} saved={saved.includes(current.id)} onSave={() => toggleSave(current)} onDownload={() => download(current)}/> : <div className="no-detail"><Icon name="radar" size={60}/><p>选择一条需求查看证据。</p></div>}
        </section>
      </>}
      <footer><span>每条线索都有出处，每个机会都有边界。</span><span>115 条扫描记录 · 109 条去重 · 3 条需求卡</span></footer>
    </main>
    {notice && <div className="notice"><Icon name="check" size={16}/>{notice}</div>}
    {demo && current && <Demo demand={current} step={demoStep} setStep={setDemoStep} select={id => { setSelectedId(id); setDemoStep(0); }} close={() => setDemo(false)}/>}
  </div>;
}

function DemandDetail({ demand: d, tab, setTab, saved, onSave, onDownload }: { demand: Demand; tab: string; setTab: (v: string) => void; saved: boolean; onSave: () => void; onDownload: () => void }) {
  return <article className="detail">
    <div className="detail-top"><div><span>{d.category}</span><small>DEMAND {String(demands.indexOf(d) + 1).padStart(3, "0")}</small></div><div><button className={saved ? "icon saved" : "icon"} aria-label="收藏需求" onClick={onSave}><Icon name="bookmark" size={18}/></button><button className="icon" aria-label="导出需求卡" onClick={onDownload}><Icon name="download" size={18}/></button></div></div>
    <h2 className="detail-title">{d.title}</h2>
    <div className="byline"><span className={d.avatar === "T" ? "avatar small blue" : "avatar small"}>{d.avatar}</span><strong>@{d.creator}</strong><span>· {d.origin}</span><em>{d.status}</em>{d.url && <a href={d.url} target="_blank" rel="noreferrer">原视频 <Icon name="external" size={13}/></a>}</div>
    <div className="quote"><div><small>{d.id === "tong-workflow" ? "评论里的需求信号" : "让雷达停下来的那句话"}</small><blockquote>“{d.keyQuote}”</blockquote><span>{d.keySource}</span></div><div><strong>{d.metric}</strong><span>{d.metricLabel}</span></div></div>
    <div className="tabs" role="tablist">{["需求解读", "原始证据", "产品机会"].map(item => <button key={item} role="tab" aria-selected={tab === item} onClick={() => setTab(item)}>{item}{item === "原始证据" && <span>{d.evidence.length + d.comments.length}</span>}</button>)}</div>
    <div className="tab-content">
      {tab === "需求解读" && <Interpretation d={d} setTab={setTab}/>}
      {tab === "原始证据" && <EvidenceView d={d}/>}
      {tab === "产品机会" && <ProductView d={d} onDownload={onDownload}/>}
    </div>
  </article>;
}

function Interpretation({ d, setTab }: { d: Demand; setTab: (v: string) => void }) {
  return <><section className="job"><h3><Icon name="spark" size={16}/>真正想完成的事</h3><p>{d.job}</p></section><div className="facts"><section><h3><Icon name="user" size={16}/>谁需要它</h3><p>{d.people}</p><small>{d.buyer}</small></section><section><h3><Icon name="source" size={16}/>现在怎么解决</h3><p>{d.workaround}</p><small>{d.cost}</small></section></div><div className="signal-summary"><section><span className="signal-icon green"><Icon name="check" size={17}/></span><div><h3>付费证据</h3><p>{d.payment}</p></div></section><section><span className="signal-icon"><Icon name="message" size={17}/></span><div><h3>还有谁需要</h3><p>{d.community}</p></div></section></div><button className="product-preview" onClick={() => setTab("产品机会")}><Icon name="spark" size={22}/><div><small>可以从这个产品开始 · 方案假设</small><strong>{d.product.title}</strong></div><Icon name="arrow"/></button><p className="status"><strong>{d.status}</strong>{d.statusNote}</p></>;
}

function EvidenceView({ d }: { d: Demand }) {
  return <><div className="tab-intro"><h3>沿着证据，回到真实表达。</h3><p>口播、平台摘要和评论分别标明来源。</p></div><div className="timeline">{d.evidence.map((e, i) => <section key={e.label}><span className="index">{String(i + 1).padStart(2, "0")}</span><div><div className="evidence-head"><strong>{e.label}</strong><span>{e.time}</span></div><small>{e.source} · {e.verbatim ? "原始文本" : "平台摘要，非逐字原话"}</small><blockquote className={e.verbatim ? "" : "summary-quote"}>{e.quote}</blockquote><p><Icon name="spark" size={14}/>{e.reading}</p></div></section>)}</div><div className="comments"><h3><Icon name="message" size={17}/>评论区的声音 <span>{d.comments.length}</span></h3>{d.comments.length ? d.comments.map((c, i) => <section key={i}><span>{i + 1}</span><div><blockquote>{c.quote}</blockquote><p>{c.reading}</p></div></section>) : <p className="no-comments">此案例暂未采集评论证据，不推断群体购买意愿。</p>}</div><p className="provenance">{d.sourceNote}</p></>;
}

function ProductView({ d, onDownload }: { d: Demand; onDownload: () => void }) {
  return <><div className="tab-intro"><span className="idea-label">基于证据的产品构想</span><h3 className="product-title">{d.product.title}</h3><p>{d.product.description}</p></div><div className="steps">{d.product.steps.map((step, i) => <div key={step}><span>0{i + 1}</span><strong>{step}</strong></div>)}</div><section className="demo-idea"><h3><Icon name="play" size={16}/>如果把这个产品录给博主看</h3><p>{d.product.demo}</p></section><section className="boundary"><strong>{d.certainty === "待验证" ? "先验证什么" : "交付时要守住的边界"}</strong><p>{d.product.boundary}</p></section><div className="grades">{d.grades.map(g => <span key={g}>{g}</span>)}</div><button className="primary export" onClick={onDownload}><Icon name="download" size={16}/>导出需求与产品方向</button></>;
}

function ScanFunnel({ onScan }: { onScan: () => void }) {
  const steps = [
    ["115", "原始搜索卡"],
    ["109", "去重记录"],
    ["3", "规则候选"],
    ["2", "人工有效视频"],
    ["1", "自动需求链"],
  ];
  return <section className="funnel" aria-label="需求筛选漏斗"><div className="funnel-copy"><strong>数据不是只有 3 条。</strong><span>3 条是最终展示的需求卡；完整 115 条扫描记录均可查看。</span></div><div className="funnel-steps">{steps.map(([value, label], index) => <div key={label}><strong>{value}</strong><span>{label}</span>{index < steps.length - 1 && <Icon name="arrow" size={14}/>}</div>)}</div><button onClick={onScan}>查看扫描全量 <Icon name="arrow" size={15}/></button></section>;
}

function SignalsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"全部" | ScanSignal["status"]>("全部");
  const [limit, setLimit] = useState(40);
  const counts = useMemo(() => ({
    all: scanSignals.length,
    candidate: scanSignals.filter(item => item.status === "规则候选").length,
    review: scanSignals.filter(item => item.status === "待人工复核").length,
    excluded: scanSignals.filter(item => item.status === "已排除").length,
    resolved: scanSignals.filter(item => item.videoUrl).length,
  }), []);
  const filtered = useMemo(() => scanSignals.filter(item => {
    const matchesStatus = status === "全部" || item.status === status;
    const haystack = `${item.creator} ${item.caption} ${item.query}`.toLowerCase();
    return matchesStatus && haystack.includes(query.trim().toLowerCase());
  }), [query, status]);
  const visible = filtered.slice(0, limit);
  const statusClass = (item: ScanSignal) => item.status === "规则候选" ? "candidate" : item.status === "待人工复核" ? "review" : "excluded";

  return <section className="scan-page"><div className="scan-heading"><div><p className="overline">FULL SCAN · 2026.09.09</p><h1>115 条扫描记录，一条都没藏。</h1><p>这里展示代码从抖音搜索页拿到的完整记录。搜索命中不是需求，必须经过排噪、人工复核和深度取证。只有完成来源解析的记录才提供原视频链接，未取得链接的记录不会用会变化的关键词搜索页代替。</p></div><div className="scan-total"><strong>115</strong><span>原始记录</span></div></div><div className="scan-metrics"><article><span>去重后</span><strong>109</strong><small>6 条跨关键词重复</small></article><article><span>规则候选</span><strong>{counts.candidate}</strong><small>关键词规则命中</small></article><article><span>待人工复核</span><strong>{counts.review}</strong><small>有信号但不是明确求助</small></article><article><span>已排除</span><strong>{counts.excluded}</strong><small>弱信号、教程或搜索联想</small></article><article className="accent"><span>原视频已定位</span><strong>{counts.resolved}</strong><small>已验证具体 video ID</small></article></div><div className="scan-panel"><div className="scan-controls"><label><Icon name="search" size={18}/><input aria-label="搜索扫描记录" value={query} onChange={event => { setQuery(event.target.value); setLimit(40); }} placeholder="搜索博主、标题或关键词"/></label><div className="scan-filters">{(["全部", "规则候选", "待人工复核", "已排除"] as const).map(item => <button key={item} className={status === item ? "active" : ""} onClick={() => { setStatus(item); setLimit(40); }}>{item}<span>{item === "全部" ? counts.all : item === "规则候选" ? counts.candidate : item === "待人工复核" ? counts.review : counts.excluded}</span></button>)}</div></div><div className="scan-table" role="table" aria-label="完整扫描记录"><div className="scan-row scan-table-head" role="row"><span>#</span><span>博主与搜索词</span><span>搜索卡内容</span><span>信号</span><span>判断</span></div>{visible.map(item => <div className="scan-row" role="row" key={`${item.id}-${item.row}`}><span className="row-number">{String(item.row).padStart(3, "0")}</span><div className="scan-creator"><strong>{item.creator}</strong><span>{item.query}</span><small>{item.published} · {item.duration} · 互动 {item.engagement}</small></div><div className="scan-caption"><p>{item.caption}</p>{item.videoUrl ? <a href={item.videoUrl} target="_blank" rel="noreferrer">打开原视频 <Icon name="external" size={12}/></a> : <span className="source-missing">原视频链接未取得</span>}</div><div className="scan-score"><strong>{item.score}</strong><span>{item.signals.length ? item.signals.join(" · ") : "无强信号"}</span></div><div className="scan-decision"><span className={statusClass(item)}>{item.status}</span><p>{item.reason}</p></div></div>)}</div>{visible.length < filtered.length && <button className="load-more" onClick={() => setLimit(value => value + 40)}>继续显示 {Math.min(40, filtered.length - visible.length)} 条<span>已显示 {visible.length} / {filtered.length}</span></button>}{!filtered.length && <div className="scan-empty">没有符合当前筛选条件的记录。</div>}</div><div className="scan-explain"><Icon name="spark" size={18}/><p><strong>为什么 115 条最后只有 1 条自动需求链？</strong>其中大量是教程、营销内容、泛 AI 讨论和搜索联想词；规则候选 3 条经人工复核后，两条 TONG 视频合并为同一需求，另一条是经验分享误报。需求库宁可少，也不把“提到 AI”伪装成“愿意购买”。</p></div></section>;
}

function SourcePage({ onOpen, onScan }: { onOpen: () => void; onScan: () => void }) {
  return <section className="sources"><p className="overline">EVIDENCE LIBRARY</p><h1>每一个判断，都有来处。</h1><p>本页使用已经采集和转写的真实素材，不会在访客打开页面时实时扫描抖音。</p><div className="source-grid"><article><span>代码扫描 · 3 个关键词</span><h2>115 条原始搜索卡</h2><p>完整保留标题、博主、日期、互动标签、命中信号和排除原因；去重后为 109 条。</p><button onClick={onScan}>查看全部扫描记录 <Icon name="arrow" size={15}/></button></article><article><span>自动发现 · 抖音公开页面</span><h2>TONG 的公开求助</h2><p>代码取得原视频、平台章节摘要、可见评论与主页快照，合并成一条需求链。</p><a href={demands[1].url} target="_blank" rel="noreferrer">打开原视频 <Icon name="external" size={14}/></a></article><article><span>素材导入 · 3 条视频</span><h2>一勾的求助与后续反馈</h2><p>用户提供三条视频。前两条合并为一条明确需求，第三条形成一条待验证方向。</p><button onClick={onOpen}>查看转写摘录 <Icon name="arrow" size={15}/></button></article></div><div className="source-note"><Icon name="source"/><p>口播转写可能存在同音字错误，展示时做了少量语义校正，原始转写仍保留在本地。页面会明确区分原话、平台摘要和分析判断。</p></div></section>;
}

function Demo({ demand: d, step, setStep, select, close }: { demand: Demand; step: number; setStep: (v: number) => void; select: (v: string) => void; close: () => void }) {
  return <div className="demo" role="dialog" aria-modal="true" aria-label="需求发现演示"><header><div className="brand"><span className="brand-mark"><Icon name="radar" size={24}/></span><span>需求雷达</span><small>真实案例演示</small></div><button onClick={close}>退出演示 <Icon name="close" size={16}/></button></header><div className="demo-layout"><aside><p>FOLLOW THE EVIDENCE</p><h2>一句求助，<br/>如何变成<br/><em>产品机会。</em></h2><label>演示案例<select value={d.id} onChange={e => select(e.target.value)}>{demands.map(item => <option key={item.id} value={item.id}>{item.creator} · {item.category}</option>)}</select></label><small>左右方向键也可以切换步骤。</small></aside><main><nav>{demoSteps.map((name, i) => <button key={name} className={step === i ? "active" : step > i ? "done" : ""} onClick={() => setStep(i)}><span>{step > i ? <Icon name="check" size={13}/> : i + 1}</span>{name}</button>)}</nav><article className="demo-card"><small>@{d.creator} · {d.origin} · {d.certainty}</small><h3>{demoSteps[step]}</h3>{step === 0 && <><blockquote>“{d.keyQuote}”</blockquote><p>{d.keySource}</p><div className="demo-callout">{d.job}</div></>}{step === 1 && <div className="demo-evidence">{d.evidence.slice(0, 3).map(e => <section key={e.label}><span>{e.label}<small>{e.time}</small></span><p>{e.quote}</p><small>{e.source}</small></section>)}</div>}{step === 2 && <><div className="demo-callout"><span>目标人群</span>{d.people}</div><div className="demo-callout secondary"><span>群体证据</span>{d.community}</div><p>{d.statusNote}</p></>}{step === 3 && <><h4>{d.product.title}</h4><p className="product-copy">{d.product.description}</p><div className="demo-flow">{d.product.steps.map((item, i) => <span key={item}><b>0{i + 1}</b>{item}</span>)}</div><small>产品构想 · 尚未在此页面实现</small></>}<div className="demo-caption"><Icon name="spark" size={20}/>{step === 0 ? "雷达先捕捉明确求助、现实行动和付费信号。" : step === 1 ? "每个判断都能回到具体来源，推断不会伪装成原话。" : step === 2 ? "个人需求和群体共性分开判断，避免把一个案例夸成市场验证。" : "证据决定产品从哪里开始，也决定哪些话不能承诺。"}</div></article><div className="demo-controls"><span>0{step + 1}<small> / 04</small></span><div><button disabled={step === 0} onClick={() => setStep(step - 1)}>上一步</button><button className="next" onClick={() => step === 3 ? close() : setStep(step + 1)}>{step === 3 ? "回到需求详情" : "继续查看"}<Icon name="arrow" size={16}/></button></div></div></main></div></div>;
}
