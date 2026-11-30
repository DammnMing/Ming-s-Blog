import type { Persona } from "../components/PersonaContext.js";

export interface HighlightItem {
  label: string;
  value: string;
  desc: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface ProjectArchLayer {
  idx: string;
  layer: string;
  spec: string;
  metric: string;
}

export interface ProjectArchitecture {
  endpoint: string;
  status: string;
  layers: ProjectArchLayer[];
}

export interface ShowcaseProject {
  id: number;
  slug: string;
  title: string;
  category: "manga" | "dev";
  role: string;
  tagline: string;
  episodes: string;
  team: string;
  result: string;
  tags: string[];
  featured: boolean;
  mediaUrl: string;
  mediaType: "image" | "video";
  /** 预留：后续接入阿里云 OSS + CDN 后的视频播放地址 */
  videoUrl?: string;
  /** 预留：视频封面图 */
  posterUrl?: string;
  /** 工程项目分层架构拓扑数据（用于蓝黑架构视图与脱敏项目展示） */
  architecture?: ProjectArchitecture;
}

export interface ResumeWorkExp {
  company: string;
  period: string;
  role: string;
  points: string[];
}

export interface ResumeEducation {
  period: string;
  school: string;
  desc: string;
}

export interface AigcResumeData {
  id: "aigc";
  label: string;
  title: string;
  summary: string;
  highlights: HighlightItem[];
  workExperience: ResumeWorkExp[];
  works: { name: string; role: string; result: string }[];
  abilities: { item: string; desc: string }[];
  education: ResumeEducation[];
  certs: string;
}

export interface DevResumeData {
  id: "dev";
  label: string;
  title: string;
  summary: string;
  highlights: HighlightItem[];
  workExperience: ResumeWorkExp[];
  projects: { name: string; role: string; points: string[] }[];
  techStack: { cat: string; items: string }[];
  education: ResumeEducation[];
  certs: string;
}

export interface PersonaHomeCopy {
  badge: string;
  headlineTop: string;
  headlineAccent: string;
  lead: string;
  highlights: HighlightItem[];
  featuredTitle: string;
  featuredSubtitle: string;
  ctaTitle: string;
  ctaDesc: string;
}

export const SHOWCASE_PROFILE = {
  name: "李佳铭",
  siteName: "SubMing.Top",
  titles: ["AIGC 漫剧制片人", "全栈开发工程师"],
  location: "杭州",
  email: "jming2568@gmail.com",
  github: "github.com/DammnMing",
  githubUrl: "https://github.com/DammnMing",
  avatarUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786664462819-rgt9dq.jpg",
  certPhotoUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786664475262-p8zhf5.jpg",
  bioShort:
    "当过两年西藏武警，转行自学全栈，入职 9 个月从漫剧制作一线干到技术部负责人——产线缺什么效率工具，我就自己写一个。",
};

export const PERSONA_HOME_COPY: Record<Persona, PersonaHomeCopy> = {
  aigc: {
    badge: "AIGC 漫剧制片 × 自研生产引擎",
    headlineTop: "让想象力，",
    headlineAccent: "成为工业流水线。",
    lead: "从单部破百万收藏的 64 集爆款，到并行交付 400 余集的长篇产线——我不只把故事拍成画面，更自己写下支撑它运转的代码。",
    highlights: [
      { label: "红果收藏", value: "100万+", desc: "《重生之一条蛇》首月交付爆款" },
      { label: "累计产出", value: "400+ 集", desc: "6+ 部漫剧并行统筹交付" },
      { label: "制作降本", value: "约 30%", desc: "自研平台替代繁琐手工流转" },
      { label: "9 个月两连升", value: "制作→技术负责人", desc: "懂内容现场更懂落地效率" },
    ],
    featuredTitle: "镇馆代表作与产线实践",
    featuredSubtitle: "从破亿播放的爆款片场，到把单集成本打下来 30% 的内部引擎",
    ctaTitle: "既能把控成片质感，也能搭起降本产线。",
    ctaDesc: "完整的 6 部漫剧统筹细节、五步制片 SOP 与团队交付履历已整理在正式简历；想直接审片与看工程实绩，请进作品集。",
  },
  dev: {
    badge: "AI-NATIVE FULLSTACK × PRODUCTION PIPELINE",
    headlineTop: "不为演示写代码，",
    headlineAccent: "只为产线造引擎。",
    lead: "懂业务的 AI 驱动型全栈开发者。独立交付支撑 30 人日常生产的 AIGC 中台，擅长借助 AI 工程化工作流，将团队真实卡点快速转化为可量化的降本工具。",
    highlights: [
      { label: "生产级落地", value: "30 人日用", desc: "日流水三千+，已获国家软件著作权" },
      { label: "业务实效", value: "降本 ~30%", desc: "素材生成到成片交付全链路闭环" },
      { label: "交付质量", value: "96 项全绿", desc: "自动化验收测试与容器化上线" },
      { label: "AI 工程协作", value: "AI 工作流", desc: "善用 AI 编程极速原型到生产交付" },
    ],
    featuredTitle: "核心系统与跨界交付",
    featuredSubtitle: "先看多人协作生产级异步中台与三端商业交付，用真实上线结果说话",
    ctaTitle: "找一个懂业务、能用 AI 极速交付生产工具的开发者？",
    ctaDesc: "项目落地细节、AI 工程化工作流、运维与服役履历均在正式简历页，支持一键复制邮箱与纯白单页 A4 打印。",
  },
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 7,
    slug: "youyue-manju",
    title: "优阅漫剧助手",
    category: "dev",
    role: "独立开发",
    tagline: "企业级 AIGC 内容生产平台",
    episodes: "V0.5.9 正式服务",
    team: "30 人团队日常稳定生产，日流水达三千以上",
    result: "覆盖生成任务、素材资产、成本记录到成片交付全链路，成本降低约 30%",
    tags: ["Next.js 16", "React 19", "PostgreSQL", "Redis", "Docker", "已获国家软著"],
    featured: true,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786666438296-3d2z0r.jpg",
    mediaType: "image",
    architecture: {
      endpoint: "prod://youyue-manju.app · v0.5.9",
      status: "30 DAILY USERS",
      layers: [
        { idx: "01", layer: "CLIENT / WORKSPACE", spec: "Next.js 16 App Router · React 19", metric: "30 人日用" },
        { idx: "02", layer: "API GATEWAY", spec: "业务接口 · 权限隔离与成本账本", metric: "日流水 3K+" },
        { idx: "03", layer: "ASYNC PIPELINE", spec: "Redis 重算力异步任务调度与状态流转", metric: "降本 ~30%" },
        { idx: "04", layer: "PERSISTENCE & OSS", spec: "PostgreSQL 数据持久化 · 火山引擎 TOS", metric: "全链路闭环" },
      ],
    },
  },
  {
    id: 10,
    slug: "health-platform-miniapp",
    title: "健康会员三端一体化平台 & 小程序",
    category: "dev",
    role: "业务全栈交付 & 小程序迁移",
    tagline: "商业级会员测评、健康课程、报告闭环与三端分流系统",
    episodes: "V0.3.0 预发布验收",
    team: "独立交付 Web 三端 + 原生微信小程序",
    result: "完成用户/门店/总部 Vue 3 三端独立构建与 Nginx 子域名分流，原生 TS+Sass 16 页小程序全闭环交付，96 项自动化测试全绿",
    tags: ["NestJS", "Vue 3", "PostgreSQL 16", "原生小程序 TS", "Docker Compose", "Nginx"],
    featured: true,
    mediaUrl: "/cover-health-platform.jpg",
    mediaType: "image",
    architecture: {
      endpoint: "monorepo://health-platform · v0.3.0",
      status: "96 TESTS PASS",
      layers: [
        { idx: "01", layer: "MULTI-CLIENTS", spec: "Vue 3 三端独立构建 + 原生 TS/Sass 小程序 16 页", metric: "全闭环交付" },
        { idx: "02", layer: "EDGE ROUTING", spec: "Nginx 按 Host 子域名分流 · 旧路径 301 兼容", metric: "三端物理隔离" },
        { idx: "03", layer: "CORE API", spec: "NestJS + Prisma · 测评计分黄金样例 71/71 一致", metric: "96 项全绿" },
        { idx: "04", layer: "INFRA & MEDIA", spec: "PostgreSQL 16 + Docker Compose + COS 视频流", metric: "容器化可回滚" },
      ],
    },
  },
  {
    id: 4,
    slug: "generous-brother",
    title: "《慷慨大师兄》",
    category: "manga",
    role: "组长 / 制作统筹",
    tagline: "完整人物、场景、道具资产体系",
    episodes: "78 集",
    team: "5 人团队并行制作",
    result: "统筹人物设定（常文/楚星河/沈念卿）、浩然峰系列 10+ 场景、道具系统",
    tags: ["资产体系", "仙侠"],
    featured: true,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786666726539-1tvllm.jpg",
    mediaType: "image",
  },
  {
    id: 2,
    slug: "country-doctor",
    title: "《我重生为狗：屡破大案震惊全网》",
    category: "manga",
    role: "组长 / 全流程统筹",
    tagline: "统筹初模、定模、资产与成片全流程",
    episodes: "76 集/真人",
    team: "5-6 人团队",
    result: "全流程统筹，组织阶段性交付与甲方审阅",
    tags: ["制片统筹", "全流程"],
    featured: true,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786667364742-z9dkoj.jpg",
    mediaType: "image",
  },
  {
    id: 1,
    slug: "https://www.alipan.com/s/639YjmnkXP5",
    title: "《玄幻开局：重生之一条蛇》",
    category: "manga",
    role: "核心制作成员",
    tagline: "上线首天力压斩仙台登顶排行榜第一，随后红果播放量破亿",
    episodes: "64 集（2D 版）",
    team: "6 人团队",
    result: "红果平台收藏破 100 万，入职首月交付",
    tags: ["爆款", "Seedance", "3D 国漫"],
    featured: true,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786666246277-ilyrb6.jpg",
    mediaType: "image",
  },
  {
    id: 9,
    slug: "老祖风华绝代-小铭-封面",
    title: "《老祖风华绝代》",
    category: "manga",
    role: "组长",
    tagline: "ai仿真人短剧",
    episodes: "64",
    team: "6人团队",
    result: "使用viduq2模型制作的早期AI仿真人短剧项目",
    tags: ["AI仿真人", "Vidu Q2"],
    featured: false,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786669504396-r9kxld.jpg",
    mediaType: "image",
  },
  {
    id: 8,
    slug: "ignesis",
    title: "Ignesis",
    category: "dev",
    role: "产品与架构设计",
    tagline: "下一代 AIGC 创作平台（筹备期）",
    episodes: "PRD + 架构契约",
    team: "独立设计",
    result: "完成第一阶段产品 PRD 与架构契约，规划五大业务中心",
    tags: ["架构设计", "多模态", "PRD"],
    featured: false,
    mediaUrl: "/cover-ignesis-engine.jpg",
    mediaType: "image",
    architecture: {
      endpoint: "arch://ignesis.platform · spec",
      status: "PRD + CONTRACT",
      layers: [
        { idx: "01", layer: "CREATOR WORKSPACE", spec: "多模态分镜画布与实时上下文编排", metric: "五大中心" },
        { idx: "02", layer: "DOMAIN CORES", spec: "项目 / 素材 / 调度 / 财务中心解耦契约", metric: "契约先行" },
        { idx: "03", layer: "TENANT ISOLATION", spec: "多租户权限边界与异步状态机不变量", metric: "安全隔离" },
        { idx: "04", layer: "EVOLUTION STRATEGY", spec: "「只搬图纸、不复制旧实现」演进规范", metric: "VNext 蓝图" },
      ],
    },
  },
  {
    id: 6,
    slug: "semang",
    title: "《红绿色盲》",
    category: "manga",
    role: "组长 / 制作统筹",
    tagline: "全流程统筹",
    episodes: "72 集/真人",
    team: "团队协同",
    result: "统筹全流程制作与进度排期，把控剧情连贯性与画面质量",
    tags: ["长篇", "统筹"],
    featured: false,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786668687099-d111ay.jpg",
    mediaType: "image",
  },
  {
    id: 3,
    slug: "slaying-dragon",
    title: "《开局斩龙：获得长生不死之力》",
    category: "manga",
    role: "组长",
    tagline: "建立完整人设建模与场景拆分提示词体系",
    episodes: "78集",
    team: "团队协同",
    result: "建立从剧本到成片的完整工作流程",
    tags: ["人设建模", "提示词工程", "场景拆分"],
    featured: false,
    mediaUrl: "https://5dlqzo4ffvvvvjyv.public.blob.vercel-storage.com/uploads/1786669629751-fia4ob.jpg",
    mediaType: "image",
  },
];

