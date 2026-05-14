import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  MessageSquareText,
  Network,
  Presentation,
  ShieldCheck,
  Sparkles,
  Table2,
  UsersRound
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import "./styles.css";

const agents = [
  {
    name: "Market Researcher",
    zh: "行业研究与同业比较",
    week: "W2",
    mode: "重点实作",
    data: "公司基本信息、行业分类、财务指标、行情数据",
    output: "同业比较简报",
    color: "#0f9f8f"
  },
  {
    name: "Earnings Reviewer",
    zh: "上市公司业绩变化解读",
    week: "W3",
    mode: "重点实作",
    data: "利润表、现金流量表、基础财务指标",
    output: "业绩点评 memo",
    color: "#de5b45"
  },
  {
    name: "Valuation Reviewer",
    zh: "相对估值复核",
    week: "W4",
    mode: "重点实作",
    data: "PE、PB、PS、ROE、市值、营收增速",
    output: "估值复核 memo",
    color: "#4f6fd8"
  },
  {
    name: "Model Builder",
    zh: "简化财务模型与情景预测",
    week: "W5",
    mode: "重点实作",
    data: "近 3 年历史财务摘要、收入、净利润、净利率",
    output: "三情景简化模型表",
    color: "#d08a1f"
  },
  {
    name: "Pitch Agent",
    zh: "一页金融 Pitch Brief",
    week: "W6",
    mode: "重点实作",
    data: "公司画像、财务表现、同业对比、风险提示",
    output: "一页 Pitch Brief",
    color: "#2f8a4c"
  },
  {
    name: "Statement Auditor",
    zh: "财务异常检查与复核",
    week: "W7",
    mode: "重点实作",
    data: "应收账款、存货、毛利率、资产负债率、审计意见",
    output: "财务异常检查报告",
    color: "#8d5bb8"
  },
  {
    name: "Meeting Prep Agent",
    zh: "财富管理会前客户简报",
    week: "项目可选",
    mode: "拓展选题",
    data: "客户画像、持仓、风险偏好、沟通记录",
    output: "会前准备简报",
    color: "#5c7c87"
  },
  {
    name: "KYC Screener",
    zh: "KYC 文件规则检查",
    week: "项目可选",
    mode: "拓展选题",
    data: "客户资料、规则清单、缺失项标记",
    output: "KYC 检查清单",
    color: "#bc6c25"
  },
  {
    name: "GL Reconciler",
    zh: "总账对账与差异追踪",
    week: "需内部数据",
    mode: "了解型",
    data: "总账、明细账、差异追踪表",
    output: "对账差异说明",
    color: "#64748b"
  },
  {
    name: "Month-End Closer",
    zh: "月结流程与差异说明",
    week: "需内部数据",
    mode: "了解型",
    data: "预提、结转、月结检查项",
    output: "月结事项说明",
    color: "#7c6f64"
  }
];

const weeks = [
  ["W1", "AI 演进、Agent 基础与 10 个金融 Agent 场景地图", "Agent 场景卡", "K1 K2 K3 / C1"],
  ["W2", "Market Researcher：行业研究与同业比较", "Market Researcher Lite 简报", "K3 K4 / C1-C4"],
  ["W3", "Earnings Reviewer：上市公司业绩变化解读", "业绩点评 memo", "K4 K5 / C2-C5"],
  ["W4", "Valuation Reviewer：相对估值复核", "估值复核 memo", "K4 K5 / C2-C5"],
  ["W5", "Model Builder：简化财务模型与情景预测", "简化模型表", "K4 K5 / C2-C5"],
  ["W6", "Pitch Agent：一页金融 Pitch Brief", "一页金融简报", "K3-K5 / C1 C3-C5"],
  ["W7", "Statement Auditor：财务异常检查与复核", "异常检查报告", "K4 K5 / C2-C5"],
  ["W8", "小组项目展示与课程总结", "最终项目包与展示", "K2 K3 K5 / C1-C5"]
];

const assessment = [
  { item: "考勤与课堂参与", short: "考勤", value: 10, color: "#0f9f8f" },
  { item: "平时作业", short: "作业", value: 40, color: "#4f6fd8" },
  { item: "最终小组项目", short: "项目", value: 40, color: "#de5b45" },
  { item: "小组展示", short: "展示", value: 10, color: "#d08a1f" }
];

const projectRubric = [
  ["Agent 场景定义清楚", 6],
  ["金融问题定义合理", 6],
  ["数据选择与说明完整", 8],
  ["Skill Prompt 设计清楚", 6],
  ["Agent 输出产物完整", 8],
  ["分析逻辑合理", 6],
  ["质量检查与风险边界明确", 8],
  ["展示表达清楚", 4]
];