export const SHOWCASE_RESUMES: { aigc: AigcResumeData; dev: DevResumeData } = {
  aigc: {
    id: "aigc",
    label: "AIGC 漫剧制片",
    title: "AI 漫剧制作组长 / AIGC 漫剧制片 / 内容产线管理",
    summary:
      "1 年 AI 漫剧一线实战，入职 9 个月两连升（制作岗 → 组长 → 技术部负责人）。兼具爆款内容统筹与自研生产平台降本能力，既能把控成片质感，也能搭起工业化交付产线。",
    highlights: [
      { label: "爆款交付", value: "100万+ 收藏", desc: "《重生之一条蛇》红果破亿" },
      { label: "团队产能", value: "400+ 集", desc: "5-6 人并行交付 6+ 部漫剧" },
      { label: "产线降本", value: "约 30%", desc: "自研平台打通资产与流转" },
      { label: "晋升速度", value: "9 个月两连升", desc: "制作岗 → 组长 → 技术负责人" },
    ],
    workExperience: [
      {
        company: "湖北优阅文化传媒有限公司",
        period: "2025.11 – 2026.08",
        role: "动态漫部 6 组组长（2026.02 晋升）→ 技术部负责人（2026.05 晋升）",
        points: [
          "首月参与交付爆款《重生之一条蛇》（红果收藏 100 万+、播放破亿），3 个月后凭交付质量升任组长",
          "带 5-6 人团队并行交付 6+ 部漫剧（累计 400+ 集），把控任务拆解到集到人、倒排档期与甲方审阅闭环",
          "落地「初模→定模→资产→成片→审核」五步流程，引入 Seedance 2.0 / Vidu Q3 并沉淀提示词库与 21 条技术索引",
          "独立开发「优阅漫剧助手」生产平台替代人工传图算账，直接降本约 30%（已获国家软件著作权）",
        ],
      },
    ],
    works: [
      { name: "《重生之一条蛇》", role: "核心制作成员", result: "64 集 · 红果收藏 100 万+、播放破亿，首月交付" },
      { name: "《乡村神医 / 重生为狗》", role: "组长 / 全流程统筹", result: "76 集 · 统筹初模到成片全流程与甲方审阅" },
      { name: "《开局斩龙》", role: "组长", result: "78 集 · 搭建人设建模与场景拆分提示词体系" },
      { name: "《慷慨大师兄》", role: "组长 / 制作统筹", result: "78 集 · 统筹人物及浩然峰 10+ 场景道具资产" },
      { name: "《老祖风华绝代》", role: "组长", result: "64 集 · Vidu Q2 早期 AI 仿真人短剧探索交付" },
      { name: "《红绿色盲》", role: "组长 / 制作统筹", result: "72 集 · 真人漫剧全流程进度与连贯性把控" },
    ],
    abilities: [
      { item: "AI 内容生产", desc: "Seedance 2.0 / Vidu Q3 / Seedream 实战；提示词工程、多模态一致性与资产库管理" },
      { item: "制片与带教", desc: "排期倒排、任务拆解到集到人、多轮高清审核门禁、甲方沟通及新人带教" },
      { item: "产线标准化", desc: "五步标准化制作流程、多版本交付机制，从 0 到 1 搭建团队协作规范" },
      { item: "工具化提效", desc: "独立开发内部生产工具解决产线瓶颈（降本 ~30%、质量分级控制）" },
      { item: "全栈技术底牌", desc: "Next.js / TypeScript / PostgreSQL / Docker 全栈开发与 NAS 内网运维" },
    ],
    education: [
      { period: "2021.09 – 2023.09", school: "武警西藏总队山南支队", desc: "高原服役两年 · 个人嘉奖、“四有”优秀士兵" },
      { period: "2018.09 – 2021.06", school: "武汉铁路职业技术学院", desc: "大专 · 电子商务" },
      { period: "2023.09 – 2025.10", school: "转型与技能积累期", desc: "黄冈职院电工培训（结业）+ 系统自学全栈开发" },
    ],
    certs: "电工职业技能等级证书（中级）｜ 普通话二级甲等 ｜ 驾驶证 C1",
  },
  dev: {
    id: "dev",
    label: "AI 应用全栈",
    title: "AI 应用落地工程师 / 业务向全栈开发",
    summary:
      "西藏武警退伍后自学全栈入行，9 个月从一线晋升为技术部负责人。擅长借助 AI 编程工作流快速将业务卡点落地为线上生产工具，独立交付支撑 30 人日常生产的 AIGC 中台并实现降本约 30%。",
    highlights: [
      { label: "生产级落地", value: "30 人日用", desc: "日流水三千+，已获国家软著" },
      { label: "业务实效", value: "降本 ~30%", desc: "素材到成片全链路闭环" },
      { label: "交付质量", value: "96 项全绿", desc: "自动化验收与容器化部署" },
      { label: "AI 工程协作", value: "AI 工作流", desc: "AI 编程极速落地与质量门禁" },
    ],
    workExperience: [
      {
        company: "湖北优阅文化传媒有限公司",
        period: "2025.11 – 2026.08",
        role: "技术部负责人 / 全栈工程师（9 个月内两次晋升）",
        points: [
          "独立承担内部 AIGC 生产中台交付、官网维护、NAS 存储搭建与内网服务部署",
          "结合一线带队交付 400+ 集漫剧经验，将产线真实卡点快速转化为可落地的工具与工作流",
          "沉淀技术知识库（21 条索引 + 12 篇接口文档），落地 AI 辅助研发与自动化验收规范",
        ],
      },
    ],
    projects: [
      {
        name: "优阅漫剧助手 — 多人协作 AIGC 生产中台",
        role: "独立交付 · 2026.05 – 2026.08 · V0.5.9 · 已获国家软件著作权",
        points: [
          "业务落地：解决漫剧团队人工传图、算账与进度失控痛点，基于 Next.js 16 + PostgreSQL 独立交付多人协作中台，支撑 30 人日用与日流水三千+",
          "异步管线：采用 Redis 异步任务队列编排多模态生成、结果归档与后处理，打通 Seedance / GPT Image 2、火山 TOS 存储、成本账本与支付闭环",
          "提效与验收：借助 AI 工程化工作流极速迭代，配合 Playwright 端到端验收与 Docker 仿真环境稳定上线，团队制片成本直降约 30%",
        ],
      },
      {
        name: "健康会员三端一体化平台 & 原生微信小程序",
        role: "业务全栈交付 & 小程序迁移 · V0.3.0 验收通过",
        points: [
          "核心交付：基于 NestJS + Prisma + PostgreSQL 16 落地测评计分与报告闭环，71 项业务黄金样例逐条一致，96 项自动化测试全绿",
          "多端上线：完成用户/门店/管理端 Vue 3 三端独立构建与 Nginx 子域名分流，兼容旧路径平滑跳转",
          "小程序与部署：交付 16 页原生微信小程序（TS + Sass，零第三方运行时依赖），配合 Docker Compose 与 COS 视频流完成全链路验收",
        ],
      },
      {
        name: "AI 工程实践 — 飞书文档管家 Agent & 多 Agent 协作",
        role: "AI 工作流设计与落地 · 2026.03",
        points: [
          "开发飞书文档 Agent 自动解析剧本并增量生成人物/场景设定表，建立「需求→方案→Skill→回归验收」可复用 AI 编程工作流",
        ],
      },
    ],
    techStack: [
      { cat: "前端与语言", items: "TypeScript / Node.js / Python；React 19 / Next.js 16 / Vue 3 / Vite / 原生微信小程序（TS+Sass）" },
      { cat: "后端与数据", items: "NestJS / Hono / Next.js API；PostgreSQL 16 / SQLite / Drizzle / Prisma；Redis 异步任务调度与队列编排" },
      { cat: "部署与运维", items: "Linux / Nginx（子域名分流）/ Systemd / Docker Compose / PgBouncer；Playwright 验收与质量门禁" },
      { cat: "AIGC 与存储", items: "Seedance 2.0 / Vidu Q3 / Seedream 双协议调用；腾讯云 COS / 阿里云 OSS / 火山 TOS / Vercel Blob" },
      { cat: "AI 工程化", items: "Claude Code / Codex 深度协作、Agent 架构、Skill 路由与多 Agent 任务治理" },
    ],
    education: [
      { period: "2021.09 – 2023.09", school: "武警西藏总队山南支队", desc: "高原服役两年 · 个人嘉奖、“四有”优秀士兵" },
      { period: "2018.09 – 2021.06", school: "武汉铁路职业技术学院", desc: "大专 · 电子商务" },
      { period: "2023.09 – 2025.10", school: "转型与自学全栈期", desc: "电工全日制培训（结业）+ 自学全栈 + 硬件运维" },
    ],
    certs: "电工职业技能等级证书（中级）｜ 普通话二级甲等 ｜ 驾驶证 C1",
  },
};

export const SHOWCASE_TIMELINE: TimelineItem[] = [
  {
    period: "2025.11 – 2026.08",
    title: "湖北优阅文化传媒有限公司",
    subtitle: "一线制作 → 组长 → 技术部负责人（9 个月两连升）",
    description:
      "既带队交付了 400+ 集 AI 漫剧，又独立开发出支撑 30 人日常生产的企业级 AIGC 中台，用技术把团队制作成本拉低约 30%。",
    tags: ["技术部负责人", "独立全栈", "降本30%"],
  },
  {
    period: "2023.09 – 2025.10",
    title: "电工培训与全栈转行期",
    subtitle: "从硬件运维到 TypeScript 全栈开发",
    description:
      "在黄冈职业技术学院完成电工技能培训，同步系统自学 TypeScript / React / Node.js，并靠兼职装机与网络调试积累一线运维经验。",
    tags: ["全栈转型", "硬件运维", "电工中级"],
  },
  {
    period: "2021.09 – 2023.09",
    title: "武警西藏总队山南支队",
    subtitle: "高原服役 · 个人嘉奖 & “四有”优秀士兵",
    description:
      "两年的部队历练，锤炼出极端环境下的抗压能力、死磕到底的执行力，以及后来带团队、扛系统上线的责任感。",
    tags: ["西藏武警", "个人嘉奖", "四有优秀士兵"],
  },
  {
    period: "2018.09 – 2021.06",
    title: "武汉铁路职业技术学院",
    subtitle: "大专 · 电子商务",
    description: "接触互联网运营与电商商业逻辑，为后来理解业务需求与产品设计打下基础。",
    tags: ["大专", "电子商务"],
  },
];