const sampleCompanies = [
  { name: "招商银行", code: "600036", industry: "银行", focus: "盈利能力、资产质量、估值倍数" },
  { name: "宁德时代", code: "300750", industry: "电力设备", focus: "收入增长、毛利率、同业比较" },
  { name: "贵州茅台", code: "600519", industry: "食品饮料", focus: "净利率、现金流、估值复核" }
];

const resources = [
  ["Claude 10 个金融 Agent 场景地图", "用于第 1 周导入和最终选题参考"],
  ["6 个重点 Agent Lite 课堂讲义", "对应第 2-7 周轻量实作"],
  ["CSMAR 数据字段说明样例", "帮助学生理解公司、年份、字段和口径"],
  ["Agent Card / Data Card / Skill Prompt 模板", "作为小组项目的过程性证据"],
  ["Quality Check 表与项目 Rubric", "支撑可检查、可解释、可复核的输出"]
];

const navItems = [
  ["overview", "课程概览"],
  ["agents", "Agent 地图"],
  ["schedule", "教学安排"],
  ["studio", "项目工作台"],
  ["assessment", "考核资源"]
];

function App() {
  const [selectedAgent, setSelectedAgent] = useState(agents[0].name);
  const [selectedCompany, setSelectedCompany] = useState(sampleCompanies[0].name);

  const agent = useMemo(
    () => agents.find((item) => item.name === selectedAgent) ?? agents[0],
    [selectedAgent]
  );
  const company = useMemo(
    () => sampleCompanies.find((item) => item.name === selectedCompany) ?? sampleCompanies[0],
    [selectedCompany]
  );

  const projectPrompt = `你是 ${agent.name}（${agent.zh}）。请基于教学样例数据，为 ${company.name}（${company.code}，${company.industry}）完成轻量版金融 Agent 输出。任务聚焦：${company.focus}。请按“输入数据—工作流—核心发现—存疑事项—人工复核点—课程学习用途说明”的结构输出，所有结论需要回到输入数据。`;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#overview" aria-label="返回课程概览">
          <span className="brand-mark"><BrainCircuit size={22} /></span>
          <span>金融智能体设计与应用</span>
        </a>
        <nav>
          {navItems.map(([href, label]) => (
            <a key={href} href={`#${href}`}>{label}</a>
          ))}
        </nav>
      </header>

      <section className="dashboard" id="overview">
        <div className="intro">
          <p className="eyebrow"><Sparkles size={16} /> 校级重点课程建设 · 微课程</p>
          <h1>金融智能体设计与应用</h1>
          <p className="tagline">把真实金融工作流拆成可复核的 AI Agent 项目</p>
          <p className="lead">
            课程面向本科生，以结构化上市公司数据为主要输入，围绕 10 类金融 Agent 场景，
            训练学生完成金融问题定义、数据口径整理、Skill Prompt 设计、输出质量检查与展示表达。
          </p>
          <div className="quick-facts" aria-label="课程基本信息">
            <div><strong>1 学分</strong><span>微课程</span></div>
            <div><strong>8 周</strong><span>项目化组织</span></div>
            <div><strong>10 类</strong><span>金融 Agent 场景</span></div>
            <div><strong>6 个</strong><span>重点 Agent Lite</span></div>
          </div>
        </div>
        <div className="operations-panel" aria-label="课程运营面板">
          <div className="panel-head">
            <LayoutDashboard size={20} />
            <span>Course Operating System</span>
          </div>
          <div className="flow-row">
            <FlowStep icon={<FileText size={18} />} label="金融问题" />
            <ArrowRight size={18} />
            <FlowStep icon={<Database size={18} />} label="结构化数据" />
            <ArrowRight size={18} />
            <FlowStep icon={<MessageSquareText size={18} />} label="Skill Prompt" />
            <ArrowRight size={18} />
            <FlowStep icon={<ClipboardCheck size={18} />} label="复核产物" />
          </div>
          <div className="mini-metrics">
            <Metric icon={<BookOpen />} label="课程资源" value="讲义 + 模板 + 数据包" />
            <Metric icon={<UsersRound />} label="团队建设" value="汪小圈 / 刘凌" />
            <Metric icon={<ShieldCheck />} label="输出标准" value="可检查 · 可解释 · 可复核" />
          </div>
        </div>
      </section>

      <section className="band outcome-band">
        <div className="section-title">
          <p className="eyebrow"><GraduationCap size={16} /> 学习产出</p>
          <h2>课程围绕“会用、会拆、会查、会讲”组织</h2>
        </div>
        <div className="outcomes">
          {[
            ["会用", "理解金融 Agent 的模型、数据、工具和工作流组成"],
            ["会拆", "把金融业务问题拆解为输入、步骤、输出和复核点"],
            ["会查", "用 Quality Check 识别数据缺口、幻觉和逻辑跳跃"],
            ["会讲", "用项目展示说明场景价值、方法设计和适用范围"]
          ].map(([title, text]) => (
            <article className="outcome" key={title}>
              <BadgeCheck size={22} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="agents">
        <div className="section-title">
          <p className="eyebrow"><Network size={16} /> Agent Scene Map</p>
          <h2>10 个金融 Agent 场景地图</h2>
          <p>重点 Agent 以公开开源金融服务模板为参照，结合上市公司结构化数据进行本科生轻量化改造。</p>
        </div>
        <div className="agent-grid">
          {agents.map((item) => (
            <article className="agent-card" key={item.name} style={{ "--accent": item.color }}>
              <div className="agent-top">
                <span>{item.week}</span>
                <small>{item.mode}</small>
              </div>
              <h3>{item.name}</h3>
              <p className="agent-zh">{item.zh}</p>
              <p><strong>数据：</strong>{item.data}</p>
              <p><strong>产物：</strong>{item.output}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split" id="schedule">
        <div>
          <div className="section-title compact">
            <p className="eyebrow"><CalendarDays size={16} /> 8-Week Sprint</p>
            <h2>教学安排</h2>
            <p>第 1 周建立场景地图，第 2-7 周完成重点 Agent Lite 实作，第 8 周展示最终项目。</p>
          </div>
          <div className="timeline">
            {weeks.map(([week, title, deliverable, goals]) => (
              <article className="week-row" key={week}>
                <div className="week-badge">{week}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{deliverable}</p>
                  <span>{goals}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="chart-panel">
          <div className="panel-head">
            <BarChart3 size={20} />
            <span>考核权重</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={assessment} margin={{ top: 16, right: 8, bottom: 8, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d8dfdc" />
              <XAxis dataKey="short" tickLine={false} axisLine={false} interval={0} tick={{ fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {assessment.map((entry) => <Cell key={entry.item} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="studio" id="studio">
        <div className="section-title">
          <p className="eyebrow"><Table2 size={16} /> Project Studio</p>
          <h2>轻量项目工作台</h2>
          <p>选择一个 Agent 和一家公司，生成课堂项目的起步 Prompt。当前使用教学样例公司，后续可替换为 CSMAR 或教师数据包。</p>
        </div>
        <div className="studio-grid">
          <div className="control-panel">
            <label>
              <span>选择 Agent</span>
              <select value={selectedAgent} onChange={(event) => setSelectedAgent(event.target.value)}>
                {agents.slice(0, 6).map((item) => (
                  <option key={item.name} value={item.name}>{item.name} · {item.zh}</option>
                ))}
              </select>
            </label>
            <label>
              <span>选择教学样例公司</span>
              <select value={selectedCompany} onChange={(event) => setSelectedCompany(event.target.value)}>
                {sampleCompanies.map((item) => (
                  <option key={item.code} value={item.name}>{item.name}（{item.code}）</option>
                ))}
              </select>
            </label>
            <div className="studio-meta">
              <p><strong>数据方向：</strong>{agent.data}</p>
              <p><strong>输出产物：</strong>{agent.output}</p>
              <p><strong>公司关注：</strong>{company.focus}</p>
            </div>
          </div>
          <div className="prompt-panel">
            <div className="panel-head">
              <MessageSquareText size={20} />
              <span>Skill Prompt Starter</span>
            </div>
            <p>{projectPrompt}</p>
            <div className="check-list">
              {["数据来源与年份", "至少 3 个核心指标", "工作流步骤", "证据与复核点", "课程学习用途说明"].map((item) => (
                <span key={item}><CheckCircle2 size={16} /> {item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="content-section split" id="assessment">
        <div>
          <div className="section-title compact">
            <p className="eyebrow"><LineChart size={16} /> Rubric</p>
            <h2>最终项目评分要点</h2>
          </div>
          <table className="rubric-table">
            <thead>
              <tr><th>评分项</th><th>分值</th></tr>
            </thead>
            <tbody>
              {projectRubric.map(([label, score]) => (
                <tr key={label}><td>{label}</td><td>{score}</td></tr>
              ))}
              <tr className="total"><td>合计</td><td>50</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <div className="section-title compact">
            <p className="eyebrow"><Presentation size={16} /> Resource Pack</p>
            <h2>自编讲义与资源包</h2>
          </div>
          <div className="resource-list">
            {resources.map(([title, text]) => (
              <article key={title}>
                <FileText size={18} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <p>上海对外经贸大学 · 金融管理学院</p>
        <p>课程负责人：汪小圈；团队成员：刘凌等。网站为课程建设原型，可继续接入学习通、思源学堂和课程数据包。</p>
      </footer>
    </main>
  );
}

function FlowStep({ icon, label }) {
  return (
    <div className="flow-step">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function Metric({ icon, label, value }) {
  return (
    <div className="metric">
      {React.cloneElement(icon, { size: 18 })}
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
