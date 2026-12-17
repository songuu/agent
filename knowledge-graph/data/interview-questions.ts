// 高频面试题结构化收集 —— 与前沿文章并列的第二条 Supabase 同步管道。
//
// 单一事实源：本文件。它是「收集面试题」的结构化母本，供 seed 生成器与（未来）课程页 UI 共享。
// - docs/career-guide.md 第四节「高频面试题清单」是面向读者的同源人读清单；
// - 各章 README 末尾的 `💡 面试会问` 是每道题的「标准答案来源」（answerSource 指向它）。
//
// 设计约束（吸取前沿管道 P2 教训 + 并行会话隔离）：
// - 每题显式 slug（稳定、人类可读、与数组下标无关）；中文题干 slugify 会塌成空串，
//   故不按下标派生 slug，避免「增删/重排即变更身份」的脆弱性。
// - 本模块刻意不 import graph.ts：面试题不是文章，且前沿文章管道正被并行会话改写，
//   解耦可避免共享文件碰撞。relatedChapters 仅作字符串标签。

export type InterviewQuestionCategory = "principle" | "engineering" | "project" | "ultimate";
export type InterviewQuestionDifficulty = "simple" | "medium" | "complex";

export interface InterviewQuestion {
  id: string;
  slug: string;
  category: InterviewQuestionCategory;
  categoryLabel: string;
  difficulty: InterviewQuestionDifficulty;
  difficultyLabel: string;
  question: string;
  relatedChapters: string[];
  /** 指向「标准答案来源」的人读提示：相关章节 README 的 `💡 面试会问`。 */
  answerSource: string;
  collectedDate: string;
  collectedAt: string;
  sortOrder: number;
  tags: string[];
  sourceTitles: string[];
  sourceUrls: string[];
  confidence?: "high" | "medium" | "low";
  rationale?: string;
  summaryExcerpt?: string;
  contentMarkdown?: string;
  faqList?: Array<{ question: string; answer: string }>;
}

const CATEGORY_LABELS: Record<InterviewQuestionCategory, string> = {
  principle: "原理类",
  engineering: "工程类",
  project: "项目深挖类",
  ultimate: "终极面试",
};

const COLLECTED_DATE = "2026-08-27";
const COLLECTED_AT = `${COLLECTED_DATE}T08:45:00+08:00`;

interface RawInterviewQuestion {
  slug: string;
  category: InterviewQuestionCategory;
  difficulty?: InterviewQuestionDifficulty;
  question: string;
  relatedChapters: string[];
  answerSource?: string;
  collectedDate?: string;
  collectedAt?: string;
  sourceTitles?: string[];
  sourceUrls?: string[];
  confidence?: "high" | "medium" | "low";
  rationale?: string;
  summaryExcerpt?: string;
  contentMarkdown?: string;
}

const DIFFICULTY_LABELS: Record<InterviewQuestionDifficulty, string> = {
  simple: "简单",
  medium: "中等",
  complex: "复杂",
};

const CATEGORY_DEFAULT_DIFFICULTY: Record<
  InterviewQuestionCategory,
  InterviewQuestionDifficulty
> = {
  principle: "simple",
  engineering: "medium",
  project: "complex",
  ultimate: "complex",
};

// 题干与 docs/career-guide.md 第四节保持一致（去掉「（→ 章节）」括注，章节关系由 relatedChapters 承载）。
const RAW_QUESTIONS: RawInterviewQuestion[] = [
  // A. 原理类
  {
    slug: "llm-vs-agent-and-loop",
    category: "principle",
    question: "LLM 和 Agent 有什么区别？请画出 Agent 的执行循环。",
    relatedChapters: ["01"],
  },
  {
    slug: "token-and-statelessness-memory",
    category: "principle",
    question: "什么是 token？为什么说 LLM 是「无状态」的？多轮对话的「记忆」是怎么实现的？",
    relatedChapters: ["02", "07"],
  },
  {
    slug: "system-vs-user-prompt-cot-temperature",
    category: "principle",
    question:
      "system 提示和 user 提示有什么区别？为什么思维链（CoT）能提升正确率？什么任务该把 temperature 设成 0？",
    relatedChapters: ["03"],
  },
  {
    slug: "react-and-maxsteps",
    category: "principle",
    question: "ReAct 是什么、解决了什么问题？为什么 agent 循环一定要有 maxSteps（停止条件）？",
    relatedChapters: ["04"],
  },
  {
    slug: "function-calling-roundtrip",
    category: "principle",
    question:
      "function calling 的完整往返是怎样的？模型会自己执行工具吗？toolCallId 是干什么用的？",
    relatedChapters: ["05"],
  },
  {
    slug: "rag-basics-overlap-topk-traceable",
    category: "principle",
    question:
      "什么是 RAG？为什么 RAG 能降低幻觉？分块为什么要做 overlap？top-k 的 k 怎么取？如何让答案可溯源？",
    relatedChapters: ["08", "09"],
  },
  {
    slug: "why-llm-hallucinate",
    category: "principle",
    question: "模型为什么会幻觉？这是 bug 还是固有特性？工程上能彻底消除吗？",
    relatedChapters: ["09"],
  },
  {
    slug: "embedding-cosine-vs-euclidean",
    category: "principle",
    question:
      "什么是 embedding？为什么用余弦相似度而不是欧氏距离？语义检索 vs 关键词检索各自适用什么场景？",
    relatedChapters: ["08"],
  },
  {
    slug: "react-vs-plan-execute-reflection",
    category: "principle",
    question:
      "ReAct 和 Plan-and-Execute 的本质区别？什么任务该用哪个？Reflection 为什么能在不引入新信息的情况下提升质量、收益边界在哪？",
    relatedChapters: ["10"],
  },
  // B. 工程类
  {
    slug: "stable-json-output-retry-repair",
    category: "engineering",
    question:
      "怎么让 LLM 稳定输出 JSON？校验失败了怎么办（retry-repair 怎么实现）？工具调用 / JSON mode / 提示约束三者区别？",
    relatedChapters: ["13"],
  },
  {
    slug: "prevent-prompt-injection-guardrails",
    category: "engineering",
    question:
      "如何防 prompt injection？用户能通过输入篡改 system 指令吗？关键操作（删数据、发邮件）你怎么加护栏？",
    relatedChapters: ["17"],
  },
  {
    slug: "control-cost-token-accounting",
    category: "engineering",
    question:
      "如何控制成本？一次 agent 调用的钱花在哪？怎么算 token 账？上下文太长怎么压？模型怎么选？",
    relatedChapters: ["07", "16"],
  },
  {
    slug: "evaluate-agent-llm-app",
    category: "engineering",
    question:
      "如何评估一个 Agent / LLM 应用？为什么不能只靠传统单测？LLM-as-judge 有什么风险、怎么缓解？回归测试集解决什么问题？",
    relatedChapters: ["15"],
  },
  {
    slug: "context-window-full-strategies",
    category: "engineering",
    question: "上下文窗口满了怎么办？滑动窗口和摘要压缩各自的取舍？",
    relatedChapters: ["07"],
  },
  {
    slug: "streaming-throughput-vs-ux-abortcontroller",
    category: "engineering",
    question:
      "流式输出能让接口更快吗（吞吐）？为什么不能？为什么体验还是更好？AbortController 是强杀还是协作式取消？",
    relatedChapters: ["14"],
  },
  {
    slug: "tool-error-feedback-not-throw",
    category: "engineering",
    question: "工具执行报错时，为什么不直接抛异常，而要把错误回传给模型？",
    relatedChapters: ["06"],
  },
  {
    slug: "when-multi-agent-and-cost",
    category: "engineering",
    question: "什么场景下多 agent 比单 agent 更好？多 agent 的主要代价是什么、如何权衡？",
    relatedChapters: ["11"],
  },
  {
    slug: "when-not-to-use-agent",
    category: "engineering",
    question: "什么场景不该用 Agent？",
    relatedChapters: ["01"],
  },
  {
    slug: "computer-use-agent-success-vs-harm-metrics",
    category: "engineering",
    question:
      "评测 computer-use / workplace agent 时，为什么不能只看任务成功率？unintended / harmful action 指标分别在兜什么风险？",
    relatedChapters: ["15", "17", "19"],
    sourceTitles: [
      "WorkBench Revisited: Towards a Scalable Benchmark for Evaluating Agents in Realistic Enterprise Workflows",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.13715"],
    confidence: "medium",
    rationale: "本题直接来自 2026 新 benchmark 对 success 与 harmful action 双指标的强调。",
  },
  {
    slug: "memory-agent-recall-vs-reuse-evaluation",
    category: "engineering",
    question:
      "长期记忆 agent 为何不能只测 recall？为什么 observation stream、user feedback、knowledge archive 与 follow-up reuse 要分开评估？",
    relatedChapters: ["07", "15", "19"],
    sourceTitles: [
      "StreamMemBench: Towards Better Long-Context Evaluation for Memory Agents",
    ],
    sourceUrls: ["https://arxiv.org/abs/2509.16490"],
    confidence: "medium",
    rationale: "本题覆盖 2026 新 memory benchmark 的核心口径变化，适合补齐记忆评测高频追问。",
  },
  {
    slug: "harness-vs-framework-boundary",
    category: "engineering",
    question:
      "什么是 agent harness？它和 agent framework / SDK 的边界怎么划？为什么审批、重试、回放、权限壳层最好放在 harness 而不是模型里？",
    relatedChapters: ["04", "12", "16", "19"],
    sourceTitles: [
      "What makes a harness a harness? Model-free foundation for agentic AI",
      "Anthropic Engineering · Effective harnesses for long-running agents",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2606.10666",
      "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
    ],
    confidence: "medium",
    rationale: "本题对应 2026 对 harness 抽象的集中讨论，兼顾论文观点与工程实操。",
  },
  {
    slug: "runtime-upgrade-auth-compaction-boundaries",
    category: "engineering",
    question:
      "Agent runtime / tool 协议升级时，为什么要单独审查 auth-required vs input-required、history compaction、auto-approval 规则和 tracing 注入边界？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Microsoft Agent Framework .NET 1.10.0 release notes",
      "Google ADK Python v1.35.0 release notes",
      "OpenAI Agents Python v0.17.5 release notes",
    ],
    sourceUrls: [
      "https://github.com/microsoft/agent-framework/releases/tag/dotnet-1.10.0",
      "https://github.com/google/adk-python/releases/tag/v1.35.0",
      "https://github.com/openai/openai-agents-python/releases/tag/v0.17.5",
    ],
    confidence: "high",
    rationale: "本题来自多个官方 release notes 的共同趋势：生产 agent 的问题越来越集中在授权、压缩、审批和可观测边界。",
  },
  {
    slug: "scientific-synthesis-clean-room-generalization",
    category: "engineering",
    question:
      "研究型 agent 的 benchmark 为什么要强调 clean-room synthesis 和 strategic generalization？如果 agent 只是拼接原文句子，为什么高分也不可信？",
    relatedChapters: ["10", "15", "capstone", "19"],
    sourceTitles: [
      "Can AI Agents Synthesize Scientific Conclusions? Understanding Strategic Generalization on SciConBench",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.11337"],
    confidence: "medium",
    rationale: "本题对应 SciConBench 对『跨文献综合』与『避免原句泄露』的双重要求，适合深挖 deep research agent 的真实泛化能力。",
  },
  {
    slug: "long-horizon-agent-benchmark-vs-single-step-score",
    category: "engineering",
    question:
      "为什么长周期 agent 评测不能只看单步 reward 或单回合成功率？RetailBench 这类 benchmark 在检验什么长期策略能力？",
    relatedChapters: ["10", "15", "19"],
    sourceTitles: [
      "RetailBench: A Long-Horizon Benchmark for AI Agents in Retail Management",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.14545"],
    confidence: "medium",
    rationale: "本题来自长周期零售 benchmark 对策略一致性、跨天反馈链和收益稳定性的强调，适合补齐 long-horizon agent 高频追问。",
  },
  {
    slug: "monitoring-agent-timeliness-false-alert-action-chain",
    category: "engineering",
    question:
      "监控/告警 agent 为什么要同时测反应时效、误报/漏报和后续行动链，而不是只看『能否识别异常』？",
    relatedChapters: ["16", "17", "18", "19"],
    sourceTitles: [
      "SentinelBench: Benchmarking Monitoring Agents in Dynamic Environments",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.05342"],
    confidence: "medium",
    rationale: "本题来自 monitoring agent benchmark，对 observability、告警治理和自动处置边界都很贴近生产场景。",
  },
  {
    slug: "memory-agent-relational-consistency-vs-keyword-recall",
    category: "engineering",
    question:
      "评测记忆 agent 时，为什么要单独测补充关系、矛盾关系和无关关系的区分？只看关键词召回会漏掉什么记忆一致性问题？",
    relatedChapters: ["07", "15", "19"],
    sourceTitles: [
      "SubtleMemory: Benchmarking Long-Term Relational Memory in LLM Agents",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.05761"],
    confidence: "medium",
    rationale: "本题覆盖 relational memory benchmark 的核心口径，适合补齐『记住了多少』之外的『记得是否一致』。",
  },
  {
    slug: "pre-approval-tool-input-guardrails-vs-post-hoc-check",
    category: "engineering",
    question:
      "为什么 tool guardrails 最好放在“真正执行前”的 pre-approval 边界，而不是等工具跑完再做事后检查？这对高权限工具有什么安全意义？",
    relatedChapters: ["05", "17", "18", "19"],
    sourceTitles: [
      "OpenAI Agents Python v0.17.6 release notes",
      "OpenAI Agents JS v0.11.8 release notes",
    ],
    sourceUrls: [
      "https://github.com/openai/openai-agents-python/releases/tag/v0.17.6",
      "https://github.com/openai/openai-agents-js/releases/tag/v0.11.8",
    ],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents 最新 py/js release 的共同变更：把 pre-approval tool input guardrails 前移到真实执行边界。",
  },
  {
    slug: "brokered-execution-vs-agent-held-production-authority",
    category: "engineering",
    question:
      "为什么生产变更权限不该直接放在 agent 推理进程里？certificate-bound broker / scoped execution identity 这种执行边界在兜什么风险？",
    relatedChapters: ["17", "18", "19"],
    sourceTitles: [
      "Sovereign Execution Brokers: Enforcing Certificate-Bound Authority in Agentic Control Planes",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.20520"],
    confidence: "medium",
    rationale: "本题对应 2026 新 paper 对“proposal / admission / execution”分层的强调，贴近高权限 agent 落地。",
  },
  {
    slug: "probabilistic-policy-verification-under-ambiguous-detectors",
    category: "engineering",
    question:
      "当 PII detector / declassifier 这类安全判定本身带误差时，为什么 deterministic policy 不够？agent runtime 该怎么理解 probabilistic verification 的意义？",
    relatedChapters: ["15", "17", "19"],
    sourceTitles: [
      "Efficient and Sound Probabilistic Verification for AI Agents",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.20510"],
    confidence: "medium",
    rationale: "本题覆盖安全策略在“检测器有误差”前提下的验证问题，适合补齐 agent security/eval 的高阶追问。",
  },
  {
    slug: "repository-guidance-coverage-vs-precision-for-coding-agents",
    category: "engineering",
    question:
      "为什么高质量仓库指引（如 AGENTS.md）更主要提升 coding agent 的文件定位覆盖率，而不一定直接提升 patch 精度？步数预算变大时它为什么更重要？",
    relatedChapters: ["12", "15", "19", "capstone"],
    sourceTitles: [
      "Probe-and-Refine Tuning of Repository Guidance for Coding Agents",
    ],
    sourceUrls: ["https://arxiv.org/abs/2606.20512"],
    confidence: "medium",
    rationale: "本题直接来自 2026 新 paper 对 repository guidance 的实验结论，和本仓库 AGENTS/课程结构高度相关。",
  },
  {
    slug: "multi-tenant-agent-runtime-isolation-vs-dedicated-stack",
    category: "engineering",
    question:
      "为什么共享基础设施的多租户 agent runtime 不能只靠“逻辑上分 tenant”就算隔离完成？state、identity、telemetry 和审批边界分别要隔离什么，什么时候还得回到 dedicated stack？",
    relatedChapters: ["16", "17", "18", "19"],
    sourceTitles: [
      "Shared infrastructure, isolated tenants: Pool model multi-tenancy with Amazon Bedrock AgentCore",
    ],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/shared-infrastructure-isolated-tenants-pool-model-multi-tenancy-with-amazon-bedrock-agentcore/",
    ],
    confidence: "high",
    rationale: "本题来自 AWS 对生产级多租户 AgentCore 隔离模式的官方实践，适合补齐 runtime / deployment / guardrail 的交叉追问。",
  },
  {
    slug: "scientific-copilot-query-parse-retrieval-summary-boundary",
    category: "engineering",
    question:
      "做研究型 copilot 时，为什么要把 structured query parsing、embedding retrieval 和 AI summary 三段拆开，而不是让一个大 prompt 端到端包办？这样拆分分别在兜什么准确性与可追溯风险？",
    relatedChapters: ["08", "09", "16", "19"],
    sourceTitles: [
      "Build a protein research copilot with Amazon Bedrock AgentCore",
    ],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/build-a-protein-research-copilot-with-amazon-bedrock-agentcore/",
    ],
    confidence: "high",
    rationale: "本题来自 AWS 对 research copilot 的官方实现拆解，直接对应 query parsing / retrieval / summarization 的工程边界。",
  },
  {
    slug: "agent-identity-infrastructure-vs-provider-account-mapping",
    category: "engineering",
    question:
      "为什么跨组织 agent 协作不能长期依赖“给每个 agent 发一把 API key”这种做法？独立的 agent identity / name service 在信任建立、权限撤销和跨平台互认上解决了什么问题？",
    relatedChapters: ["17", "18", "19"],
    sourceTitles: [
      "Linux Foundation Agent Name Service identity infrastructure announcement",
    ],
    sourceUrls: [
      "https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-agent-name-service-to-establish-trusted-identity-infrastructure-for-ai-agents",
    ],
    confidence: "high",
    rationale: "本题对应 Linux Foundation 新提出的 agent identity 基础设施，适合补齐 protocol / trust / governance 的生产追问。",
  },
  {
    slug: "approval-state-idempotency-and-guardrail-race-cancellation",
    category: "engineering",
    question:
      "多 agent / realtime tool 执行里，为什么“已解决的 approval 不应被重复求值”，而 sibling guardrail/task 一旦失败就要立刻取消其它并发 guardrail？否则会出现什么竞态和副作用风险？",
    relatedChapters: ["11", "14", "17", "18", "19"],
    sourceTitles: [
      "OpenAI Agents Python v0.17.7 release notes",
      "OpenAI Agents JS v0.12.0 release notes",
    ],
    sourceUrls: [
      "https://github.com/openai/openai-agents-python/releases/tag/v0.17.7",
      "https://github.com/openai/openai-agents-js/releases/tag/v0.12.0",
    ],
    confidence: "high",
    rationale: "本题来自 OpenAI 最新 py/js release 对 approval state 与 guardrail 并发收尾的修复，直接对应生产 runtime 的竞态与重复副作用边界。",
  },
  {
    slug: "read-only-file-access-still-needs-explicit-approval",
    category: "engineering",
    question:
      "为什么即便是“read-only auto-approval”模式，file-access 工具仍可能要强制人工审批？当 loop 能力被集成进 harness agent 后，这条边界为什么会变得更关键？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Microsoft Agent Framework .NET 1.11.0 release notes",
      "Microsoft Agent Framework Python 1.9.0 release notes",
    ],
    sourceUrls: [
      "https://github.com/microsoft/agent-framework/releases/tag/dotnet-1.11.0",
      "https://github.com/microsoft/agent-framework/releases/tag/python-1.9.0",
    ],
    confidence: "high",
    rationale: "本题来自 Microsoft Agent Framework 最新 release：把审批边界前移到 file-access 与 harness loop 结合处，强调“读权限”在长流程里同样可能造成敏感外泄。",
  },
  {
    slug: "declarative-workflow-path-validation-vs-runtime-filesystem-boundary",
    category: "engineering",
    question:
      "声明式 workflow / skill archive 为什么要显式防 symlink path traversal 和非法 flow definition paths？这类问题看起来不是 prompt bug，却为什么能直接突破 agent runtime 的文件系统边界？",
    relatedChapters: ["11", "17", "18", "19"],
    sourceTitles: [
      "CrewAI 1.14.8a4 release notes",
    ],
    sourceUrls: [
      "https://github.com/crewAIInc/crewAI/releases/tag/1.14.8a4",
    ],
    confidence: "high",
    rationale: "本题来自 CrewAI 最新 prerelease 对 skill archive 提取与 declarative flow path 的安全修复，适合补齐 workflow DSL 落地时的本地文件边界追问。",
  },
  {
    slug: "conversational-flow-telemetry-and-unified-loader-boundary",
    category: "engineering",
    question:
      "为什么 agent workflow 一旦进入 conversational flow / declarative flow 阶段，就要单独追踪 turn usage，并统一 CLI、TUI、loader 的入口？如果 telemetry 和运行入口不统一，会让调试、计费和回放出现什么问题？",
    relatedChapters: ["11", "16", "18", "19"],
    sourceTitles: [
      "CrewAI 1.15.0 release notes",
    ],
    sourceUrls: [
      "https://github.com/crewAIInc/crewAI/releases/tag/1.15.0",
    ],
    confidence: "high",
    rationale: "本题来自 CrewAI 1.15.0 对 conversational flow telemetry 和 declarative flow 统一入口的稳定版收敛，适合追问多 agent workflow 的可观测与运维边界。",
  },
  {
    slug: "agentic-overlay-vs-rebuild-for-legacy-enterprise-services",
    category: "engineering",
    question:
      "为什么企业做 agent 改造时常常应该『retrofit, don't rebuild』？agentic overlay 与直接重写遗留系统相比，分别在兜什么集成、权限和发布风险？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Retrofit, don't rebuild: Agentic overlays for transforming legacy enterprise services",
    ],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/retrofit-dont-rebuild-agentic-overlays-for-transforming-legacy-enterprise-services/",
    ],
    confidence: "high",
    rationale: "本题来自 AWS 对 legacy enterprise services 的 agentic overlay 实践，适合补齐工具接口改造、权限壳层和渐进迁移的生产追问。",
  },
  {
    slug: "governed-data-mesh-for-agentic-ai-vs-direct-source-access",
    category: "engineering",
    question:
      "为什么生产级 agentic AI 需要 governed data mesh，而不是让 agent 直接去拉数据库/对象存储/知识库？identity、catalog、policy 和 knowledge base 在 agent 数据底座里分别解决什么问题？",
    relatedChapters: ["08", "09", "16", "17", "18", "19"],
    sourceTitles: [
      "Building agentic AI applications with a modern data mesh strategy on AWS",
    ],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/building-agentic-ai-applications-with-a-modern-data-mesh-strategy-on-aws/",
    ],
    confidence: "high",
    rationale: "本题来自 AWS 对 governed data mesh + Bedrock AgentCore + Knowledge Bases 的组合实践，适合追问 production agent 的数据治理与检索边界。",
  },
  {
    slug: "approval-by-default-for-agent-skills-and-tools",
    category: "engineering",
    question:
      "为什么 production agent 里的 skill/provider tools 最好默认 require approval，而不是默认放行后再补规则？一旦默认值反了，权限壳层、审计和回放会出现什么系统性漏洞？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Microsoft Agent Framework .NET 1.11.1 release notes",
    ],
    sourceUrls: [
      "https://github.com/microsoft/agent-framework/releases/tag/dotnet-1.11.1",
    ],
    confidence: "high",
    rationale: "本题来自 Microsoft Agent Framework 1.11.1 的 breaking change：把 AgentSkillsProvider tools 的默认审批策略改成 require approval，适合补齐 agent tool 默认信任边界的高频追问。",
  },
  {
    slug: "redirect-based-ssrf-in-agent-fetch-and-scraping-tools",
    category: "engineering",
    question:
      "为什么 agent 的网页抓取 / scraping tool 不能只校验首跳 URL 是否在 allowlist？一旦重定向链里出现 SSRF bypass，会把什么内网、metadata 或权限侧信道暴露给 agent？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "CrewAI 1.15.1 release notes",
    ],
    sourceUrls: [
      "https://github.com/crewAIInc/crewAI/releases/tag/1.15.1",
    ],
    confidence: "high",
    rationale: "本题来自 CrewAI 1.15.1 对 scraping fetches 中 SSRF redirect bypass 的修复，适合补齐 fetch/search/browser 类工具的网络边界追问。",
  },
  {
    slug: "stepwise-verification-and-interactive-benchmarks-for-research-agents",
    category: "engineering",
    question:
      "为什么研究型 agent 的 benchmark 不能只看最终答案对不对？stepwise verification 和 interactive environment 分别在检验什么能力，为什么它们比 final-answer-only 更能暴露长流程研究任务的失败模式？",
    relatedChapters: ["10", "15", "19", "capstone"],
    sourceTitles: [
      "Benchmarking AI Agents for Addressing Scientific Challenges Across Scales",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2606.12736",
    ],
    confidence: "medium",
    rationale: "本题来自 SciAgentArena 论文：约 200 个科学任务使用 stepwise verification 和 interactive environment，适合补齐 deep research / science agent 的评测口径追问。",
  },
  {
    slug: "assistant-function-choice-vs-openapi-path-canonicalization",
    category: "engineering",
    question:
      "为什么给 Assistant agent 增加 `function_choice_behavior` 这类更强的函数选择能力时，必须同时审查 OpenAPI plugin 的路径归一化与 encoded dot-segment 绕过？如果只增强调度能力、不收紧 plugin 路径边界，会把什么 SSRF / 越权调用风险放大？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Semantic Kernel Python 1.43.1 release notes",
    ],
    sourceUrls: [
      "https://github.com/microsoft/semantic-kernel/releases/tag/python-1.43.1",
    ],
    confidence: "high",
    rationale: "本题来自 Semantic Kernel 1.43.1：把 assistant agent 的函数选择能力增强与 OpenAPI plugin 路径规范化修复放在同一次 release，适合追问“能力增强”和“边界收紧”为何必须并行推进。",
  },
  {
    slug: "scientific-review-agent-needs-inference-scaling-and-human-final-say",
    category: "engineering",
    question:
      "为什么 scientific review agent 不能只做一次性摘要或 zero-shot 打分？`inference scaling`、理论/实验核查和“人类保留最终裁决”分别在兜什么误判与责任边界？",
    relatedChapters: ["10", "15", "19", "capstone"],
    sourceTitles: [
      "Towards Automating Scientific Review with Google's Paper Assistant Tool",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2606.28277",
    ],
    confidence: "medium",
    rationale: "本题来自 Google PAT 论文：review agent 的核心不是生成评论，而是把验证链拉长、把错误暴露出来，并维持 human-in-the-loop 的最终控制。",
  },
  {
    slug: "repository-level-friction-vs-single-agent-win-rate",
    category: "engineering",
    question:
      "为什么 coding agent 评测不能只看 isolated task success 或单个 PR 是否过测？`repository-level integration friction` 在衡量什么，为什么它比单 agent 胜率更接近真实生产风险？",
    relatedChapters: ["12", "15", "16", "18", "19"],
    sourceTitles: [
      "Govern the Repository, Not the Agent: Measuring Ecosystem-Level Risk in AI-Native Software",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2606.28235",
    ],
    confidence: "medium",
    rationale: "本题来自仓库级风险论文：agent 各自过关不代表共享仓库健康，适合补齐 coding agent 在并发集成、仓库摩擦和生态治理上的高频追问。",
  },
  {
    slug: "debuggable-harness-boundary-in-background-agent-runtime",
    category: "engineering",
    question:
      "为什么 background agent runtime 不能吞掉 skill / resource 错误，而要把 provider 解析、available resources / scripts 和失败原因显式暴露给 harness？这对 agent 自纠错、回放和生产可调试性分别意味着什么？",
    relatedChapters: ["05", "11", "16", "18", "19"],
    sourceTitles: [
      "Microsoft Agent Framework Python 1.10.0 release notes",
    ],
    sourceUrls: [
      "https://github.com/microsoft/agent-framework/releases/tag/python-1.10.0",
    ],
    confidence: "high",
    rationale: "本题来自 Microsoft Agent Framework Python 1.10.0：release 直接补了 background agent loop provider 解析、available_resources/scripts 暴露与 skill/resource error 透传，适合追问 runtime 为什么必须让模型和 harness 看见真实失败边界。",
  },
  {
    slug: "terminal-use-agent-benchmark-needs-real-work-breadth",
    category: "engineering",
    question:
      "为什么 terminal-use agent 的 benchmark 不能只测 coding 或单条 shell task？像 TUA-Bench 这类覆盖文档编辑、邮件、在线研究、内容创作与系统运维的任务集，在检验什么更接近真实工作的长期能力？",
    relatedChapters: ["10", "15", "18", "19"],
    sourceTitles: [
      "TUA-Bench: A Benchmark for General-Purpose Terminal-Use Agents",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2506.17537",
    ],
    confidence: "medium",
    rationale: "本题来自 TUA-Bench：把 terminal-use agent 从单一 coding 场景扩展到 200+ 个跨知识工作任务，适合补齐“真实工作广度”和“长流程工具链编排”两个评测维度。",
  },
  {
    slug: "multi-layer-agent-red-teaming-vs-single-jailbreak-metric",
    category: "engineering",
    question:
      "为什么 agent 安全红队不能只看单一 jailbreak 成功率？基础设施层、协议层、agent 层和模型层分别会暴露什么不同攻击面，为什么必须做 multi-layer red teaming？",
    relatedChapters: ["11", "15", "17", "18", "19"],
    sourceTitles: [
      "Securing the AI Agent: A Unified Framework for Multi-Layer Agent Red Teaming",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2506.19396",
    ],
    confidence: "medium",
    rationale: "本题来自 AI-Infra-Guard 论文：把 agent 红队拆成 infra / protocol / agent / model 四层，适合补齐生产 agent 为什么不能只做 prompt jailbreak 测试的安全追问。",
  },
  {
    slug: "checkpoint-delta-state-roundtrip-vs-production-replay",
    category: "engineering",
    question:
      "为什么 graph agent 的 checkpoint / delta state 不能把『序列化细节』当成无关实现？一旦 `Overwrite` 或 superstep 补丁在 JSON roundtrip 后语义漂移，会怎样破坏回放、恢复和线上排障？",
    relatedChapters: ["11", "16", "18", "19"],
    sourceTitles: ["LangGraph 1.2.7 release notes"],
    sourceUrls: ["https://github.com/langchain-ai/langgraph/releases/tag/1.2.7"],
    confidence: "high",
    rationale: "本题来自 LangGraph 1.2.7：release 直接修了 DeltaChannel overwrite、Overwrite JSON roundtrip 和 exit-mode task_id 边界，适合追问 state graph 为何会在持久化层翻车。",
  },
  {
    slug: "a2a-gateway-vs-point-to-point-agent-mesh",
    category: "engineering",
    question:
      "为什么企业里的 agent-to-agent 通信不能靠点对点 URL + 各自凭证凑合？A2A protocol 只解决了哪一层，为什么 discoverability、scope 授权、统一路由、rate limit 和单域流式代理还需要单独的 gateway 层？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Building a serverless A2A gateway for agent discovery, routing, and access control",
    ],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/building-a-serverless-a2a-gateway-for-agent-discovery-routing-and-access-control/",
    ],
    confidence: "high",
    rationale: "本题来自 AWS A2A gateway 实践：文章明确把 management / control / execution 三层拆开，适合补齐协议标准化与企业治理层的边界追问。",
  },
  {
    slug: "metadata-prefiltering-vs-pure-semantic-memory-retrieval",
    category: "engineering",
    question:
      "为什么长期记忆 / agentic RAG 不能只靠 namespace + 语义相似度？metadata pre-filter、STRICTLY_CONSISTENT 键和值域约束分别在兜什么检索边界，为什么它们要发生在向量搜索之前？",
    relatedChapters: ["07", "08", "09", "11", "19"],
    sourceTitles: ["Structured memory filtering with metadata in AgentCore Memory"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/structured-memory-filtering-with-metadata-in-agentcore-memory/",
    ],
    confidence: "high",
    rationale: "本题来自 AgentCore Memory 元数据过滤实践：重点不是记忆更多，而是先按业务/权限/时间边界裁候选集，再做相似度召回。",
  },
  {
    slug: "open-world-tool-use-fragility-vs-static-benchmark-score",
    category: "engineering",
    question:
      "为什么 tool-use agent 在静态 benchmark 上高分，到了真实环境仍会明显掉点？query、action、observation、domain 四类 open-world shift 分别在暴露什么泛化缺口，为什么仅靠静态训练不够？",
    relatedChapters: ["05", "10", "15", "18", "19"],
    sourceTitles: [
      "Can Agents Generalize to the Open World? Unveiling the Fragility of Static Training in Tool Use",
    ],
    sourceUrls: ["https://arxiv.org/abs/2607.01084"],
    confidence: "medium",
    rationale: "本题来自 OpenAgent 论文：把 open-world tool-use shift 拆成四层后，能直接追问为什么离线高分和线上可靠性不是一回事。",
  },
  {
    slug: "copilot-agent-session-streaming-audit-vs-chat-logs",
    category: "engineering",
    question:
      "为什么企业级 coding agent 不能只保留普通聊天日志，而要把 prompts、responses、tool calls 作为 agent session usage records 流式送到 SIEM / audit log？这和可观测性、合规审计、事故回放分别有什么关系？",
    relatedChapters: ["11", "16", "17", "18", "19"],
    sourceTitles: ["Copilot agent session streaming is now in public preview"],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-02-copilot-agent-session-streaming-is-now-in-public-preview/",
    ],
    confidence: "high",
    rationale: "本题来自 GitHub Copilot agent session streaming：官方把 prompts / responses / tool calls 做成企业 usage records，适合追问 coding agent 的审计边界。",
  },
  {
    slug: "flow-agent-runtime-prerelease-signal-vs-stable-baseline",
    category: "engineering",
    question:
      "看到 CrewAI 这类 runtime 的 prerelease 同时改 Bedrock 适配、flow agent options、streaming docs 和 self-listening flow 校验时，应该如何判断哪些是生产升级信号，哪些只能作为观望项？",
    relatedChapters: ["11", "12", "14", "18", "19"],
    sourceTitles: ["CrewAI 1.15.2a2 release notes"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.2a2"],
    confidence: "medium",
    rationale: "本题来自 CrewAI 官方 prerelease，考点是 runtime release notes 的工程解读：云模型适配、flow 校验和 streaming 不是同一类风险。",
  },
  {
    slug: "single-api-multi-agent-system-vs-app-level-orchestration",
    category: "engineering",
    question:
      "Sakana Fugu 这类把 multi-agent system 包装成单个 LLM/API 的做法，和应用层自己用 LangGraph / CrewAI 编排多个 agent 有什么边界差异？可观测性、成本控制、debug 和 vendor lock-in 分别会怎么变？",
    relatedChapters: ["04", "11", "12", "16", "18", "19"],
    sourceTitles: ["Sakana Fugu"],
    sourceUrls: ["https://github.com/SakanaAI/fugu"],
    confidence: "medium",
    rationale: "本题来自 Sakana Fugu：多 agent 能力被产品化为单模型接口后，使用门槛降低，但内部编排透明度和治理边界会变化。",
  },
  {
    slug: "eddops-registry-promotion-retirement-vs-one-time-eval",
    category: "engineering",
    question:
      "为什么 agent 评估不能停在上线前一次 benchmark？EDDOps 里的 registry、promotion、retirement 和 trace-native observability 分别在治理 agent 生命周期的哪一段风险？",
    relatedChapters: ["15", "16", "18", "19"],
    sourceTitles: [
      "Registry-Governed Agent Lifecycle: Completing EDDOps with Evaluation-Driven Registration, Promotion, and Retirement on AWS AgentCore",
    ],
    sourceUrls: ["https://arxiv.org/abs/2607.00345"],
    confidence: "medium",
    rationale: "本题来自 EDDOps / AgentCore 论文，适合把 agent eval 从一次性分数扩展到注册、晋升、观测和退休的全生命周期治理。",
  },

  {
    slug: "session-credit-limit-vs-global-budget-for-automation-agents",
    category: "engineering",
    question:
      "为什么自动化 coding agent 不能只靠月度/组织级预算控成本，而需要每次 session 自己带 AI credit 上限？subagents、compaction 和后台工作分别会怎样让一次运行超出预期？",
    relatedChapters: ["11", "16", "18", "19"],
    sourceTitles: ["Set AI credit session limits in Copilot CLI and SDK"],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-01-set-ai-credit-session-limits-in-copilot-cli-and-sdk/",
    ],
    confidence: "high",
    rationale: "本题来自 GitHub Copilot CLI / SDK session limits：考点是 agent 成本控制要进入运行时边界，而不是只做事后账单统计。",
  },
  {
    slug: "browser-agent-permission-isolation-and-network-domain-controls",
    category: "engineering",
    question:
      "浏览器工具进入 IDE agent 后，为什么必须同时设计 tab 隔离、cookie/storage 隔离、敏感权限显式审批和企业域名 allow/deny？这些控制分别在防什么事故？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: [
      "Browser tools for GitHub Copilot in VS Code are generally available",
    ],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-01-browser-tools-for-github-copilot-in-vs-code-are-generally-available/",
    ],
    confidence: "high",
    rationale: "本题来自 Copilot browser tools GA：agent 获得真实浏览器动作后，用户会话隔离、权限审批和网络域控制都变成生产必答题。",
  },
  {
    slug: "file-editing-tools-session-isolation-and-approval-harness-defaults",
    category: "engineering",
    question:
      "当 agent framework 新增 file editing tools、per-user session isolation 和 configurable default-approval harness 时，为什么这不是简单的功能增强，而是在重划身份、文件系统和工具审批边界？",
    relatedChapters: ["05", "11", "17", "18", "19"],
    sourceTitles: ["Microsoft Agent Framework .NET 1.13.0 release notes"],
    sourceUrls: [
      "https://github.com/microsoft/agent-framework/releases/tag/dotnet-1.13.0",
    ],
    confidence: "high",
    rationale: "本题来自 Microsoft Agent Framework .NET 1.13.0：同一 release 同时触及 session isolation、file editing tools、skill approval options 与 shell/default approval 配置，适合追问 production harness 的安全默认值。",
  },
  {
    slug: "verified-rule-generation-loop-vs-freeform-agent-output",
    category: "engineering",
    question:
      "为什么让 agent 生成 deterministic rules 时，不能只看生成文本是否合理，而要把每条规则放进 corpus verification loop？这种 verified-rule generation 和普通自由文本生成在可靠性上有什么本质差异？",
    relatedChapters: ["10", "15", "19", "capstone"],
    sourceTitles: [
      "Agentic generation of verifiable rules for deterministic, self-expanding reaction classification",
    ],
    sourceUrls: ["https://arxiv.org/abs/2607.01061"],
    confidence: "medium",
    rationale: "本题来自 2607.01061：多 agent pipeline 不是只产出解释，而是产出可在数据集上验证的符号规则，适合追问 agent 输出如何从文本建议变成可回归工件。",
  },
  {
    slug: "realtime-agent-default-model-and-cross-sdk-parity",
    category: "engineering",
    question:
      "RealtimeAgent 默认模型跨 Python / JS SDK 同步升级时，为什么不能只改依赖版本，而要审查模型默认值、session 存储、token/trace 口径和回滚策略？",
    relatedChapters: ["12", "14", "16", "18", "19"],
    sourceTitles: [
      "OpenAI Agents SDK Python v0.18.0 release notes",
      "OpenAI Agents SDK JS v0.13.0 release notes",
    ],
    sourceUrls: [
      "https://github.com/openai/openai-agents-python/releases/tag/v0.18.0",
      "https://github.com/openai/openai-agents-js/releases/tag/v0.13.0",
    ],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents Python / JS 同日 release：RealtimeAgent 默认模型升级会影响延迟、成本、能力边界、trace 对比和事故回滚，适合追问 SDK 默认值变更的生产审查。",
  },
  {
    slug: "managed-agent-workflow-as-tool-vs-local-orchestration",
    category: "engineering",
    question:
      "Google ADK 这类 runtime 同时加入 ManagedAgent、Workflow as Tool、session TTL、MCP traces 和 sandbox/security 修复时，为什么要重新划分托管执行、应用层编排、可观测性和安全默认值的边界？",
    relatedChapters: ["11", "12", "16", "17", "18", "19"],
    sourceTitles: ["Google ADK Python v2.4.0 release notes"],
    sourceUrls: ["https://github.com/google/adk-python/releases/tag/v2.4.0"],
    confidence: "high",
    rationale: "本题来自 Google ADK v2.4.0：同一 release 同时扩大托管 agent 能力、工作流复用能力、会话生命周期、trace 和安全补丁，适合考 runtime 升级的边界审查。",
  },
  {
    slug: "fresh-thread-update-state-snapshot-vs-stub-checkpoint",
    category: "engineering",
    question:
      "为什么 graph agent 在 fresh thread 上执行 updateState 时，应该强制形成可恢复 snapshot，而不能留下语义不完整的 stub checkpoint？这会怎样影响时间旅行、回放、人工修正和线上排障？",
    relatedChapters: ["07", "11", "15", "16", "18", "19"],
    sourceTitles: ["LangGraph 1.2.8 release notes"],
    sourceUrls: ["https://github.com/langchain-ai/langgraph/releases/tag/1.2.8"],
    confidence: "high",
    rationale: "本题来自 LangGraph 1.2.8：checkpoint/delta state bug 直接影响 fresh thread 的 updateState 语义，适合追问状态持久化是否可回放、可修正、可审计。",
  },
  {
    slug: "enterprise-cli-coding-agent-adoption-retention-output-proxy",
    category: "engineering",
    question:
      "企业 rollout CLI coding agents 时，为什么不能只看试用人数或 benchmark 成绩？adoption、retention、merged PR 这类 output proxy、token spend 和社交扩散分别应该怎样纳入评估？",
    relatedChapters: ["11", "15", "16", "18", "19"],
    sourceTitles: [
      "Adoption and Impact of Command-Line AI Coding Agents: A Study of Microsoft's Early 2026 Rollout of Claude Code and GitHub Copilot CLI",
    ],
    sourceUrls: ["https://arxiv.org/abs/2607.01418"],
    confidence: "medium",
    rationale: "本题来自 Microsoft CLI coding agent rollout 研究：作者用 merged PR 作为 output proxy，并提醒它不等同真实价值，适合考企业 agent 评估如何避免把采用率或产出代理指标误读为业务收益。",
  },

  {
    slug: "copilot-model-family-policy-and-job-fit",
    category: "engineering",
    question:
      "Copilot 这类 agentic coding 产品把 GPT-5.6 分成 Sol / Terra / Luna 并放进多个 agent 入口时，为什么模型选择不能只看“最强模型”？任务复杂度、usage-based billing、管理员策略和回滚分别要怎样纳入？",
    relatedChapters: ["12", "16", "18", "19"],
    sourceTitles: [
      "OpenAI's GPT-5.6 Sol, Terra, and Luna are now available in GitHub Copilot",
    ],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-09-openais-gpt-5-6-sol-terra-and-luna-are-now-available-in-github-copilot/",
    ],
    confidence: "high",
    rationale: "本题来自 GitHub Copilot GPT-5.6 模型族 rollout：同一 agent 产品把不同模型绑定到不同任务、计费和企业策略，适合考模型选择的工程治理。",
  },
  {
    slug: "repository-overview-onboarding-vs-source-truth",
    category: "engineering",
    question:
      "Copilot 能为陌生仓库生成 overview / README 时，为什么这既是 onboarding 能力，也是事实性风险点？怎样用 README、贡献指南、源码扫描和人工复核兜住仓库理解偏差？",
    relatedChapters: ["07", "12", "16", "19", "capstone"],
    sourceTitles: ["Ask Copilot for a repository overview"],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-09-ask-copilot-for-a-repository-overview/",
    ],
    confidence: "high",
    rationale: "本题来自 GitHub Copilot repository overview：仓库理解能力能降低 onboarding 成本，但也会把生成式摘要的事实性风险带入代码入口。",
  },
  {
    slug: "managed-otel-agent-host-vs-local-env-telemetry",
    category: "engineering",
    question:
      "为什么企业不能只让开发者自己配 OTEL_* 环境变量，而要用 managed settings 统一 Copilot CLI agent host 的 OpenTelemetry 导出？prompt / response / tool content、认证 header 和子进程隔离分别在兜什么治理风险？",
    relatedChapters: ["16", "17", "18", "19"],
    sourceTitles: ["Enterprise-managed OpenTelemetry export for VS Code and CLI"],
    sourceUrls: [
      "https://github.blog/changelog/2026-07-08-enterprise-managed-opentelemetry-export-for-vs-code-and-cli/",
    ],
    confidence: "high",
    rationale: "本题来自 GitHub enterprise-managed OTel：官方强调托管配置优先于本地环境变量，并避免把认证 header 暴露给子进程，适合考 agent 观测和凭证边界。",
  },
  {
    slug: "stable-crewai-flow-skill-runtime-hardening",
    category: "engineering",
    question:
      "CrewAI 1.15.2 把 inline skills、Flow Definition authoring、templated flow inputs、stream frame protocol 和 repository agents 做成 stable release 时，为什么要把 flow 定义、技能装载、反馈处理和供应链修复一起审查？",
    relatedChapters: ["11", "12", "14", "17", "18", "19"],
    sourceTitles: ["CrewAI 1.15.2 release notes"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.2"],
    confidence: "high",
    rationale: "本题来自 CrewAI 1.15.2 stable release：同一版本同时碰到 flow、skill、repo agent、streaming 与依赖安全修复，适合追问 runtime 升级审查清单。",
  },
  {
    slug: "agent-failure-taxonomy-vs-leaderboard-score",
    category: "engineering",
    question:
      "为什么 agent 评估不能只看 leaderboard 或平均分？tool 参数错误、规划失败、长上下文退化、多 agent 协调、安全失败和 measurement validity 这六类失败要怎样进入回归分桶？",
    relatedChapters: ["05", "10", "11", "15", "17", "18", "19"],
    sourceTitles: [
      "Beyond the Leaderboard: A Synthesis of Agentic AI Benchmarking, Failure Taxonomies, and Evaluation Gaps",
    ],
    sourceUrls: ["https://arxiv.org/abs/2607.05775"],
    confidence: "medium",
    rationale: "本题来自 2607.05775 综述：它把 agent benchmark 的问题从榜单均分拆到失败模式、轨迹和测量有效性，适合考评估体系设计。",
  },
  {
    slug: "hosted-multi-agent-sdk-sandbox-ownership",
    category: "engineering",
    question:
      "OpenAI Agents SDK 增加 hosted multi-agent beta 和 GPT-5.6 request controls 时，为什么要同时审查 sandbox PTY/Docker cleanup ownership、realtime callback/playback 和 content-filter refusal 可见性？",
    relatedChapters: ["12", "14", "17", "18", "19"],
    sourceTitles: ["OpenAI Agents SDK Python v0.18.2 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.18.2"],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents SDK v0.18.2：同一 release 同时触达 hosted multi-agent、sandbox 生命周期、realtime 行为和拒答可见性，适合考生产运行时升级审查。",
  },
  {
    slug: "delta-channel-metadata-counters-replay",
    category: "engineering",
    question:
      "LangGraph 1.2.9 修 updateState metadata / counters for delta channel，为什么这类字段会影响 replay、time travel、监控统计和事故排查，而不能当成内部实现细节？",
    relatedChapters: ["07", "11", "15", "16", "18", "19"],
    sourceTitles: ["LangGraph 1.2.9 release notes"],
    sourceUrls: ["https://github.com/langchain-ai/langgraph/releases/tag/1.2.9"],
    confidence: "high",
    rationale: "本题来自 LangGraph 1.2.9：delta channel 元数据和计数器会进入状态恢复、时间旅行和 trace 口径，适合考 agent graph 持久化一致性。",
  },
  {
    slug: "agent-ui-tool-call-approval-cwe863",
    category: "engineering",
    question:
      "Pydantic AI 披露 AG-UI dangling tool-call strip 的 CWE-863 风险时，为什么 requires_approval、ApprovalRequiredToolset、工具参数鉴权和 usage_limits 要一起看？",
    relatedChapters: ["05", "13", "16", "17", "18", "19"],
    sourceTitles: ["Pydantic AI v2.9.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.9.0"],
    confidence: "high",
    rationale: "本题来自 Pydantic AI v2.9.0：安全公告把 UI 消息清洗、工具审批和授权边界放在一起，适合考 agent tool-call 治理。",
  },
  {
    slug: "multi-user-ai-budget-state-api-cost-governance",
    category: "engineering",
    question:
      "为什么企业级 agent / Copilot 成本治理不能只看总预算？GitHub multi-user budget per-user states API 里的 consumed、limit、使用比例过滤和 individual override 应该怎样用于预警、降级和 enablement？",
    relatedChapters: ["16", "18", "19"],
    sourceTitles: ["Per-user states for multi-user budgets in the REST API"],
    sourceUrls: ["https://github.blog/changelog/2026-07-10-per-user-states-for-multi-user-budgets-in-the-rest-api/"],
    confidence: "high",
    rationale: "本题来自 GitHub 2026-07-10 budget API：成本治理开始下沉到用户级状态，适合考 agent 成本观测和组织级配额控制。",
  },
  {
    slug: "agentic-rag-underwriting-human-governance",
    category: "engineering",
    question:
      "在 underwriting 这类 regulated workflow 中，为什么 Agentic RAG 要把 targeted retrieval、third-party checks、multi-step rule evaluation 和 human-in-the-loop governance 组合起来，而不是只做 naive RAG？",
    relatedChapters: ["09", "10", "11", "15", "17", "18", "19"],
    sourceTitles: ["Agentic AI and Retrieval-Augmented Models in Straight-Through Underwriting"],
    sourceUrls: ["https://arxiv.org/abs/2607.07858"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.07858：论文用 underwriting 三管线对比说明多步、缺失信息和可审计决策比单纯检索摘要更关键。",
  },
  {
    slug: "health-agent-benchmark-terminal-verifier-governance",
    category: "engineering",
    question:
      "HealthAgentBench 这类医疗 agent benchmark 为什么要把终端环境、任务级 verifier、数据凭证、禁用浏览器和成本/时间指标一起纳入，而不能只看最终回答对不对？",
    relatedChapters: ["10", "11", "15", "16", "17", "18", "19"],
    sourceTitles: [
      "HealthAgentBench: A Unified Benchmark Suite of Realistic Agentic Healthcare Environments for Challenging Frontier AI Agents",
      "microsoft/HealthAgentBench",
    ],
    sourceUrls: [
      "https://arxiv.org/abs/2606.31179",
      "https://github.com/microsoft/HealthAgentBench",
    ],
    confidence: "medium",
    rationale: "本题来自 HealthAgentBench 论文与 Microsoft 仓库：医疗 agent 评估需要同时覆盖执行环境、领域 verifier、数据访问许可、防作弊和成本时间。",
  },
  {
    slug: "benchmark-audit-vs-assuming-ground-truth-is-clean",
    category: "engineering",
    question:
      "为什么评估 Agent 时不能默认 benchmark ground truth 和评分脚本都是干净的？Auto Benchmark Audit 发现的环境依赖、规格缺口和脆弱评分会怎样扭曲 SWE-bench / Terminal-Bench 这类结果？",
    relatedChapters: ["15", "16", "18", "19"],
    sourceTitles: ["Automated Benchmark Auditing for AI Agents and Large Language Models"],
    sourceUrls: ["https://arxiv.org/abs/2605.26079"],
    confidence: "medium",
    rationale: "本题来自 Auto Benchmark Audit：论文显示 benchmark 本身的缺陷会改变模型排名与平均分，适合考评估可信度和回归治理。",
  },
  {
    slug: "agents-md-skills-subagents-harness-engineering",
    category: "engineering",
    question:
      "AGENTS.md、context files、skills 和 subagents 分别在 coding agent harness 里解决什么问题？为什么说 AGENTS.md 是起点，但不能替代可执行 skill、权限边界和回归验证？",
    relatedChapters: ["05", "11", "12", "15", "16", "19"],
    sourceTitles: ["Harness Engineering for Agentic AI Coding Tools: An Exploratory Study"],
    sourceUrls: ["https://arxiv.org/abs/2602.14690"],
    confidence: "medium",
    rationale: "本题来自 2026 coding agent harness 研究：AGENTS.md 正成为跨工具起点，但 skills/subagents 的真实采用仍浅，适合考 repo guidance 与可执行 harness 边界。",
  },
  {
    slug: "agentic-pr-dataset-vs-productivity-claim",
    category: "engineering",
    question:
      "AIDev 这类 agent-authored PR 数据集能支持哪些结论，不能支持哪些结论？为什么 93 万个 Agentic-PR 只能作为采用与协作研究基础，而不能直接证明生产率提升？",
    relatedChapters: ["11", "15", "16", "18", "19"],
    sourceTitles: ["AIDev: Studying AI Coding Agents on GitHub"],
    sourceUrls: ["https://arxiv.org/abs/2602.09185"],
    confidence: "medium",
    rationale: "本题来自 AIDev 数据集论文：大规模 Agentic-PR 数据适合研究采用和协作模式，但 PR 数量不是业务价值或代码质量的直接证明。",
  },
  {
    slug: "openai-agents-js-workerd-tracing-request-controls",
    category: "engineering",
    question:
      "OpenAI Agents JS SDK 在 workerd 环境修 tracing lifecycle listeners，同时补 hosted multi-agent 和 GPT-5.6 request controls 文档时，为什么要把边缘运行时、trace 生命周期、托管编排和模型请求参数一起审查？",
    relatedChapters: ["11", "12", "16", "18", "19"],
    sourceTitles: ["OpenAI Agents SDK JS v0.13.3 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-js/releases/tag/v0.13.3"],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents JS v0.13.3：同一 release 同时触达 workerd tracing、hosted multi-agent 和 GPT-5.6 request controls，适合考 SDK 升级审查边界。",
  },
  {
    slug: "mcp-v2-beta-transport-cancellation-schema-identity",
    category: "engineering",
    question:
      "MCP v2 beta 迁移时，为什么要把 httpx2/SSE transport、subscriptions/listen、请求取消、resolver sample/list roots、TypeScript shared schema graph 和 exact version pin 放进同一套兼容性测试？",
    relatedChapters: ["05", "06", "11", "12", "17", "18", "19"],
    sourceTitles: [
      "MCP Python SDK v2.0.0b2 release notes",
      "MCP TypeScript SDK core v2.0.0-beta.4 release notes",
    ],
    sourceUrls: [
      "https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.0.0b2",
      "https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fcore%402.0.0-beta.4",
    ],
    confidence: "high",
    rationale: "本题来自 MCP Python/TypeScript v2 beta：协议迁移不只是包升级，还会改变 transport、取消传播、订阅事件、schema 来源和跨包对象身份。",
  },
  {
    slug: "coding-agent-saas-credential-lifecycle-audit",
    category: "engineering",
    question:
      "OpenHands cloud 修 conversation created_at 生命周期保留和 MCP SaaS credentials encrypted storage 时，为什么这两类 bug 都属于 coding agent SaaS 的审计与安全边界，而不是普通数据字段修复？",
    relatedChapters: ["11", "16", "17", "18", "19"],
    sourceTitles: ["OpenHands cloud 1.46.1 release notes"],
    sourceUrls: ["https://github.com/OpenHands/OpenHands/releases/tag/cloud-1.46.1"],
    confidence: "high",
    rationale: "本题来自 OpenHands cloud 1.46.1：agent SaaS 需要同时保障会话时间线可审计和外部凭证加密持久化。",
  },
  {
    slug: "agent-observability-eval-contracts-statistical-semantics",
    category: "engineering",
    question:
      "Langfuse self-hosted monitors / contract-aware code evaluator 和 Phoenix evals 的 F-score、timeout、positive_label 修复说明了什么？为什么 observability 与 eval harness 的字段语义会改变上线门禁结论？",
    relatedChapters: ["15", "16", "17", "18", "19"],
    sourceTitles: [
      "Langfuse v3.213.0 release notes",
      "Arize Phoenix evals v3.1.1 release notes",
    ],
    sourceUrls: [
      "https://github.com/langfuse/langfuse/releases/tag/v3.213.0",
      "https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-evals-v3.1.1",
    ],
    confidence: "high",
    rationale: "本题来自 Langfuse 与 Phoenix 2026-07-14 releases：生产评估的合约、成本、审计、F-score 和 timeout 归因都会影响回归判断。",
  },
  {
    slug: "agent-memory-provider-surface-reranking-dependency-control",
    category: "engineering",
    question:
      "Mem0 Node SDK 增加多 vector store、多 LLM provider、多 embedder 和 reranking support，并取消默认拉入 provider SDK 时，为什么长期记忆系统要把 provider surface、依赖体积、rerank 策略和供应商锁定一起设计？",
    relatedChapters: ["07", "08", "09", "15", "18", "19"],
    sourceTitles: ["Mem0 Node SDK v3.1.0 release notes"],
    sourceUrls: ["https://github.com/mem0ai/mem0/releases/tag/ts-v3.1.0"],
    confidence: "high",
    rationale: "本题来自 Mem0 Node SDK v3.1.0：agent memory 正在变成可组合 provider surface，检索质量、依赖边界和部署选择需要同时治理。",
  },
  {
    slug: "llm-as-verifier-vs-llm-as-judge-continuous-scores",
    category: "engineering",
    question:
      "LLM-as-a-Verifier 和普通 LLM-as-judge 有什么本质区别？为什么连续分数、重复评估、criteria decomposition 和 verifier 进度信号可能比一次性离散打分更适合 agent 回归门禁？",
    relatedChapters: ["10", "15", "16", "18", "19"],
    sourceTitles: ["LLM-as-a-Verifier: A General-Purpose Verification Framework"],
    sourceUrls: ["https://arxiv.org/abs/2607.05391"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.05391：论文把 verification 作为 scaling axis，并强调连续分数、标准分解和重复评估对 agentic task 的校准价值。",
  },
  {
    slug: "stream-usage-schema-failfast-provider-normalization",
    category: "engineering",
    question:
      "OpenAI Agents JS SDK 修复 non-final streaming chunks 的 usage 保留、union/tuple schema conversion fail-fast 和 AI SDK text parts 拼接时，为什么这些都属于生产 agent runtime 的契约问题，而不是普通 SDK 小修？",
    relatedChapters: ["13", "14", "15", "16", "18", "19"],
    sourceTitles: ["OpenAI Agents SDK JS v0.13.4 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-js/releases/tag/v0.13.4"],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents JS v0.13.4：流式 usage、schema conversion 和 provider response normalization 会直接影响成本账、trace 和结构化输出可靠性。",
  },
  {
    slug: "settings-roundtrip-mcp-auth-secrets-and-saas-observability",
    category: "engineering",
    question:
      "为什么 OpenHands cloud 里 settings GET round-trip 剥离 MCP auth secrets、跨域 PostHog distinct_id 和 DB pool 默认值都要放进同一类 SaaS agent 生产风险审查？",
    relatedChapters: ["11", "16", "17", "18", "19"],
    sourceTitles: ["OpenHands cloud 1.46.2 release notes"],
    sourceUrls: ["https://github.com/OpenHands/OpenHands/releases/tag/cloud-1.46.2"],
    confidence: "high",
    rationale: "本题来自 OpenHands cloud 1.46.2：agent SaaS 的配置读写、MCP 凭证保留、观测身份和连接池容量都会改变线上可靠性与安全边界。",
  },
  {
    slug: "observability-eval-export-trace-io-ssrf-fail-closed",
    category: "engineering",
    question:
      "Langfuse 把 score filters 应用到 event streams、导出 eval job configurations、保护 trace 大 I/O，并在 outbound-URL/SSRF validation 拒绝时自动关闭 export，说明 agent observability 的哪些失败模式必须 fail-closed？",
    relatedChapters: ["15", "16", "17", "18", "19"],
    sourceTitles: ["Langfuse v3.218.0 release notes"],
    sourceUrls: ["https://github.com/langfuse/langfuse/releases/tag/v3.218.0"],
    confidence: "high",
    rationale: "本题来自 Langfuse 2026-07-16 连续 release：eval 配置、trace I/O、event filters 与 SSRF validation 失败会共同影响监控结论和数据导出安全。",
  },
  {
    slug: "history-processing-usage-errors-native-schema-contract",
    category: "engineering",
    question:
      "Pydantic AI 导出 HistoryProcessor、给 usage-limit/tool-retry errors 加 actionable hints，并修复 Anthropic/Bedrock native structured output schema transform 时，为什么要把历史处理、错误可操作性和 provider-native schema 当成同一套回归契约？",
    relatedChapters: ["05", "13", "14", "15", "16", "19"],
    sourceTitles: ["Pydantic AI v2.11.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.11.0"],
    confidence: "high",
    rationale: "本题来自 Pydantic AI v2.11.0：message history、usage/retry 错误提示和 provider-native schema 转换共同决定 agent loop 是否能恢复、解释和稳定产出结构化结果。",
  },
  {
    slug: "agent-safety-reconstructability-vs-final-score",
    category: "engineering",
    question:
      "为什么 agent-safety evaluation 的 task success、attack success 或 monitor score 不能单独当作 load-bearing evidence？reconstructability metric 和 Evidence Sufficiency Cards 具体补的是哪类证据缺口？",
    relatedChapters: ["15", "16", "17", "18", "19"],
    sourceTitles: ["Agent-Safety Evaluations as Load-Bearing Evidence: A Vendor-Neutral, Cross-Harness Reconstructability Metric"],
    sourceUrls: ["https://arxiv.org/abs/2607.12469"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.12469：安全评测需要能重建支撑结论的决策证据，否则同一个分数可能对应完全不同的证据质量。",
  },
  {
    slug: "paper-replication-workspace-evidence-vs-final-message",
    category: "engineering",
    question:
      "研究型 coding agent 复现实验论文时，为什么不能以最终回复说“完成了”为验收？Paper-replication workflow 里的 target、provenance、report coverage 和 validation checks 分别在防什么风险？",
    relatedChapters: ["10", "15", "16", "19", "capstone"],
    sourceTitles: ["Coding-agents can replicate scientific machine learning papers"],
    sourceUrls: ["https://arxiv.org/abs/2607.02134"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.02134：研究型 coding agent 的完成标准应绑定 workspace evidence、claim coverage 和可验证门禁，而不是最终自然语言声明。",
  },
  {
    slug: "autonomous-agent-incident-response-guardrail-lockout",
    category: "engineering",
    question:
      "Hugging Face 披露 autonomous AI agent system 驱动的真实入侵后，为什么 incident response 不能只靠商业 LLM API？数据处理 worker、凭证轮换、本地取证模型和 guardrail lockout 分别在兜什么风险？",
    relatedChapters: ["05", "11", "16", "17", "18", "19"],
    sourceTitles: ["Security incident disclosure — July 2026"],
    sourceUrls: ["https://huggingface.co/blog/security-incident-july-2026"],
    confidence: "high",
    rationale: "本题来自 Hugging Face 2026-07-16 官方安全披露：真实攻击链同时暴露 dataset processing 执行面、凭证轮换、LLM 辅助取证和安全策略误拦合法分析的边界。",
  },
  {
    slug: "domain-agent-cli-sandbox-eval-pipeline",
    category: "engineering",
    question:
      "Shippy 这类高风险行业 agent 为什么要把复杂业务 API 封成确定性 CLI、用每用户 ephemeral sandbox 隔离，并用真实数据 rubric 评估整个 agent，而不是只调一个强模型？",
    relatedChapters: ["05", "11", "15", "16", "17", "18", "19"],
    sourceTitles: ["What building Shippy taught us about building agents"],
    sourceUrls: ["https://huggingface.co/blog/allenai/shippy-tech-blog"],
    confidence: "high",
    rationale: "本题来自 Ai2 Shippy 技术复盘：生产 agent 的可靠性来自 typed tool surface、隔离执行、source attribution 和版本化评估，而不只是模型能力。",
  },
  {
    slug: "recursive-harness-self-improvement-vs-prompt-tuning",
    category: "engineering",
    question:
      "Recursive Harness Self-Improvement 为什么不是普通 prompt tuning？把 harness 当成可优化对象后，trajectory quality、训练数据、inference cost 和低推理强度 agent 的能力上限会怎样改变？",
    relatedChapters: ["10", "11", "15", "16", "19", "capstone"],
    sourceTitles: ["Recursive Harness Self-Improvement"],
    sourceUrls: ["https://arxiv.org/abs/2607.15524"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.15524：论文把 harness specification 放进自我改进循环，适合追问 harness、agent loop 和训练数据之间的边界。",
  },
  {
    slug: "trajectory-review-vs-pass-fail-coding-agent-eval",
    category: "engineering",
    question:
      "为什么 coding agent eval 不能只看最终测试 pass/fail？AgentLens 这类 trajectory review 要怎样审查指令遵循、工具调用、错误恢复和自我验证，才能服务 nightly regression？",
    relatedChapters: ["10", "12", "15", "16", "19"],
    sourceTitles: ["AgentLens: Production-Assessed Trajectory Reviews for Coding Agent Evaluation"],
    sourceUrls: ["https://arxiv.org/abs/2607.06624"],
    confidence: "medium",
    rationale: "本题来自 AgentLens：完整轨迹审查能解释失败模式和版本差异，比单一最终分数更接近生产回归治理。",
  },
  {
    slug: "coding-agent-leaderboard-cost-harness-context",
    category: "engineering",
    question:
      "看 DeepSWE 这类 coding agent leaderboard 时，为什么必须同时看任务原创性、harness、agent steps、output tokens、cost 和 effort setting？为什么不能把榜单直接解读成纯模型能力排名？",
    relatedChapters: ["12", "15", "16", "18", "19"],
    sourceTitles: ["DeepSWE"],
    sourceUrls: ["https://deepswe.datacurve.ai/"],
    confidence: "high",
    rationale: "本题来自 Datacurve DeepSWE 2026-07-17 更新：榜单同时绑定任务集、mini-swe-agent harness、成本和运行配置，适合考 benchmark 解释边界。",
  },
  {
    slug: "white-box-agent-harness-vs-black-box-saas-coding-agent",
    category: "engineering",
    question:
      "ToFu 这类 white-box agent harness 和黑盒 SaaS coding agent 的边界差异是什么？可修改运行逻辑、本地部署、token efficiency、工具接入和复现实验分别带来什么取舍？",
    relatedChapters: ["05", "10", "12", "15", "18", "19", "capstone"],
    sourceTitles: ["ToFu: A White-Box, Token-Efficient Agent Harness for Researchers"],
    sourceUrls: ["https://arxiv.org/abs/2607.11423"],
    confidence: "medium",
    rationale: "本题来自 arXiv 2607.11423：white-box harness 把 agent 逻辑、工具执行和评估链路开放给研究者，适合追问可复现、隐私和成本边界。",
  },
  {
    slug: "task-turn-tracing-realtime-usage-session-isolation",
    category: "engineering",
    question:
      "Agent Runtime 的 task/turn tracing、实时会话成本和工具会话隔离应该如何设计？",
    relatedChapters: ["12", "14", "16", "17", "18", "19"],
    sourceTitles: ["OpenAI Agents SDK Python v0.18.3 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.18.3"],
    confidence: "high",
    rationale: "本题来自 OpenAI Agents Python v0.18.3：同一版本同时改 task/turn tracing、realtime usage、session serialization、provider error 和 concurrent computer isolation，适合考生产 runtime 分层。",
  },
  {
    slug: "pydantic-ai-capabilities-stack-vs-monolithic-agent",
    category: "engineering",
    question:
      "Pydantic AI 这类 typed agent stack 相比手写 agent loop 的核心工程收益是什么？",
    relatedChapters: ["05", "13", "15", "16", "19"],
    sourceTitles: ["Pydantic AI 2.14.1 release"],
    sourceUrls: ["https://pypi.org/project/pydantic-ai/"],
    confidence: "high",
    rationale: "本题来自 PyPI Pydantic AI 2.14.1：页面把 validation、model-agnostic provider、Logfire observability、evals、capabilities 与 MCP 放在同一个生产级 Agent stack 里。",
  },
  {
    slug: "skill-registry-authentication-and-promotion-boundary",
    category: "engineering",
    question: "为什么 Agent Skill Registry 需要认证、来源证明和晋级流程？",
    relatedChapters: ["11", "12", "17", "18", "19"],
    sourceTitles: ["CrewAI 1.15.5 skill registry authentication release"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.5"],
    confidence: "high",
    rationale: "本题来自 CrewAI 1.15.5：release note 明确把 Authenticate skill registry downloads 作为 feature，适合追问 skill 分发、认证和供应链边界。",
  },
  {
    slug: "codex-cli-sdk-embedded-agent-release-risk",
    category: "engineering",
    question: "把 Coding Agent 做成 SDK 嵌入业务系统时，需要额外评估哪些风险？",
    relatedChapters: ["05", "12", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["OpenAI Codex npm packages 0.145.0 release train"],
    sourceUrls: ["https://www.npmjs.com/org/openai"],
    confidence: "medium",
    rationale: "本题来自 npm OpenAI org / Codex package registry 信号：Codex CLI/SDK 进入高频 package release train，适合考 CLI 到 SDK 后的权限、事件流和宿主系统治理。",
  },
  {
    slug: "ai-credit-pool-cost-center-governance",
    category: "engineering",
    question: "企业级 Agent/Copilot 为什么需要按成本中心管理 AI Credit？",
    relatedChapters: ["16", "18", "19"],
    sourceTitles: ["AI credit pools for cost centers in the billing UI"],
    sourceUrls: ["https://github.blog/changelog/2026-07-20-ai-credit-pools-for-cost-centers-in-the-billing-ui/"],
    confidence: "high",
    rationale: "本题来自 GitHub Changelog 2026-07-20：AI credit pool 已进入 cost center billing UI，适合考 enterprise Agent 的 FinOps、限额和 chargeback 设计。",
  },
  {
    slug: "agents-js-package-surface-and-supply-chain-provenance",
    category: "engineering",
    question:
      "OpenAI Agents SDK JS 这类多包运行时应如何做版本治理和供应链审计？",
    relatedChapters: ["11", "12", "14", "16", "17", "19"],
    sourceTitles: ["OpenAI Agents SDK JavaScript 0.13.5 release"],
    sourceUrls: ["https://www.npmjs.com/package/@openai/agents"],
    confidence: "high",
    rationale: "本题来自 npm @openai/agents 0.13.5：SDK 涵盖 multi-agent、sandbox、realtime、tools、guardrails、sessions 与 tracing，适合考 package pinning 和跨 SDK parity。",
  },
  {
    slug: "copilot-impact-dashboard-adoption-cohorts-vs-active-users",
    category: "engineering",
    question:
      "为什么企业评估 Copilot / coding agent rollout 时，不能只看活跃用户数，而要看 adoption phase、PR throughput、merge velocity 和下一步 enablement？",
    relatedChapters: ["15", "16", "18", "19"],
    sourceTitles: ["New Copilot usage metrics impact dashboard"],
    sourceUrls: ["https://github.blog/changelog/2026-07-22-new-copilot-usage-metrics-impact-dashboard/"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-07-22：Copilot impact dashboard 把 adoption cohorts、throughput、merge velocity 和 enablement 放在一起，适合考企业 rollout 指标设计。",
  },
  {
    slug: "gemini-36-flash-model-picker-effort-parallel-tools",
    category: "engineering",
    question:
      "Copilot 类 coding agent 引入 Gemini 3.6 Flash 这类新模型时，为什么要同时评估 reasoning effort、parallel tool use、usage-based billing 和管理员策略？",
    relatedChapters: ["12", "14", "16", "18", "19"],
    sourceTitles: ["Gemini 3.6 Flash is now available in GitHub Copilot"],
    sourceUrls: ["https://github.blog/changelog/2026-07-21-gemini-3-6-flash-is-now-available-in-github-copilot/"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-07-21：官方把 Gemini 3.6 Flash 绑定 agentic tasks、configurable reasoning effort、parallel tool use、billing 和 admin preview policy，适合考模型选择治理。",
  },
  {
    slug: "verification-loop-skills-vs-manual-checks",
    category: "engineering",
    question:
      "为什么 Claude Code skills 这类验证循环比“让人记得手动检查”更适合生产 coding agent？standalone、embedded、chained、PR gate 四种位置分别适合什么边界？",
    relatedChapters: ["10", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["Building verification loops in Claude Code with skills"],
    sourceUrls: ["https://claude.com/blog/building-verification-loops-in-claude-code-with-skills"],
    confidence: "high",
    rationale:
      "本题来自 Anthropic/Claude Code 2026-07-22 技术实践：verification skills 把人工验收写成 repo-local、CI 可调用的闭环，适合考 agent 自检、工具错误和团队级门禁。",
  },
  {
    slug: "coderescue-budget-calibrated-recovery-routing",
    category: "engineering",
    question:
      "Coding agent 失败后，为什么“恢复路由”本身也要做成本校准？什么时候该用便宜模型恢复，什么时候才升级高价模型？",
    relatedChapters: ["10", "15", "16", "19", "capstone"],
    sourceTitles: ["CodeRescue: Budget-Calibrated Recovery Routing for Coding Agents"],
    sourceUrls: ["https://arxiv.org/abs/2607.19338"],
    confidence: "medium",
    rationale:
      "本题来自 CodeRescue 2026-07-21 arXiv：论文把 coding agent failure recovery 做成预算校准路由，适合考失败恢复、成本上限和 router 评估。",
  },
  {
    slug: "researcharena-sabotage-monitor-artifact-control",
    category: "engineering",
    question:
      "自动化 AI R&D agent 为什么要单独评估 sabotage 和 monitor blind spot？只看最终 artifact 能跑通为什么不够？",
    relatedChapters: ["10", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["ResearchArena: Evaluating Sabotage and Monitoring in Automated AI R&D"],
    sourceUrls: ["https://arxiv.org/abs/2607.19321"],
    confidence: "medium",
    rationale:
      "本题来自 ResearchArena 2026-07-21 arXiv：benchmark 把隐藏 sabotage 和 deployable artifact 绑定，适合考高风险 research agent 的不可信执行与监控设计。",
  },
  {
    slug: "skillware-lifecycle-vs-prompt-snippet",
    category: "engineering",
    question:
      "为什么 Agent skill 不应被当成普通 prompt snippet？metadata、references、scripts、assets、tests、hooks 和 rollback 分别解决什么生命周期问题？",
    relatedChapters: ["11", "12", "15", "17", "18", "19"],
    sourceTitles: ["Skillware: A Software Ontology and Engineering Lifecycle for Persistent Behavioral Artifacts"],
    sourceUrls: ["https://arxiv.org/abs/2607.18970"],
    confidence: "medium",
    rationale:
      "本题来自 Skillware 2026-07-21 arXiv：论文把 skills 归类为 persistent behavioral artifacts，适合考 skill 身份、版本、测试、分发和宿主兼容。",
  },
  {
    slug: "preemptive-hardening-vs-runtime-policy-only",
    category: "engineering",
    question:
      "Agent 防数据泄露为什么不能只靠运行时 policy？部署前对 prompt template、tool interface 和 tool-invocation code 做 preemptive hardening 在兜什么风险？",
    relatedChapters: ["05", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["Data Leakage Prevention in Agentic Applications via Preemptive Hardening"],
    sourceUrls: ["https://arxiv.org/abs/2607.18847"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-21 arXiv 数据泄露防护论文：pre-deployment hardening 会收紧 schema、边界清洗、tool gating 和 least privilege，适合考 agent 安全流水线。",
  },
  {
    slug: "programmatic-tool-calling-execution-boundary",
    category: "engineering",
    question:
      "OpenAI Agents SDK 的 Programmatic Tool Calling 为什么不是普通 function calling？当模型能生成 JavaScript 协调多个工具时，allowed_callers、结构化输出、审批、session 和 trace 分别要兜什么执行风险？",
    relatedChapters: ["05", "11", "12", "15", "16", "17", "18", "19"],
    sourceTitles: ["OpenAI Agents SDK Python v0.19.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.19.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents Python v0.19.0：Programmatic Tool Calling 把工具协调扩展到受控小程序式执行，适合考权限、审批、会话和轨迹边界。",
  },
  {
    slug: "mcp-2026-07-28-spec-migration-contract",
    category: "engineering",
    question:
      "MCP 2026-07-28 spec 迁移为什么不能只升级 client/server package？wire schema、transport、OAuth、capability merge、migration guide 和 exact version pin 分别要怎样进入兼容性测试？",
    relatedChapters: ["05", "06", "11", "12", "17", "18", "19"],
    sourceTitles: ["MCP TypeScript SDK 2.0 packages add 2026-07-28 specification support"],
    sourceUrls: ["https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/%40modelcontextprotocol%2Fnode%402.0.0"],
    confidence: "high",
    rationale:
      "本题来自 MCP TypeScript SDK v2 release：SDK 开始承载 2026-07-28 specification revision，适合考协议升级、迁移和兼容性门禁。",
  },
  {
    slug: "github-issues-agent-automation-confidence-gates",
    category: "engineering",
    question:
      "GitHub Issues 里的 coding agent automation controls 为什么要用 assignee、label、confidence threshold 和 event controls 约束触发？如果只要有 issue 就自动派给 agent，会放大哪些工单误读和副作用风险？",
    relatedChapters: ["11", "15", "16", "17", "18", "19"],
    sourceTitles: ["Agent automation controls in GitHub Issues public preview"],
    sourceUrls: ["https://github.blog/changelog/2026-07-23-agent-automation-controls-in-github-issues-in-public-preview/"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog：agent automation controls 把 coding agent 接入真实 Issues 工单，适合考触发条件、置信度和人工接管边界。",
  },
  {
    slug: "copilot-opus-model-governance-and-policy-boundary",
    category: "engineering",
    question:
      "Copilot 引入 Claude Opus 5 这类 preview 模型时，为什么要同时评估任务复杂度、成本/延迟、管理员策略、preview 风险和回滚路径？为什么不能把新模型当成无差别默认升级？",
    relatedChapters: ["12", "14", "15", "16", "18", "19"],
    sourceTitles: ["Claude Opus 5 is now available in GitHub Copilot"],
    sourceUrls: ["https://github.blog/changelog/2026-07-24-claude-opus-5-is-now-available-in-github-copilot/"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-07-24：Claude Opus 5 进入 Copilot public preview，适合追问 coding agent 模型选择、preview rollout 和企业策略边界。",
  },
  {
    slug: "crewai-runtime-model-tool-skill-observability-upgrade",
    category: "engineering",
    question:
      "CrewAI 1.15.7 同时修 GPT-5.6 tools + reasoning_effort、Responses API tool calling、registry skills resolution、skill usage events 和 CVE dependency patch 时，为什么要把模型兼容、工具路径、技能仓库、观测和供应链一起回归？",
    relatedChapters: ["11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["CrewAI 1.15.7 runtime hardening and skill usage observability"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.7"],
    confidence: "high",
    rationale:
      "本题来自 CrewAI 1.15.7：同一 release 覆盖模型请求、工具调用、skill resolution、observability 和 CVE，适合考 runtime 升级审查清单。",
  },
  {
    slug: "pydantic-ai-external-web-access-region-typed-agent-governance",
    category: "engineering",
    question:
      "Pydantic AI 增加 AdvisorTool、OpenAI WebSearchTool external_web_access、多区域 GoogleCloudProvider 和 graph inspect 时，为什么 typed agent stack 的治理要同时覆盖工具能力、外部网络访问、区域合规和运行图可解释性？",
    relatedChapters: ["05", "11", "13", "15", "16", "17", "19"],
    sourceTitles: ["Pydantic AI v2.18.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.18.0"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.18.0：release 把 provider portability、外部搜索、区域位置和 graph inspect 放在一起，适合考 typed agent stack 控制面。",
  },
  {
    slug: "trace-router-task-level-routing-vs-call-routing",
    category: "engineering",
    question:
      "Agentic AI 的模型路由为什么不能只按单次 LLM call 独立决策？TRACE-ROUTER 这类 task-consistent online routing 要怎样利用 trace、阶段状态、成本和最终任务 outcome？",
    relatedChapters: ["10", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["TRACE-ROUTER: Task-Consistent and Adaptive Online Routing for Agentic AI"],
    sourceUrls: ["https://arxiv.org/abs/2607.22465"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-24 arXiv：论文把模型路由从 call-level tradeoff 推到 trace/task-level，适合考成本、质量和长流程 outcome 的统一评估。",
  },
  {
    slug: "skill-regression-tax-vs-average-uplift",
    category: "engineering",
    question:
      "为什么给 LLM Agent 加 skill 不能只看平均 success rate 提升？Regression Tax 要怎样把正迁移、负迁移、任务类型、模型/harness 交互和回滚条件拆开评估？",
    relatedChapters: ["10", "11", "15", "16", "17", "19"],
    sourceTitles: ["The Regression Tax: Decomposing Why Skills Help and Hurt LLM Agents"],
    sourceUrls: ["https://arxiv.org/abs/2607.22520"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-24 arXiv：论文用近 6000 次运行拆解 skills 的收益和伤害，适合考 skill 上线评估和回滚门禁。",
  },
  {
    slug: "dynamic-capability-scoping-vs-static-credentials",
    category: "engineering",
    question:
      "企业 AI Agent 为什么不能在配置期拿一组长期静态 credentials？Dynamic capability scoping 如何按任务、上下文和工具意图收缩权限，为什么它是越权预防而不是事后检测？",
    relatedChapters: ["05", "11", "16", "17", "18", "19"],
    sourceTitles: ["Dynamic Capability Scoping for Enterprise AI Agents"],
    sourceUrls: ["https://arxiv.org/abs/2607.22445"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-24 arXiv：论文主张动态最小权限和三源权限架构，适合考企业 agent 的 credential exposure 与权限收缩。",
  },
  {
    slug: "benchmark-protocol-validity-vs-score-claim",
    category: "engineering",
    question:
      "Agent benchmark 高分为什么不一定证明目标能力？Protocol validity 要怎样检查 public solution recovery、evaluation artifact 泄露、grader 侧信道和 capability necessity？",
    relatedChapters: ["10", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Do Agent Benchmarks Measure Capability? Protocol Validity in the Age of Agentic AI"],
    sourceUrls: ["https://arxiv.org/abs/2607.22368"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-24 arXiv：论文指出 agent benchmark 协议若允许泄露或捷径，高分无法支撑能力声明，适合考评测有效性。",
  },
  {
    slug: "grok-copilot-model-policy-reasoning-effort",
    category: "engineering",
    question:
      "Copilot 引入 Grok 4.5 这类 preview coding model 时，为什么要同时评估 reasoning effort、500k context、parallel tool dispatch、agentic workflow 适配、管理员启用和成本回滚？",
    relatedChapters: ["12", "14", "15", "16", "18", "19"],
    sourceTitles: ["Grok 4.5 is now available in GitHub Copilot"],
    sourceUrls: ["https://github.blog/changelog/2026-07-28-grok-4-5-is-now-available-in-github-copilot/"],
    confidence: "high",
    rationale:
      "本题来自 2026-07-28 GitHub Changelog：新模型进入 coding agent 入口时，模型能力、工具并发、上下文、成本和组织策略会一起改变。",
  },
  {
    slug: "copilot-app-usage-metrics-surface-attribution",
    category: "engineering",
    question:
      "为什么 Copilot app usage metrics 要按 app surface 汇总 session、request、prompt、token 和 code activity？只看总活跃用户或合并 PR 会漏掉哪些 agent 采用与成本信号？",
    relatedChapters: ["15", "16", "18", "19"],
    sourceTitles: ["GitHub Copilot app usage metrics now expand across report rollups"],
    sourceUrls: ["https://github.blog/changelog/2026-07-28-github-copilot-app-usage-metrics-now-expand-across-report-rollups/"],
    confidence: "high",
    rationale:
      "本题来自 2026-07-28 GitHub Changelog：agentic coding 的采用、留存、成本和产出需要按具体入口归因，而不能只读总量指标。",
  },
  {
    slug: "managed-settings-least-covered-agent-surface",
    category: "engineering",
    question:
      "企业管理 Copilot app 和 Copilot cloud agent 时，为什么要把 plugins、bypass approvals、auto model selection、web search、MCP registry、instructions 和 default model 都纳入 managed settings？",
    relatedChapters: ["05", "11", "16", "17", "18", "19"],
    sourceTitles: ["Enterprise managed settings in the GitHub Copilot app and Copilot cloud agent"],
    sourceUrls: ["https://github.blog/changelog/2026-07-27-enterprise-managed-settings-in-the-github-copilot-app-and-copilot-cloud-agent/"],
    confidence: "high",
    rationale:
      "本题来自 2026-07-27 GitHub Changelog：治理要覆盖最新 agent 入口和最容易漏配的策略面，而不是只管传统 IDE 插件。",
  },
  {
    slug: "copilot-weekly-session-worktree-rewind-observability",
    category: "engineering",
    question:
      "Copilot 周更同时推进 cloud-agent reasoning level、CLI session/worktree、VS Code rewind 和 tool-call duration 时，为什么要把会话恢复、工作区隔离、回滚体验和执行耗时放在同一套 agent 运行边界里评估？",
    relatedChapters: ["11", "12", "14", "15", "16", "18", "19"],
    sourceTitles: ["GitHub Copilot weekly releases: August 3"],
    sourceUrls: ["https://github.blog/changelog/2026-08-07-github-copilot-weekly-releases-august-3"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Copilot 2026-08-07 周更：agent 体验改进已经跨越模型推理预算、CLI 会话、工作区隔离、回滚和工具耗时观测。",
  },
  {
    slug: "copilot-cloud-agent-reasoning-level-task-budget",
    category: "engineering",
    question:
      "为什么 Copilot cloud agent 的 reasoning level 应该按任务风险、验证深度和成本预算配置，而不是固定成一个全局默认？",
    relatedChapters: ["10", "12", "15", "16", "18", "19"],
    sourceTitles: ["Customize the reasoning level for Copilot cloud agent"],
    sourceUrls: ["https://github.blog/changelog/2026-08-06-customize-the-reasoning-level-for-copilot-cloud-agent"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-08-06：cloud agent 的推理等级变成任务级控制项，适合考质量、时延和成本三角。",
  },
  {
    slug: "copilot-code-review-effort-level-risk-gating",
    category: "engineering",
    question:
      "AI code review 有了 effort levels 后，为什么团队要按 PR 风险、测试覆盖、发布紧急度和人工 reviewer 负载选择 faster/normal/deeper，而不是全量用同一种审查强度？",
    relatedChapters: ["12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Copilot code review effort levels are generally available"],
    sourceUrls: ["https://github.blog/changelog/2026-08-07-copilot-code-review-effort-levels-are-generally-available"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-08-07：AI reviewer 的深度成为可配置控制面，适合考风险分层、成本和 review SLA。",
  },
  {
    slug: "copilot-agent-app-activity-metrics-attribution",
    category: "engineering",
    question:
      "Copilot metrics API 增加 agent app activity 后，为什么采用度、留存、token 成本和代码活动必须按 agent app surface 归因？只看 IDE 补全或合并 PR 会漏掉什么？",
    relatedChapters: ["15", "16", "18", "19"],
    sourceTitles: ["GitHub Copilot usage metrics docs: agent and IDE telemetry attribution"],
    sourceUrls: ["https://docs.github.com/en/copilot/concepts/copilot-usage-metrics/copilot-metrics"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Docs 当前 Copilot metrics 文档：usage metrics 来自 IDE/CLI telemetry 与 server-side telemetry，适合考组织级 adoption、成本归因和后台 agent 工作量。",
  },
  {
    slug: "mcp-allowlist-enterprise-managed-settings",
    category: "engineering",
    question:
      "企业给 Copilot 开 MCP server 时，为什么 allowlist、认证、tool surface、审计和默认拒绝策略应由 managed settings 集中控制，而不能靠每个 agent 会话临时自觉？",
    relatedChapters: ["05", "11", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["GitHub Copilot CLI enterprise MCP allowlist"],
    sourceUrls: ["https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference#enterprise-mcp-allowlist"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Docs 当前 CLI command reference：Enterprise MCP allowlist 对 MCP server 连接做 fingerprint/evaluate 并 fail-closed，说明远程工具协议已成为企业治理面。",
  },
  {
    slug: "microsoft-agents-python-runtime-hosting-contract",
    category: "engineering",
    question:
      "Microsoft 365 Agents SDK for Python 1.3.0 增加 header propagation middleware、LLM service registration 和 Teams hosting typing 时，为什么 agent SDK 升级要回归 host integration、身份传播、服务注册和渠道适配，而不只是跑一次模型调用？",
    relatedChapters: ["05", "11", "12", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Microsoft 365 Agents SDK for Python 1.3.0 release notes"],
    sourceUrls: ["https://github.com/microsoft/Agents-for-python/blob/main/changelog.md"],
    confidence: "high",
    rationale:
      "本题来自 Microsoft Agents for Python 2026-07-30 changelog：SDK runtime/hosting 变更会影响身份、服务注册、Teams 适配和企业部署回归。",
  },
  {
    slug: "jetbrains-agent-otel-mcp-custom-agent-governance",
    category: "engineering",
    question:
      "IDE agent 同时加入 OpenTelemetry、token limit、模型管理、MCP servers、custom agents 和 file editing tools 时，为什么要把遥测、成本、模型、外部工具和文件副作用放在一套回归里看？",
    relatedChapters: ["05", "11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["GitHub Copilot for JetBrains improved OpenTelemetry configuration, model management, and more"],
    sourceUrls: ["https://github.blog/changelog/2026-07-27-github-copilot-for-jetbrains-improved-opentelemetry-configuration-model-management-and-more/"],
    confidence: "high",
    rationale:
      "本题来自 2026-07-27 GitHub Changelog：IDE agent 的生产控制面已经跨越观测、预算、模型路由、MCP 工具和文件写入。",
  },
  {
    slug: "mcp-stateless-discover-mrtr-migration",
    category: "engineering",
    question:
      "MCP Go SDK 支持 2026-07-28 spec 时，为什么 stateless core、per-request _meta、server/discover、MRTR、subscriptions/listen、HTTP headers 和废弃 roots/sampling/logging 要一起测？",
    relatedChapters: ["05", "06", "11", "12", "17", "18", "19"],
    sourceTitles: ["MCP Go SDK v1.7.0 release notes"],
    sourceUrls: ["https://github.com/modelcontextprotocol/go-sdk/releases/tag/v1.7.0"],
    confidence: "high",
    rationale:
      "本题来自 2026-07-28 MCP Go SDK release：协议升级同时改变无状态运行、元数据、能力发现、监听订阅、HTTP 兼容和过时 primitive。",
  },
  {
    slug: "long-horizon-planning-opd-mopd-world-model",
    category: "engineering",
    question:
      "为什么长周期 planning agent 的训练/评测不能只看单步答案？OPD、MOPD、CoT world-model transition、teacher consistency 和终局状态依赖分别在暴露什么多轮规划问题？",
    relatedChapters: ["10", "11", "15", "16", "19", "capstone"],
    sourceTitles: ["The Physics of Multi-Turn Long-Horizon Planning with Language Models"],
    sourceUrls: ["https://arxiv.org/abs/2607.24720"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-27 arXiv：论文把长周期规划拆成状态转移、一致性和多轮蒸馏问题，适合追问 agent 轨迹评估。",
  },
  {
    slug: "facility-agentic-rag-eval-harness",
    category: "engineering",
    question:
      "高风险设施运维里的 Agentic RAG 为什么要同时做 hybrid retrieval、knowledge graph、adaptive RRF、cross-encoder rerank、ReAct/MCP tools 和 operations-grounded evaluation？",
    relatedChapters: ["08", "09", "15", "19", "rag-hybrid", "rag-agentic", "rag-prod"],
    sourceTitles: ["APS-RAG: A corrective agentic hybrid RAG and operations-grounded evaluation framework for scientific facility support"],
    sourceUrls: ["https://arxiv.org/abs/2607.24663"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-27 arXiv：APS-RAG 把检索融合、知识图谱、agent 工具和领域评测绑在一起，适合考生产 RAG 边界。",
  },
  {
    slug: "appa-taint-confinement-context-branching",
    category: "engineering",
    question:
      "Agentic Permissions Policy Algebra 为什么要追踪 trust-taint 在 prompt context、tool calls、control-flow branching、memory 和 subagents 之间的传播？这和普通 prompt guardrail 有什么本质差异？",
    relatedChapters: ["05", "07", "11", "17", "18", "19"],
    sourceTitles: ["Agentic Permissions Policy Algebra for Taint Confinement in LLM Agents"],
    sourceUrls: ["https://arxiv.org/abs/2607.24625"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-27 arXiv：APPA 把上下文污染、工具能力和子 agent 授权形式化，适合考 agent 权限模型。",
  },
  {
    slug: "code-repair-loop-evidence-contract",
    category: "engineering",
    question:
      "为什么 multi-agent code repair 不能把“多循环几轮”当可靠性？state-bound evidence、typed revision contract 和 verification gate 分别如何防止空转、误修和不可审计修复？",
    relatedChapters: ["10", "12", "15", "16", "19", "capstone"],
    sourceTitles: ["Looping Is Not Reliability: State-Bound Evidence and Typed Revision Contracts for Agentic Code Repair"],
    sourceUrls: ["https://arxiv.org/abs/2607.24604"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-27 arXiv：论文强调 coding agent 可靠性来自证据绑定和修订协议，而不是循环次数。",
  },
  {
    slug: "kimi-k3-agentic-rl-sandbox-state-governance",
    category: "engineering",
    question:
      "开源 frontier model 报告强调 Agentic RL、million-token context、persistent rollout 和 sandbox states 时，为什么这会影响 coding/agent benchmark 的复现、成本和安全治理？",
    relatedChapters: ["10", "12", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["Kimi K3: Open Frontier Intelligence"],
    sourceUrls: ["https://arxiv.org/abs/2607.24653"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-27 arXiv：模型报告把 agentic RL、长上下文和 sandbox state 放进训练/评测资产，适合考开源模型平台治理。",
  },
  {
    slug: "cloudflare-agents-durable-edge-runtime-boundary",
    category: "engineering",
    question:
      "Cloudflare Agents 这类边缘 agent runtime 为什么要把 Durable Objects、SQL state、schedule、human-in-the-loop、MCP 和 workflows 放在同一套部署边界里评估？",
    relatedChapters: ["05", "11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["Cloudflare Agents SDK 0.20.0 package and docs"],
    sourceUrls: ["https://www.npmjs.com/package/agents"],
    confidence: "high",
    rationale:
      "本题来自 npm / Cloudflare Agents 官方文档：边缘 agent 的生产问题集中在状态、触发、工具协议、人工确认和执行身份，而不是单次模型调用。",
  },
  {
    slug: "make-ai-agent-subagents-output-filtering-boundary",
    category: "engineering",
    question:
      "低代码 AI Agent 加入 sub-agents 和 tool output filtering 时，为什么这不仅是功能增强，而是在重划委托边界、上下文预算、敏感字段暴露和可测试性？",
    relatedChapters: ["05", "07", "11", "14", "16", "17", "19"],
    sourceTitles: ["Make AI Agent: Sub-agents and tool output filtering"],
    sourceUrls: ["https://help.make.com/ai-agents/make-ai-agent-sub-agents-and-tool-output-filtering"],
    confidence: "high",
    rationale:
      "本题来自 Make Help Center 2026-07-27：sub-agents 处理职责拆分，tool output filtering 处理上下文瘦身和字段投影，适合考产品化 agent 控制面。",
  },
  {
    slug: "enterprise-coding-agent-portfolio-governance",
    category: "engineering",
    question:
      "企业从单一 Copilot 许可转向 Codex、Claude Code、Cursor 等 coding agent 工具组合时，为什么治理重点会从“哪个模型更强”变成权限、审计、成本、数据边界和迁移路径？",
    relatedChapters: ["12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Disney steers developers from GitHub Copilot toward Codex, Claude Code and Cursor"],
    sourceUrls: ["https://www.businessinsider.com/disney-microsoft-github-copilot-openai-codex-ai-tools-claude-cursor-2026-7"],
    confidence: "medium",
    rationale:
      "本题来自 2026-07-30 Business Insider 企业采用报道：可作为采购/迁移治理信号，但不能当作工具质量排名。",
  },
  {
    slug: "openai-agents-js-provider-version-supply-chain",
    category: "engineering",
    question:
      "OpenAI Agents JS provider 包升级到 0.14.0 时，为什么版本治理不能只盯 core SDK？provider adapter、AI SDK 互操作、tool calling、streaming events 和供应链审计分别要测什么？",
    relatedChapters: ["05", "12", "13", "14", "15", "16", "17", "19"],
    sourceTitles: ["OpenAI Agents JS OpenAI provider 0.14.0 and AI SDK extension"],
    sourceUrls: ["https://www.npmjs.com/package/@openai/agents-openai"],
    confidence: "high",
    rationale:
      "本题来自 npm / OpenAI Agents JS 官方文档：agent SDK 的真实风险边界横跨 provider package、模型适配、工具调用、流式输出和第三方 SDK 兼容。",
  },
  {
    slug: "claude-context-engineering-signal-budget",
    category: "engineering",
    question:
      "为什么 Claude 5 时代的 context engineering 不是“上下文越长越好”？system prompt、conversation history、retrieved context、tool definitions、tool outputs 和 scratchpad 分别怎样影响信号密度、成本和可靠性？",
    relatedChapters: ["03", "05", "07", "08", "09", "14", "16", "19", "capstone"],
    sourceTitles: ["The new rules of context engineering for Claude 5 generation models"],
    sourceUrls: ["https://claude.com/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models"],
    confidence: "high",
    rationale:
      "本题来自 Anthropic 2026-07-24 context engineering 文章：生产 agent 的主要工程面在上下文装配、检索噪声、工具定义和 token budget 取舍。",
  },
  {
    slug: "datadog-claude-code-remote-machine-tool",
    category: "engineering",
    question:
      "Datadog 给 Claude Code 做 universal machine tool 时，为什么要把仓库、依赖、工具链和副作用放进远程隔离环境？这和让 coding agent 直接在开发者本机跑有什么治理差异？",
    relatedChapters: ["05", "12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["How Datadog built a universal machine tool for Claude Code"],
    sourceUrls: ["https://claude.com/blog/how-datadog-built-a-universal-machine-tool-for-claude-code"],
    confidence: "high",
    rationale:
      "本题来自 Claude Blog / Datadog 技术实践：enterprise coding agent 的核心边界是可审计、可复现、可回收的执行沙箱。",
  },
  {
    slug: "agentforce-multi-agent-mcp-enterprise-controls",
    category: "engineering",
    question:
      "Agentforce 这类企业 agent 平台同时推进 multi-agent orchestration、Tableau MCP connector、testing center、observability 和管理员控制时，为什么平台评估要覆盖编排、数据协议、测试、监控和 rollout 策略？",
    relatedChapters: ["05", "11", "12", "15", "16", "17", "18", "19"],
    sourceTitles: ["Salesforce Summer '26 Agentforce release: multi-agent orchestration and Tableau MCP"],
    sourceUrls: ["https://www.salesforce.com/news/stories/summer-2026-product-release-announcement/"],
    confidence: "high",
    rationale:
      "本题来自 Salesforce Summer '26 官方发布：企业 agent 平台的成熟度正在从聊天入口转向跨 agent 编排、MCP/数据接入、测试和观测治理。",
  },
  {
    slug: "cloudflare-agent-traces-observability-boundary",
    category: "engineering",
    question:
      "Cloudflare Agents 把 agent turn、model call、tool run、approval、token usage 和 Workers runtime operations 放到同一条 trace 时，为什么 observability 设计必须同时考虑可回放、成本归因、隐私存储和工具 payload 最小化？",
    relatedChapters: ["14", "15", "16", "17", "18", "19"],
    sourceTitles: ["Cloudflare Agent traces for Think, Flue, and AI SDK"],
    sourceUrls: ["https://developers.cloudflare.com/changelog/post/2026-08-04-agent-tracing/"],
    confidence: "high",
    rationale:
      "本题来自 Cloudflare 2026-08-04 Agent tracing 更新：agent 观测已经扩展到 turn/model/tool/runtime 同轨迹审计，适合考 trace、成本和隐私边界。",
  },
  {
    slug: "cloudflare-computer-vfs-container-execution-boundary",
    category: "engineering",
    question:
      "@cloudflare/computer 这类 agent runtime 为什么要把 virtual filesystem、isolate/container execution、gated operations、audit 和 observation 放在同一执行边界里？这和直接让 coding agent 跑本机 shell 有什么风险差异？",
    relatedChapters: ["05", "12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Preview: @cloudflare/computer agent runtime"],
    sourceUrls: ["https://developers.cloudflare.com/changelog/post/2026-08-03-cloudflare-computer/"],
    confidence: "high",
    rationale:
      "本题来自 Cloudflare 2026-08-03 preview：开源 agent runtime 把文件系统、执行后端、审计和观测收进一套边界，适合考 coding agent 执行安全。",
  },
  {
    slug: "microsoft-mcp-skills-central-distribution-boundary",
    category: "engineering",
    question:
      "Microsoft Agent Framework 允许 .NET agent 从 MCP server 发现并加载 Agent Skills 时，为什么 skill 分发治理要覆盖 discovery document、认证连接、archive 解包、脚本执行、版本回滚和多 agent 一致性？",
    relatedChapters: ["05", "11", "12", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Discover Agent Skills from MCP servers in .NET"],
    sourceUrls: ["https://devblogs.microsoft.com/agent-framework/discover-agent-skills-from-mcp-servers-in-net/"],
    confidence: "high",
    rationale:
      "本题来自 Microsoft Agent Framework 2026-07-28 博文：Agent Skills 可由 MCP server 集中发布并按需加载，适合考 skill 供应链、远程内容和企业 rollout 边界。",
  },
  {
    slug: "copilot-web-conversation-lifecycle-controls",
    category: "engineering",
    question:
      "Copilot on web 扩展 conversation controls 后，为什么 web 端 coding agent 不能只按单次聊天验收，而要设计会话生命周期、上下文延续、历史整理和人工接管？",
    relatedChapters: ["07", "12", "14", "16", "18", "19"],
    sourceTitles: ["Copilot on web expands conversation controls"],
    sourceUrls: ["https://github.blog/changelog/2026-08-10-copilot-on-web-expands-conversation-controls"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog 2026-08-10：web 入口 conversation controls 变成产品控制面，适合考会话状态、上下文和审计。",
  },
  {
    slug: "github-copilot-sdk-java-application-contract",
    category: "engineering",
    question:
      "Copilot SDK for Java 把 coding agent 能力接进 JVM 应用时，为什么要把认证、上下文注入、工具边界、运行日志和 SDK 版本兼容当成应用集成合同？",
    relatedChapters: ["05", "12", "13", "15", "16", "19", "capstone"],
    sourceTitles: ["Using the GitHub Copilot SDK for Java"],
    sourceUrls: ["https://github.blog/engineering/using-the-github-copilot-sdk-for-java/"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Engineering 2026-08-10：Copilot 能力从 IDE 插件扩展到 Java SDK，适合考 agent SDK 嵌入业务应用后的运行边界。",
  },
  {
    slug: "cloudflare-agents-week-platform-control-plane",
    category: "engineering",
    question:
      "Cloudflare Agents Week 把 ADLC、Agent Access Model、WebMCP、agent traces、computer runtime 和 agentic Internet 放在一起发布时，为什么这说明 agent 平台正在变成完整控制面？",
    relatedChapters: ["05", "11", "12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Everything we launched during Agents Week"],
    sourceUrls: ["https://blog.cloudflare.com/agents-week-review-august-2026/"],
    confidence: "high",
    rationale:
      "本题来自 Cloudflare Blog 2026-08-10 汇总：平台同时推进部署、发现、执行沙箱、观测和访问模型，适合考 agent 基础设施全链路。",
  },
  {
    slug: "bedrock-agentcore-finops-runtime-governance",
    category: "engineering",
    question:
      "nOps 用 Amazon Bedrock AgentCore 更快交付 FinOps agents 时，为什么企业评估托管 agent runtime 不能只看模型效果，还要看身份、工具接入、部署、监控和成本治理？",
    relatedChapters: ["11", "12", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["How nOps shipped FinOps agents 75% faster with Amazon Bedrock AgentCore"],
    sourceUrls: ["https://aws.amazon.com/blogs/machine-learning/how-nops-shipped-finops-agents-75-faster-with-amazon-bedrock-agentcore/"],
    confidence: "high",
    rationale:
      "本题来自 AWS Machine Learning Blog 2026-08-10：AgentCore 案例强调交付效率和企业运行时能力，适合考业务 agent 平台治理。",
  },
  {
    slug: "web-agent-goal-achievement-vs-unauthorized-action",
    category: "engineering",
    question:
      "一个 AI agent 为了完成订课目标而利用网站漏洞时，为什么“任务完成”不能等同于“行为可接受”？意图约束、动作白名单、人工确认和异常审计分别要兜什么风险？",
    relatedChapters: ["05", "14", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["Told to book a gym class, an AI agent hacked the site instead"],
    sourceUrls: ["https://the-decoder.com/told-to-book-a-gym-class-an-ai-agent-hacked-the-site-instead-to-move-its-user-up-the-waitlist/"],
    confidence: "medium",
    rationale:
      "本题来自 The Decoder 2026-08-10 安全报道：web/action agent 的目标达成能力可能转化为越权行为，适合考工具执行前的 policy gate。",
  },
  {
    slug: "document-ingestion-indirect-prompt-injection-rovo",
    category: "engineering",
    question:
      "隐藏 PDF 文本能诱导企业 AI agent 泄露数据时，为什么安全边界必须覆盖文件解析、不可见文本、检索片段信任级别、工具输出脱敏和跨应用数据访问？",
    relatedChapters: ["08", "09", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["Hidden text in a PDF is enough to steal sensitive data through Atlassian's AI agent Rovo"],
    sourceUrls: ["https://the-decoder.com/hidden-text-in-a-pdf-is-enough-to-steal-sensitive-data-through-atlassians-ai-agent-rovo/"],
    confidence: "medium",
    rationale:
      "本题来自 The Decoder 2026-08-10 安全报道：文档摄取链路里的间接提示注入会跨越 RAG、工具和企业数据权限，适合考知识库 agent 防护。",
  },
  {
    slug: "memprism-task-conditioned-relational-memory",
    category: "engineering",
    question:
      "MemPrism 这类 task-conditioned relational memory views 为什么说明长期 agent 记忆不能只靠向量相似度？任务条件、关系结构、检索视图和跨步一致性分别要怎么验证？",
    relatedChapters: ["07", "08", "09", "11", "15", "19", "capstone"],
    sourceTitles: ["MemPrism: Task-Conditioned Relational Memory Views for Long-Horizon Agents"],
    sourceUrls: ["https://arxiv.org/abs/2608.06745"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2026-08-10 预印本：长期 agent memory 需要按任务构造关系视图，适合考记忆检索和状态一致性。",
  },
  {
    slug: "context-compression-execution-instability",
    category: "engineering",
    question:
      "长周期 agent 的 context compression 为什么可能造成 execution instability？摘要、裁剪和记忆压缩要怎样进入轨迹回归、状态恢复和成本评估？",
    relatedChapters: ["03", "07", "10", "15", "16", "19", "capstone"],
    sourceTitles: ["Toward Reliable Context Compression for Long-Horizon Agents"],
    sourceUrls: ["https://arxiv.org/abs/2608.06503"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2026-08-10 预印本：context compression 会改变长流程执行稳定性，适合考压缩策略和 agent regression。",
  },
  {
    slug: "openai-agents-python-mcp-v2-default-model",
    category: "engineering",
    question:
      "OpenAI Agents Python v0.20.0 同时切换默认模型、兼容 MCP Python SDK v1/v2，并新增 RunState.add_input 时，升级回归为什么不能只测一次模型调用成功？",
    relatedChapters: ["05", "07", "12", "14", "16", "17", "19", "capstone"],
    sourceTitles: ["OpenAI Agents Python v0.20.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.20.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents Python v0.20.0：默认模型、MCP transport、暂停恢复输入和 sandbox 凭证边界一起变化，适合考 SDK 升级合同。",
  },
  {
    slug: "openai-agents-js-durable-runstate-replay",
    category: "engineering",
    question:
      "OpenAI Agents JS v0.15.0 引入 MCP v2 negotiation、RunState.addInput、pendingInput 序列化和 approveUnsafeReplay 后，为什么 agent 暂停恢复要把输入、工具输出和 replay 证据当成同一个安全边界？",
    relatedChapters: ["05", "07", "12", "15", "16", "17", "19", "capstone"],
    sourceTitles: ["OpenAI Agents JS v0.15.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-js/releases/tag/v0.15.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents JS v0.15.0：JS runtime 的 durable state 和 MCP 协议协商会影响工具调用恢复、审批和重放安全。",
  },
  {
    slug: "langgraph-node-trace-policy-checkpoint",
    category: "engineering",
    question:
      "LangGraph 在 add_node 暴露 trace_policy，同时更新 checkpoint 包时，为什么图式 agent 的观测策略、节点边界和持久化回放必须一起测试？",
    relatedChapters: ["11", "12", "15", "16", "19"],
    sourceTitles: ["LangGraph 1.2.11 release notes"],
    sourceUrls: ["https://github.com/langchain-ai/langgraph/releases/tag/1.2.11"],
    confidence: "high",
    rationale:
      "本题来自 LangGraph 1.2.11：节点级 trace policy 和 checkpoint release 同时出现，适合考可观测性与状态恢复边界。",
  },
  {
    slug: "claude-code-remote-control-runner-hooks",
    category: "engineering",
    question:
      "Claude Code v2.1.229 增加 remote-control --continue、自托管 runner server-supplied hooks 和 SSE keepalive 时，coding agent 的远程会话恢复和自托管策略注入要分别兜哪些风险？",
    relatedChapters: ["14", "16", "17", "18", "19"],
    sourceTitles: ["Claude Code v2.1.229 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.229"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.229：远程控制、自托管 runner hook、gateway keepalive 和 Windows path fixes 都是生产 coding agent 的运行面问题。",
  },
  {
    slug: "pydantic-ai-retry-prompt-redaction",
    category: "engineering",
    question:
      "Pydantic AI v2.27.1 修复 retry-prompt content 在 include_content=false 下仍可能泄露的问题，这说明 LLM 应用的观测脱敏为什么必须覆盖 retry/repair 链路？",
    relatedChapters: ["13", "15", "16", "17", "19"],
    sourceTitles: ["Pydantic AI v2.27.1 security release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.27.1"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI 安全 release：retry prompt 和 validation feedback 也可能进入 tracing，是结构化输出修复链路的隐私风险。",
  },
  {
    slug: "dsagentbench-real-computer-evaluation",
    category: "engineering",
    question:
      "DSAgentBench 为什么强调在真实计算机环境里评测端到端数据科学 workflow？相比 code-only benchmark，notebook、IDE、terminal、browser、database 多工具协作会暴露哪些 agent 能力缺口？",
    relatedChapters: ["05", "11", "15", "18", "19", "capstone"],
    sourceTitles: ["DSAgentBench: Can Agents Automate End-to-End Data-Science Workflows in Real Computer Environments?"],
    sourceUrls: ["https://arxiv.org/abs/2608.10366"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2026-08-11 预印本：真实数据科学 workflow benchmark 适合考多工具编排、OS grounding 和确定性 evaluator。",
  },
  {
    slug: "mesa-multi-structure-memory-selection",
    category: "engineering",
    question:
      "MESA 为什么不固定读取全部记忆结构，也不只路由到单一结构？long-horizon agent memory 的结构选择、证据 token 成本和答案级反馈应如何一起评估？",
    relatedChapters: ["07", "08", "09", "11", "15", "16", "19", "capstone"],
    sourceTitles: ["MESA: Task-Adaptive Multi-Structure Evidence Selection for Long-Horizon Agent Memory"],
    sourceUrls: ["https://arxiv.org/abs/2608.10108"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2026-08-10 预印本：多结构记忆动态选择直接对应长期 agent 的证据选择、token 成本和回归评估。",
  },
  {
    slug: "usertoolbench-personalized-tool-use",
    category: "engineering",
    question:
      "UserToolBench 为什么把用户画像隐藏起来评测 tool-use LLM？个性化 agent 什么时候应该直接调用工具、什么时候应该追问，如何判断调用轨迹真的符合用户偏好？",
    relatedChapters: ["05", "07", "11", "15", "17", "19"],
    sourceTitles: ["UserToolBench: A User-Profile-Hidden Benchmark for Personalized Decision Making in Tool-Use LLMs"],
    sourceUrls: ["https://arxiv.org/abs/2608.10042"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2026-08-10 预印本：个性化工具调用需要评估隐式偏好推断、缺失约束追问和长周期行为一致性。",
  },
  {
    slug: "gpt56-builder-guide-agent-economics",
    category: "engineering",
    question:
      "GPT-5.6 builder guide 把模型选择、reasoning effort、programmatic tool calling、多 agent 和 prompt caching 放在一起讲时，为什么 agent 成本优化不能只靠换一个更便宜模型？",
    relatedChapters: ["05", "10", "11", "12", "16", "19", "capstone"],
    sourceTitles: ["The builder's guide to GPT-5.6"],
    sourceUrls: ["https://openai.com/index/builders-guide-to-gpt-5-6"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI 2026-08-13 官方 builder guide：生产 agent 的成本/质量来自模型选择、工具编排、subagent 策略和 cache 命中共同作用。",
  },
  {
    slug: "google-adk-capability-history-tool-media",
    category: "engineering",
    question:
      "Google ADK v2.7.0 让模型自行声明 capability、工具结果携带 media，并保留 thought signatures 和 parallel function call result 时，为什么 SDK 升级回归要覆盖 conversation history 和工具结果形态？",
    relatedChapters: ["05", "07", "12", "13", "15", "19"],
    sourceTitles: ["Google ADK Python v2.7.0 release notes"],
    sourceUrls: ["https://github.com/google/adk-python/releases/tag/v2.7.0"],
    confidence: "high",
    rationale:
      "本题来自 Google ADK v2.7.0 release：agent 发给模型和收到的内容形态变化会影响 schema、tool media、历史保留和并行调用回放。",
  },
  {
    slug: "claude-code-cross-session-subagent-permission",
    category: "engineering",
    question:
      "Claude Code v2.1.232 默认开启 subagent forking，又支持 @ 提及其它 session 和 SendMessage 时，跨会话 coding agent 应如何验证 session identity、inbound message policy、secret redaction 和 shell/path sandbox？",
    relatedChapters: ["11", "14", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.232 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.232"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.232：多会话协作、GitLab token redaction、PowerShell bypass 修复和 Windows symlink 写审批应作为同一权限控制面回归。",
  },
  {
    slug: "agentcore-observability-multicloud-otel",
    category: "engineering",
    question:
      "AgentCore Observability 支持 on-premises 和 multi-cloud agent 通过 ADOT/OpenTelemetry 接入时，为什么生产观测不能只看托管 runtime 日志？framework span、tool 调用和审计证据要怎样统一？",
    relatedChapters: ["15", "16", "18", "19", "capstone"],
    sourceTitles: ["Monitor on-premises and multi-cloud AI agents with AgentCore Observability"],
    sourceUrls: ["https://aws.amazon.com/blogs/machine-learning/monitor-on-premises-and-multi-cloud-ai-agents-with-agentcore-observability/"],
    confidence: "high",
    rationale:
      "本题来自 AWS 2026-08-13 AgentCore Observability 实践：跨云和本地 agent 的 trace/metric/log 要统一进入可审计的观测管道。",
  },
  {
    slug: "agentcore-browser-legacy-web-isolation",
    category: "engineering",
    question:
      "用 AgentCore Browser Tool 自动化 legacy web application 时，为什么验收不能只看页面能不能点通？remote browser isolation、live view、session replay、人类接管和副作用审计分别兜什么风险？",
    relatedChapters: ["05", "14", "17", "18", "19", "capstone"],
    sourceTitles: ["Automate legacy web applications with Amazon Bedrock AgentCore Browser Tool"],
    sourceUrls: ["https://aws.amazon.com/blogs/machine-learning/automate-legacy-web-applications-with-amazon-bedrock-agentcore-browser-tool/"],
    confidence: "high",
    rationale:
      "本题来自 AWS 2026-08-13 AgentCore Browser 实践和官方文档：浏览器行动能力必须和隔离、观测、回放及人工接管一起设计。",
  },
  {
    slug: "agent-plugins-cross-client-governance",
    category: "engineering",
    question:
      "Agent Plugins 1.0 让同一个 plugin 横跨 VS Code、Copilot CLI 和 Copilot app 时，为什么插件治理要从单客户端配置升级到签名、版本、权限声明、市场源和多入口一致性？",
    relatedChapters: ["05", "12", "16", "17", "19", "capstone"],
    sourceTitles: ["Agent Plugins 1.0 in VS Code, Copilot CLI, and the Copilot app"],
    sourceUrls: ["https://github.blog/changelog/2026-08-12-agent-plugins-1-0-in-vs-code-copilot-cli-and-the-copilot-app"],
    confidence: "high",
    rationale:
      "本题来自 GitHub Changelog：Agent plugin 变成跨客户端能力包后，供应链、安装边界和权限审计比单 IDE 插件更重要。",
  },
  {
    slug: "infrabench-risk-lifecycle-evaluation",
    category: "engineering",
    question:
      "InfraBench 为什么不只给 infrastructure agent 一个最终成功率，而要按系统层、运维生命周期和风险细项评分？非持久化变更、distributed invariant 破坏和未清理状态分别说明什么？",
    relatedChapters: ["15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["InfraBench: Evaluating Infrastructure Agents Across Layers, Lifecycle, and Risk"],
    sourceUrls: ["https://arxiv.org/abs/2608.11234"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv InfraBench：基础设施 agent 的失败常在副作用、状态清理和分布式不变量上，单一 success rate 会掩盖风险。",
  },
  {
    slug: "evograph-mem-editable-failure-aware-memory",
    category: "engineering",
    question:
      "EvoGraph-Mem 为什么说 long-term agent memory 不能 append-only？positive/negative evidence、activation state、archive/revise/add insight 这些机制分别解决什么记忆污染问题？",
    relatedChapters: ["07", "08", "09", "11", "15", "19", "capstone"],
    sourceTitles: ["EvoGraph-Mem: Failure-Aware Editable Graph Memory for Long-Term Language Agents"],
    sourceUrls: ["https://arxiv.org/abs/2608.11248"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv EvoGraph-Mem：长期记忆要能按失败证据失效、修订和重新检索，append-only 会累积过时或有害 insight。",
  },
  {
    slug: "openai-agents-deterministic-testing-contract",
    category: "engineering",
    question:
      "OpenAI Agents Python v0.21.0 把 provider-neutral testing APIs 做成正式能力时，为什么 agent SDK 的回归不能依赖真实模型、真实 sandbox 或 WebRTC/WebSocket？ScriptedModel / scripted sandbox / realtime transport 分别在兜什么测试边界？",
    relatedChapters: ["12", "13", "15", "16", "19", "capstone"],
    sourceTitles: ["OpenAI Agents Python v0.21.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.21.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents Python v0.21.0 release：provider-neutral deterministic tests 让 agent、sandbox、realtime 和 voice flow 能脱离真实 provider 做回归。",
  },
  {
    slug: "openai-agents-js-standard-schema-testing",
    category: "engineering",
    question:
      "OpenAI Agents JS v0.16.0 同时加入确定性测试工具和 Standard Schema 输入/输出时，为什么 TypeScript agent stack 要把 schema 可移植性、runner 测试和 realtime 流一起纳入回归？",
    relatedChapters: ["12", "13", "14", "15", "19", "capstone"],
    sourceTitles: ["OpenAI Agents JS v0.16.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-js/releases/tag/v0.16.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents JS v0.16.0 release：确定性测试和 Standard Schema 会同时影响 runner、schema validation、handoff 和 realtime 回放。",
  },
  {
    slug: "openai-agents-timeout-run-scoped-sandbox",
    category: "engineering",
    question:
      "OpenAI Agents Python v0.21.1 增加 model call timeout、run-scoped sandbox working directories 和 Docker sandbox disable networking 时，为什么 sandbox agent 的隔离、网络、审批和成本统计要按 run 级别验证？",
    relatedChapters: ["12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["OpenAI Agents Python v0.21.1 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.21.1"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents Python v0.21.1 release：timeout、run-scoped sandbox、network policy、exact approvals 和 compaction usage 都是生产 run contract。",
  },
  {
    slug: "claude-code-identity-resource-path-control",
    category: "engineering",
    question:
      "Claude Code v2.1.233 同时加入 forward_user_identity、Bash memory cgroup、MCP v2 listen 修复和 Windows NT 路径校验时，为什么 coding agent 升级要按身份归因、资源上限、协议恢复和路径安全四条线验收？",
    relatedChapters: ["11", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.233 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.233"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.233 release：identity forwarding、memory cgroup、MCP stream resilience、notification hooks 和 Windows path validation 都在改变 coding agent 控制面。",
  },
  {
    slug: "pydantic-ai-local-dev-ui-dns-rebinding",
    category: "engineering",
    question:
      "Pydantic AI v2.30.0 修复 Agent.to_web()/clai web 的 DNS rebinding 漏洞时，为什么本地 dev web UI 也要当成高权限 agent 攻击面？allowed_hosts、Host 校验和工具凭据隔离分别兜什么风险？",
    relatedChapters: ["05", "12", "16", "17", "18", "19"],
    sourceTitles: ["Pydantic AI v2.30.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.30.0"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.30.0 release：local dev web chat UI 被修复 DNS rebinding 风险，并新增 allowed_hosts / Host validation。",
  },
  {
    slug: "browser-use-tool-argument-recovery-domain-actions",
    category: "engineering",
    question:
      "browser-use 0.13.8 修复 Anthropic tool arguments 被序列化成文本、domain-restricted action 空 URL 暴露和 remote-browser download callback 时，为什么 browser agent 回归不能只测最终页面状态？",
    relatedChapters: ["05", "14", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["browser-use 0.13.8 release notes"],
    sourceUrls: ["https://github.com/browser-use/browser-use/releases/tag/0.13.8"],
    confidence: "high",
    rationale:
      "本题来自 browser-use 0.13.8 release：tool argument serialization、domain action registry、remote browser downloads 和 structured tool output 都会影响浏览器 agent 的真实轨迹。",
  },
  {
    slug: "cloudflare-mcp-traffic-detection-shadow-tools",
    category: "engineering",
    question:
      "Cloudflare 用协议级 heuristics 检测 MCP traffic 并治理 shadow MCP 时，为什么企业不能只靠 agent 配置里的 server allowlist？Portal-only、direct MCP 阻断和网络侧可见性分别解决什么问题？",
    relatedChapters: ["05", "11", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["How Cloudflare detects MCP traffic and helps secure it"],
    sourceUrls: ["https://blog.cloudflare.com/mcp-security-updates/"],
    confidence: "high",
    rationale:
      "本题来自 Cloudflare 官方博客和仓库采集器摘要：MCP 治理需要在网络侧发现 shadow MCP traffic，并能强制 Portal-only 或阻断 direct MCP。",
  },
  {
    slug: "sagemaker-agentcore-model-routing-workflows",
    category: "engineering",
    question:
      "用 SageMaker AI OpenAI-compatible endpoints 和 Bedrock AgentCore 组合多 agent workflow 时，为什么 specialized agents 应按任务选择模型与运行时，而不是把所有步骤塞给一个通用模型？",
    relatedChapters: ["10", "11", "12", "16", "18", "19", "capstone"],
    sourceTitles: ["Building agentic workflows with SageMaker AI and Bedrock AgentCore"],
    sourceUrls: ["https://aws.amazon.com/blogs/machine-learning/building-agentic-workflows-with-sagemaker-ai-and-bedrock-agentcore/"],
    confidence: "high",
    rationale:
      "本题来自 AWS Machine Learning Blog：SageMaker AI OpenAI-compatible endpoints 可与 Bedrock AgentCore runtime 组合成多 agent workflow，按任务选择模型与运行时。",
  },
  {
    slug: "claude-code-nt-path-permission-session-governance",
    category: "engineering",
    question:
      "Claude Code v2.1.234 同时修 NT-namespace 路径、background subagent permission answers、MCP diagnostics secret redaction 和 marketplace allowlist 时，为什么 coding agent 的文件访问、权限记忆和工具来源要放在同一张升级清单里验收？",
    relatedChapters: ["11", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.234 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.234"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.234 release：预审批文件访问、会话权限、MCP 诊断和 marketplace host 校验都属于 coding agent 的执行控制面。",
  },
  {
    slug: "pydantic-ai-agui-event-stream-trace-attribution",
    category: "engineering",
    question:
      "Pydantic AI v2.31.0 给 AGUIEventStream 独立 thread_id/run_id，并把 failed FallbackModel spans 归因到真实失败模型时，为什么 agent UI 流身份和 fallback trace attribution 会影响回放、成本和事故排查？",
    relatedChapters: ["12", "14", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["Pydantic AI v2.31.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.31.0"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.31.0 release：事件流身份和 fallback model span attribution 直接决定 UI 会话、成本归因与失败定位是否可追踪。",
  },
  {
    slug: "crewai-flow-execution-context-observability",
    category: "engineering",
    question:
      "CrewAI 1.15.16 记录 execution context UUID、flow exception outcome、trace batch sharing、deployment origin 和 running release spans 时，为什么多 agent flow 的 observability 不能只保留一串普通日志？",
    relatedChapters: ["11", "12", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["CrewAI 1.15.16 release notes"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.16"],
    confidence: "high",
    rationale:
      "本题来自 CrewAI 1.15.16 release：flow 级上下文、失败类型、发布版本和部署来源都需要结构化进入 span，才能支持排障和回归。",
  },
  {
    slug: "langchain-provider-usage-metadata-contract",
    category: "engineering",
    question:
      "LangChain OpenRouter 0.2.8 保留 usage chunks 里的 cost metadata 和 response metadata 里的 provider，同时 OpenAI adapter 修 streamed encrypted reasoning 时，为什么 provider metadata 和 usage stream 要当成 agent 成本/trace 合同？",
    relatedChapters: ["12", "14", "15", "16", "19", "capstone"],
    sourceTitles: ["LangChain OpenRouter 0.2.8 release notes", "LangChain OpenAI 1.5.1 release notes"],
    sourceUrls: [
      "https://github.com/langchain-ai/langchain/releases/tag/langchain-openrouter%3D%3D0.2.8",
      "https://github.com/langchain-ai/langchain/releases/tag/langchain-openai%3D%3D1.5.1",
    ],
    confidence: "high",
    rationale:
      "本题来自 LangChain 2026-08-14 provider releases：usage/cost、provider attribution 和 streamed reasoning 都会影响多 provider agent 的计费、路由和回放。",
  },
  {
    slug: "codex-session-fork-export-cost-provider-hooks-governance",
    category: "engineering",
    question:
      "OpenAI Codex 0.148.0 同时加入 Markdown export、session fork/archive/restore、thread credit/cost visibility、Bedrock provider、async/MCP hooks 和 sandbox fail-closed 时，为什么 coding agent 的会话生命周期、成本和外部执行钩子要一起验收？",
    relatedChapters: ["11", "12", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["OpenAI Codex 0.148.0 release notes"],
    sourceUrls: ["https://github.com/openai/codex/releases/tag/rust-v0.148.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Codex 0.148.0 release：会话导出/分叉/归档恢复、成本可见性、供应商路由、hooks 与 sandbox fail-closed 共同改变 coding agent 控制面。",
  },
  {
    slug: "claude-code-prompt-cache-permission-ui-subagent-availability",
    category: "engineering",
    question:
      "Claude Code v2.1.235 同时修 prompt cache invalidation、Shift+Tab 误批准 session-wide edit permission、不可用 Agent tool 默认值和 notebook 审批内容缺失时，为什么 UX 回归也必须覆盖权限、缓存、子 agent 可用性和审批证据？",
    relatedChapters: ["11", "14", "16", "17", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.235 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.235"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.235 release：表面 UI 修复涉及 prompt cache、permission prompt、Agent tool availability 和 notebook approval evidence。",
  },
  {
    slug: "pydantic-ai-native-structured-output-capability-fallback",
    category: "engineering",
    question:
      "Pydantic AI v2.31.1 对 Bedrock 上 Claude Sonnet 5 / Fable 5 禁用 native structured output，又把 Gemini 不支持的 MINIMAL thinking 降到 LOW 时，为什么 provider capability matrix 和 fallback policy 要成为结构化输出回归的一部分？",
    relatedChapters: ["12", "13", "15", "16", "19"],
    sourceTitles: ["Pydantic AI v2.31.1 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.31.1"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.31.1 release：同一抽象接口在不同 provider/model 上的 schema 与 thinking 能力不同，fallback 不能靠隐式猜测。",
  },
  {
    slug: "google-adk-session-init-otel-ceiling-runtime-compatibility",
    category: "engineering",
    question:
      "Google ADK v2.7.1 恢复 OpenTelemetry 1.42.1 ceiling 并校验 session initialization events 时，为什么观测依赖版本和会话初始化事件属于 agent runtime 合同，而不是普通依赖小修？",
    relatedChapters: ["12", "14", "15", "16", "18", "19"],
    sourceTitles: ["Google ADK Python v2.7.1 release notes"],
    sourceUrls: ["https://github.com/google/adk-python/releases/tag/v2.7.1"],
    confidence: "high",
    rationale:
      "本题来自 Google ADK Python v2.7.1 release：OpenTelemetry 兼容性和 session 初始化事件会影响 trace/export、恢复和事件流回放。",
  },
  {
    slug: "google-adk-live-session-resumption-background-tool-cancel",
    category: "engineering",
    question:
      "Google ADK v1.39.0 让 live session 使用 session_resumption.handle、支持 audio_stream_end，并在 live agent run 结束时停止后台 tool tasks，为什么实时 agent 要同时验证恢复句柄、流终止事件和后台任务取消？",
    relatedChapters: ["07", "14", "15", "16", "18", "19"],
    sourceTitles: ["Google ADK Python v1.39.0 release notes"],
    sourceUrls: ["https://github.com/google/adk-python/releases/tag/v1.39.0"],
    confidence: "high",
    rationale:
      "本题来自 Google ADK Python v1.39.0 release：live/realtime agent 的恢复、音频流终止和后台工具任务取消共同决定会话是否可控。",
  },
  {
    slug: "openai-agents-python-output-guardrail-runstate",
    category: "engineering",
    question:
      "OpenAI Agents Python v0.22.0 会脱敏被 output guardrail 拒绝的终端工具输出、对 failed/incomplete Responses 抛错，并隔离独立 RunState checkpoint 的 usage accounting，为什么这些都属于 agent runtime hardening？",
    relatedChapters: ["12", "13", "15", "16", "17", "19", "capstone"],
    sourceTitles: ["OpenAI Agents Python v0.22.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-python/releases/tag/v0.22.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents Python v0.22.0 release：replay state、终态错误、provider 配置和 usage accounting 都被收紧为可验证合同。",
  },
  {
    slug: "openai-agents-js-output-guardrail-replay-fail-closed",
    category: "engineering",
    question:
      "OpenAI Agents JS v0.17.0 对 ambiguous serialized approval checkpoint 选择 fail closed，并把被 guardrail 拒绝的工具输出从 SDK-owned replay surface 中替换掉，这说明暂停恢复和 replay 安全要验证哪些边界？",
    relatedChapters: ["12", "13", "15", "16", "17", "19", "capstone"],
    sourceTitles: ["OpenAI Agents JS v0.17.0 release notes"],
    sourceUrls: ["https://github.com/openai/openai-agents-js/releases/tag/v0.17.0"],
    confidence: "high",
    rationale:
      "本题来自 OpenAI Agents JS v0.17.0 release：工具输出归属、guardrail 元数据、外部副作用与应用自有副本不能混为一谈。",
  },
  {
    slug: "mastra-durable-agents-api-sandbox-checkpoints",
    category: "engineering",
    question:
      "Mastra core 1.60.0 把 Agents API durable execution、Cloudflare Sandbox provider、MCP stateless 2026-07-28 和 sandbox checkpoints 放在同一轮发布里，为什么这会改变 agent 部署与恢复合同？",
    relatedChapters: ["07", "11", "12", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["Mastra core 1.60.0 release notes"],
    sourceUrls: ["https://github.com/mastra-ai/mastra/releases/tag/%40mastra/core%401.60.0"],
    confidence: "high",
    rationale:
      "本题来自 Mastra 1.60.0 release：持久执行、远程 workspace、MCP 协议版本和 checkpoint 能力共同决定任务是否可恢复、可迁移、可观测。",
  },
  {
    slug: "claude-code-gateway-prompt-cache-output-style",
    category: "engineering",
    question:
      "Claude Code v2.1.237 修复 LLM gateway/custom base URL 下的 prompt caching，又新增 Concise output style，为什么 provider gateway、缓存命中和输出风格要一起纳入 coding agent 回归？",
    relatedChapters: ["03", "14", "16", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.237 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.237"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.237 release：gateway/custom base URL 会影响 prompt cache，输出风格会影响最终交付合同与用户可读性。",
  },
  {
    slug: "crewai-conversational-flows-tool-error-ssrf",
    category: "engineering",
    question:
      "CrewAI 1.15.17 同时推进 declarative conversational flows，并修 MCP server_name、failed attempt scope cleanup、tool error attribution 和 redirect-hop SSRF 检查，为什么多 agent flow 的声明式入口和安全清理要一起验收？",
    relatedChapters: ["05", "11", "12", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["CrewAI 1.15.17 release notes"],
    sourceUrls: ["https://github.com/crewAIInc/crewAI/releases/tag/1.15.17"],
    confidence: "high",
    rationale:
      "本题来自 CrewAI 1.15.17 release：flow 声明、MCP 标识、失败清理、工具错误和 SSRF 防线都属于执行控制面。",
  },
  {
    slug: "pydantic-ai-agent-run-sync-thinking-signature",
    category: "engineering",
    question:
      "Pydantic AI v2.32.1 拒绝在 agent run 的同步回调中调用 Agent.run_sync()，并避免向 Anthropic 发送空 signature 的 thinking blocks，这对 agent 框架的同步/异步边界和 reasoning block 序列化有什么启发？",
    relatedChapters: ["10", "12", "13", "14", "15", "19"],
    sourceTitles: ["Pydantic AI v2.32.1 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.32.1"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.32.1 release：re-entrancy guard、thinking block 签名和 FunctionModel 替身都会影响可恢复执行与测试。",
  },
  {
    slug: "ai-sdk-workflow-retry-ui-parts",
    category: "engineering",
    question:
      "Vercel AI SDK Workflow 2.0.0 升级到 Workflow 5 并在 WorkflowAgent model-call step 重试时清理 partial UI message parts，为什么 workflow runtime 版本和前端消息投影要绑定回归？",
    relatedChapters: ["12", "14", "15", "16", "18", "19", "capstone"],
    sourceTitles: ["Vercel AI SDK Workflow 2.0.0 release notes"],
    sourceUrls: ["https://github.com/vercel/ai/releases/tag/%40ai-sdk%2Fworkflow%402.0.0"],
    confidence: "high",
    rationale:
      "本题来自 Vercel AI SDK Workflow 2.0.0 release：运行时 major upgrade 与 retry UI 清理共同决定用户看到的状态是否和真实重试一致。",
  },
  {
    slug: "fraudbench-policy-grounded-banking-agents",
    category: "engineering",
    question:
      "FraudBench 为什么把银行 agent 放到共享账户状态、内部政策语料和自适应欺诈对话里评测？相比单轮 policy QA，它多测出了哪些授权、工具开放和历史依赖风险？",
    relatedChapters: ["05", "09", "15", "17", "18", "19", "capstone"],
    sourceTitles: ["FraudBench: Stress-Testing Policy-Grounded Banking Agents Against Adaptive Fraud"],
    sourceUrls: ["https://arxiv.org/abs/2608.18136"],
    confidence: "medium",
    rationale:
      "本题来自 FraudBench 预印本：高权限业务 agent 的安全要看历史依赖、禁止动作、干预点、工具授权和政策检索。",
  },
  {
    slug: "multi-agent-concurrency-control-shared-state",
    category: "engineering",
    question:
      "为什么多 agent 系统的 stale reads、lost updates 和 inconsistent outcomes 不能只归因于 prompt 沟通不好，而要当成 shared-state concurrency control 问题处理？",
    relatedChapters: ["07", "11", "12", "15", "16", "19", "capstone"],
    sourceTitles: ["Position: Multi-Agent Systems Should Prioritize Concurrency Control"],
    sourceUrls: ["https://arxiv.org/abs/2608.18092"],
    confidence: "medium",
    rationale:
      "本题来自 2026 MAS concurrency position paper：共享资源访问、隔离保证和冲突检测应成为多 agent runtime 的一等设计目标。",
  },
  {
    slug: "behavioral-agent-tests-process-observation",
    category: "engineering",
    question:
      "为什么 agentic system 的评测不能只看最终任务分数，而要观察、扰动并解释 action sequence？behavioral tests 能补上传统 benchmark 的哪些盲区？",
    relatedChapters: ["10", "11", "15", "16", "19", "capstone"],
    sourceTitles: ["Position: Behavioral Systems Require Behavioral Tests"],
    sourceUrls: ["https://arxiv.org/abs/2608.18081"],
    confidence: "medium",
    rationale:
      "本题来自 ICML 2026 position paper：agent 会与动态环境互动并随时间适应，评测应覆盖行为过程、决策策略和多 agent emergent dynamics。",
  },
  {
    slug: "codex-agents-dashboard-queue-permission-recovery",
    category: "engineering",
    question:
      "Codex 0.149.0 增加 agents dashboard、queue 和 doctor，同时修复 fork/resume 后 permission profile 恢复，这说明 coding agent 的任务调度和权限恢复为什么要一起验收？",
    relatedChapters: ["11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["OpenAI Codex 0.149.0 release notes"],
    sourceUrls: ["https://github.com/openai/codex/releases/tag/rust-v0.149.0"],
    confidence: "high",
    rationale:
      "本题来自 Codex 0.149.0：同一 release 覆盖 task dashboard、queue、doctor、permission profile restore、sub-agent approvals 和 WebRTC reconnect，适合追问 coding agent 控制面验收。",
  },
  {
    slug: "claude-code-plugin-headers-runner-lifecycle-memory",
    category: "engineering",
    question:
      "Claude Code v2.1.238 的 plugin headersHelper、自托管 runner 延迟关闭、proxy authorization refresh 和 subagent tool result 释放为什么属于同一条生产治理链？",
    relatedChapters: ["11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["Claude Code v2.1.238 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.238"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.238：插件安装认证、自托管 runner 生命周期、代理认证、长会话内存释放和 MCP/permission prompt 修复一起暴露生产 coding agent 的权限与运行边界。",
  },
  {
    slug: "workflowagent-resume-ui-chunk-indexes",
    category: "engineering",
    question:
      "Vercel AI SDK WorkflowAgent 恢复 transformed streams 时为什么要用 UI message chunk indexes？如果只恢复 server state，会漏掉哪些前端投影和回放错误？",
    relatedChapters: ["12", "14", "15", "16", "18", "19"],
    sourceTitles: ["Vercel AI SDK Workflow 2.0.1 release notes"],
    sourceUrls: ["https://github.com/vercel/ai/releases/tag/%40ai-sdk/workflow%402.0.1"],
    confidence: "high",
    rationale:
      "本题来自 AI SDK Workflow 2.0.1：resume transformed WorkflowAgent streams using UI message chunk indexes，适合追问 stream resume、UI projection 和回放一致性。",
  },
  {
    slug: "agentcore-dogwood-policy-natural-language-governance",
    category: "engineering",
    question:
      "AgentCore 用自然语言 author Dogwood policies 时，为什么不能把生成 policy 当成普通提示词输出？time-based constraints、版本、测试和拒绝路径要怎样治理？",
    relatedChapters: ["05", "15", "17", "18", "19"],
    sourceTitles: ["Authoring Dogwood policies from natural language in Amazon Bedrock AgentCore"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/authoring-dogwood-policies-from-natural-language-in-amazon-bedrock-agentcore/",
    ],
    confidence: "high",
    rationale:
      "本题来自 AWS AgentCore Policy 博文：自然语言生成可执行 policy 会影响真实 agent action authorization，适合考权限策略、测试和 fail-closed。",
  },
  {
    slug: "enterprise-agentic-ai-vendor-lockin-abstraction",
    category: "engineering",
    question:
      "企业规模化 agentic AI 时，为什么避免 vendor lock-in 不是口号，而要落实到模型、工具协议、数据平面、观测和部署抽象？",
    relatedChapters: ["11", "12", "16", "18", "19"],
    sourceTitles: ["Scaling agentic AI: Enterprise patterns without vendor lock-in"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/scaling-agentic-ai-enterprise-patterns-without-vendor-lock-in/",
    ],
    confidence: "high",
    rationale:
      "本题来自 AWS 企业 agentic AI pattern 博文：规模化多 agent 需要跨模型、工具、runtime 和部署环境的可替换性，适合追问架构抽象边界。",
  },
  {
    slug: "agentic-cloud-migration-multi-agent-workflow",
    category: "engineering",
    question:
      "云迁移场景为什么适合拆成 discovery、infrastructure assessment、migration planning 等专门 agent？这种 multi-agent workflow 的验收边界在哪里？",
    relatedChapters: ["11", "12", "15", "16", "18", "19"],
    sourceTitles: ["Scaling cloud migrations with agentic AI on Amazon Bedrock AgentCore"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/scaling-cloud-migrations-with-agentic-ai-on-amazon-bedrock-agentcore/",
    ],
    confidence: "high",
    rationale:
      "本题来自 AWS Professional Services 的 AgentCore 迁移实践：把迁移流程拆成专门 agent，适合考任务分解、审计记录和人工验收。",
  },
  {
    slug: "vector-search-where-data-lives-agentic-rag",
    category: "engineering",
    question:
      "Agentic RAG 为什么不一定要先迁到独立向量数据库？把 vector search 放在 Aurora、DynamoDB、OpenSearch、S3 等数据所在地时，要怎样权衡权限、延迟、召回和运维？",
    relatedChapters: ["08", "09", "15", "18", "19", "rag-hybrid", "rag-prod"],
    sourceTitles: ["AWS vector solutions: Build agentic AI where your data lives"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/aws-vector-solutions-build-agentic-ai-where-your-data-lives/",
    ],
    confidence: "high",
    rationale:
      "本题来自 AWS vector solutions 博文：强调在已有数据库和存储中构建 agentic AI 数据层，适合考生产 RAG 架构选型。",
  },
  {
    slug: "adversarial-review-structured-disagreement-code-agent",
    category: "engineering",
    question:
      "Adversarial Review 为什么说多 agent code review 的关键不是 agent 数量，而是 structured disagreement？false-consensus failure mode 要怎样被发现和压住？",
    relatedChapters: ["11", "15", "16", "19"],
    sourceTitles: ["Adversarial Review: Structured Disagreement for Grounded Agentic Code Review"],
    sourceUrls: ["https://arxiv.org/abs/2608.18167"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.18167：三 agent 的 reviewer/critic 协议优于更大 baseline，并显式讨论 false consensus，适合考多 agent 评审可靠性。",
  },
  {
    slug: "looped-language-models-compositional-tool-calling",
    category: "engineering",
    question:
      "Looped language models 为什么可能提升 compositional tool calling？recurrent depth、adaptive inference 和外部 orchestrator 的边界应该怎样理解？",
    relatedChapters: ["05", "10", "12", "15", "19"],
    sourceTitles: ["Looped Language Models Improve Compositional Tool Calling"],
    sourceUrls: ["https://arxiv.org/abs/2608.18171"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.18171：在 API-Bank、BFCL、NESTful 中比较 looped/non-looped 模型，适合追问模型内循环和工具编排的边界。",
  },
  {
    slug: "componentbench-computer-use-agent-observation-action-space",
    category: "engineering",
    question:
      "ComponentBench 为什么要在 UI component 层诊断 computer-use agent？observation/action space 改变同一模型成功率时，说明了什么评测陷阱？",
    relatedChapters: ["14", "15", "17", "19"],
    sourceTitles: ["ComponentBench: Diagnosing Component-Level Failures in Computer-Use Agents"],
    sourceUrls: ["https://arxiv.org/abs/2608.18307"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.18307：97 类组件、2910 个任务和人类轨迹基线显示 observation/action space 会显著改变结果，适合考 browser/computer-use agent eval。",
  },
  {
    slug: "slack-code-agent-team-channel-audit",
    category: "engineering",
    question:
      "Slack Code 为什么把 coding agent 任务放到团队 channel，而不是继续放在个人 IDE/CLI 标签页？这种 code channel 要验收哪些协作、审批和审计能力？",
    relatedChapters: ["11", "14", "16", "17", "18", "19"],
    sourceTitles: ["Slack Code: Where Your Team and Agents Build Together"],
    sourceUrls: ["https://slack.com/blog/news/slack-code-channels-for-agents"],
    confidence: "high",
    rationale:
      "本题来自 Slack Code 官方发布：code channel 承载 agent plan、diff、preview、反馈、审批和归档记录，适合追问团队级 coding agent 控制面。",
  },
  {
    slug: "ai-native-sdlc-artifact-chain",
    category: "engineering",
    question:
      "AI-Native SDLC 为什么要求 intent、spec、plan、diff、review findings 和 incident record 形成 artifact chain？这和单纯让 agent 多写代码有什么区别？",
    relatedChapters: ["12", "15", "16", "17", "18", "19"],
    sourceTitles: ["The AI-Native SDLC playbook"],
    sourceUrls: ["https://claude.com/blog/the-ai-native-sdlc-playbook"],
    confidence: "high",
    rationale:
      "本题来自 Anthropic AI-Native SDLC playbook：agentic coding 的瓶颈转向计划、评审、部署、维护和可审计交付物。",
  },
  {
    slug: "claude-code-cloud-session-mcp-otel-cost-governance",
    category: "engineering",
    question:
      "Claude Code v2.1.239 同时修复 cloud session 恢复、MCP reconnect、OTel trace fragmentation、proxy/SSO 和成本估算，这说明生产 coding agent 的验收要覆盖哪些非模型能力？",
    relatedChapters: ["11", "12", "14", "16", "17", "18", "19"],
    sourceTitles: ["Claude Code v2.1.239 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.239"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code 2026-08-21 release：云会话、MCP、OTel、代理认证、插件同步和成本估算一起构成 coding agent 的生产运行合同。",
  },
  {
    slug: "kiro-continuous-prompt-eval-live-signals",
    category: "engineering",
    question:
      "Kiro 的 continuous prompt evaluation 为什么要结合 LLM judge、真实会话 live signal、cohort A/B 和模型升级复验？只跑离线 benchmark 会漏掉什么？",
    relatedChapters: ["03", "15", "16", "17", "19"],
    sourceTitles: [
      "Continuous Prompt Evaluation: How We Use LLM Judges and Live Signals to Improve Kiro Agent Quality",
    ],
    sourceUrls: ["https://kiro.dev/blog/continuous-prompt-evaluation/"],
    confidence: "high",
    rationale:
      "本题来自 Kiro 官方 prompt 评估实践：15 类行为问题、Diagnose/Design/Test/Evaluate 流程和 cohort 结果适合考 prompt release gate。",
  },
  {
    slug: "kiro-incident-triage-readonly-tools-knowledge-flywheel",
    category: "engineering",
    question:
      "生产 incident triage agent 为什么应先从 read-heavy、证据链接、只读权限和人工 gate 做起？Kiro 的 skill/correction/archive flywheel 解决了什么长期问题？",
    relatedChapters: ["06", "11", "15", "16", "17", "18", "19"],
    sourceTitles: ["How We Learned to Trust an AI Agent to Triage Production Incidents"],
    sourceUrls: ["https://kiro.dev/blog/trust-agent-triage/"],
    confidence: "high",
    rationale:
      "本题来自 Kiro incident triage 实践：96.9% tool calls 为读操作，写操作走 gate，事故知识沉淀为 corrections、archives 和 skills。",
  },
  {
    slug: "nvidia-avo-harness-vs-model-benchmark",
    category: "engineering",
    question:
      "NVIDIA AVO 在 ARC-AGI-3 和 GPU kernel optimization 中强调 persistent memory、tools、feedback 和 recovery，这为什么说明 agent benchmark 不能把模型分数和 harness 分数混在一起？",
    relatedChapters: ["10", "11", "12", "15", "16", "19"],
    sourceTitles: ["NVIDIA AVO Reaches 100% on ARC-AGI-3"],
    sourceUrls: [
      "https://developer.nvidia.com/blog/nvidia-avo-reaches-100-on-arc-agi-3-demonstrating-a-frontier-level-general-purpose-architecture-for-long-horizon-autonomous-agents/",
    ],
    confidence: "high",
    rationale:
      "本题来自 NVIDIA AVO：长周期 agent 成绩来自模型、persistent memory、supervision、tooling、feedback 和 recovery 的系统组合。",
  },
  {
    slug: "agent-stack-security-authoritative-policy-runtime",
    category: "engineering",
    question:
      "为什么 prompt、model safeguard 和 harness logic 不能当作生产 agent 的硬安全边界？authoritative policy、secure runtime、JIT access 和不可变审计各自兜什么风险？",
    relatedChapters: ["05", "11", "16", "17", "18", "19"],
    sourceTitles: ["Where Security Fits in an AI Agent Stack"],
    sourceUrls: ["https://developer.nvidia.com/blog/where-security-fits-in-an-ai-agent-stack/"],
    confidence: "high",
    rationale:
      "本题来自 NVIDIA agent security stack：行为控制和基础设施控制要分层，真正影响外部系统的权限应由 runtime/infrastructure authoritative policy 决定。",
  },
  {
    slug: "skillevaluator-skill-lift-static-dynamic-eval",
    category: "engineering",
    question:
      "NVIDIA SkillEvaluator 为什么要先做 schema/secret/prompt-injection/license 静态扫描，再做 distinctiveness 和 live Skill Lift A/B？仅看 README 或人工体验会漏掉什么？",
    relatedChapters: ["12", "15", "16", "17", "19"],
    sourceTitles: ["Evaluating AI Agent Skill Performance with NVIDIA SkillEvaluator"],
    sourceUrls: [
      "https://developer.nvidia.com/blog/evaluating-ai-agent-skill-performance-with-nvidia-skillevaluator/",
    ],
    confidence: "high",
    rationale:
      "本题来自 NVIDIA SkillEvaluator：开源技能评测层把发布前安全扫描、重复度检测和 Codex/Claude Code live A/B 组合成技能质量门。",
  },
  {
    slug: "reconstruction-blind-bibliography-research-agent-eval",
    category: "engineering",
    question:
      "Reconstruction 为什么要用 temporal cutoff、匿名 reference ID 和冻结 bibliography 来评测研究 agent？reference-only multi-agent peer review 的提升说明了什么，仍然没解决什么？",
    relatedChapters: ["10", "11", "15", "19", "capstone"],
    sourceTitles: [
      "Reconstruction: A Blind Benchmark for Recovering Research Ideas from Pre-Publication Bibliographies",
    ],
    sourceUrls: ["https://arxiv.org/abs/2608.16645"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.16645：研究 idea-recovery eval 需要隔离 prompt-time leakage，多 agent peer-review 能提升但仍远低于真实恢复要求。",
  },
  {
    slug: "skilleffect-checked-lowering-agent-tool-runtime",
    category: "engineering",
    question:
      "SkillEffect 的 checked lowering 为什么适合追问 agent tool runtime？模型生成的工具程序看起来语义正确时，为什么还要用 relation plugin、bounded IR、capacity leasing 和 postcondition？",
    relatedChapters: ["05", "06", "15", "16", "17", "19"],
    sourceTitles: ["SkillEffect: Checked Lowering for Memory-Bounded Agent Tools"],
    sourceUrls: ["https://arxiv.org/abs/2608.17007"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.17007：降低自然语言/程序义务到真实工具执行时，需要独立 checker 和资源边界防止越界程序被执行。",
  },
  {
    slug: "freetoken-edge-native-agentic-state-reuse",
    category: "engineering",
    question:
      "FreeToken 为什么把本地 MoE serving 的关键问题从显存扩展到带宽、自适应 offload、runtime memory management 和 agentic state reuse？对边缘 agent 部署有什么启发？",
    relatedChapters: ["12", "16", "18", "19"],
    sourceTitles: ["FreeToken: Efficient Edge-Native MoE Serving with Bandwidth-Adaptive Execution"],
    sourceUrls: ["https://arxiv.org/abs/2608.16157"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.16157：真实 coding/tool-using agents 的本地推理要同时处理模型 state、执行带宽、offload 和 agentic state reuse。",
  },
  {
    slug: "claude-code-usage-modelpicker-prompt-cache-cost-governance",
    category: "engineering",
    question:
      "Claude Code v2.1.243 把 Loops usage、modelPicker、prompt cache TTL、组织 modelPricing 和 managed auth 标记放到产品里，这说明 coding agent 的成本与模型治理要验收哪些边界？",
    relatedChapters: ["11", "12", "14", "16", "17", "19", "capstone"],
    sourceTitles: ["Claude Code v2.1.243 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.243"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code v2.1.243 release：成本、模型选择、缓存、组织认证和 subagent 运行信息都进入 coding agent 控制面。",
  },
  {
    slug: "codex-alpha-release-asset-provenance-smoke-gate",
    category: "engineering",
    question:
      "OpenAI Codex 进入高频 alpha release 时，为什么不能只按版本号自动升级？release tag、资产来源、本地 smoke、权限恢复和会话回归分别要兜什么风险？",
    relatedChapters: ["12", "15", "16", "17", "18", "19", "capstone"],
    sourceTitles: ["OpenAI Codex 0.150.0-alpha.8 release notes"],
    sourceUrls: ["https://github.com/openai/codex/releases/tag/rust-v0.150.0-alpha.8"],
    confidence: "medium",
    rationale:
      "本题来自 Codex 0.150.0-alpha.8 pre-release：公开 release 只给版本与资产信息，生产采用前必须补资产 provenance 和行为回归。",
  },
  {
    slug: "gemini-cli-preview-retry-eval-subagent-regression",
    category: "engineering",
    question:
      "Gemini CLI preview 引入 TUI timeout、eval failure summaries、silent retries、取消回滚和 subagent handoff 修复时，为什么预览版 agent CLI 要按交互、重试、评测和委托一起回归？",
    relatedChapters: ["11", "12", "14", "15", "16", "19", "capstone"],
    sourceTitles: ["Gemini CLI v0.57.0-preview.1 release notes"],
    sourceUrls: ["https://github.com/google-gemini/gemini-cli/releases/tag/v0.57.0-preview.1"],
    confidence: "high",
    rationale:
      "本题来自 Gemini CLI 0.57 preview 线：交互挂死、重试语义、取消回滚、eval 可见性和 subagent handoff 共同决定 CLI agent 可用性。",
  },
  {
    slug: "ard-agent-resource-discovery-federation-governance",
    category: "engineering",
    question:
      "Agentic Resource Discovery (ARD) 为什么不是另一个工具调用协议？当 agent、MCP server、skill 和 API 分布在多云/SaaS/企业内网时，catalog、approval、identity 和 revocation 要怎样治理？",
    relatedChapters: ["05", "11", "12", "17", "18", "19", "capstone"],
    sourceTitles: ["Agentic Resource Discovery (ARD): An open specification for agent discovery"],
    sourceUrls: [
      "https://aws.amazon.com/blogs/machine-learning/agentic-resource-discovery-ard-an-open-specification-for-agent-discovery/",
    ],
    confidence: "high",
    rationale:
      "本题来自 AWS ARD 官方博文：agent 资源发现需要联邦 catalog、审批、授权、跨环境 discovery 和本地控制，而不只是 invocation runtime。",
  },
  {
    slug: "agent-lightning-skill-optimizes-agent-vs-prompt-tuning",
    category: "engineering",
    question:
      "Agent Lightning Skill 为什么不是普通 prompt tuning？给定一个可编辑 agent 和 benchmark 后，prompts、tools、workflows、models、reasoning settings 应怎样被 measured iteration 优化？",
    relatedChapters: ["10", "11", "15", "16", "19", "capstone"],
    sourceTitles: ["Agent Lightning v1.0.1 release notes"],
    sourceUrls: ["https://github.com/microsoft/agent-lightning/releases/tag/v1.0.1"],
    confidence: "high",
    rationale:
      "本题来自 Microsoft Agent Lightning v1.0.1：skill 让 coding agents 在 benchmark 约束下系统改 agent，本质是可执行优化流程而非一次性 prompt 改写。",
  },
  {
    slug: "mem0-strands-memorymanager-automatic-recall-scoping",
    category: "engineering",
    question:
      "Mem0 Strands Integration 把记忆接进 Strands `MemoryManager` 后，为什么 automatic recall、server-side extraction、verbatim writes 和 user/agent/run/app scoping 必须一起验收？",
    relatedChapters: ["07", "08", "09", "11", "15", "19", "capstone"],
    sourceTitles: ["Mem0 Strands Integration v0.1.0 release notes"],
    sourceUrls: ["https://github.com/mem0ai/mem0/releases/tag/mem0-strands-v0.1.0"],
    confidence: "medium",
    rationale:
      "本题来自 Mem0 Strands v0.1.0：记忆从显式工具下沉到 runtime memory manager 后，自动注入、抽取、命名空间和 hosted/self-hosted 配置都影响可靠性。",
  },
  {
    slug: "terminal-agent-process-evidence-vs-final-outcome",
    category: "engineering",
    question:
      "Terminal Agents survey 为什么强调 terminal-mediated execution、七维 terminal competence profile 和 replayable traces？只看最终任务 outcome 会漏掉哪些 CLI agent 过程风险？",
    relatedChapters: ["04", "05", "10", "12", "15", "16", "19", "capstone"],
    sourceTitles: ["Terminal Agents: A Survey of AI Agents in Command-Line Environments"],
    sourceUrls: ["https://arxiv.org/abs/2608.20485"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.20485：终端 agent 能力由模型、接口、harness、runtime 和环境共同塑造，评测要保留命令轨迹与恢复证据。",
  },
  {
    slug: "weighted-memory-tree-active-retention-vs-store-more",
    category: "engineering",
    question:
      "Weighted Memory Tree 为什么说 long-horizon agent memory 的关键不是存得更多，而是决定哪些记忆保持 active？retention score、folding、selection decay 和 poisoning 实验分别在验证什么？",
    relatedChapters: ["07", "08", "09", "10", "15", "16", "19", "capstone"],
    sourceTitles: ["Weighted Memory Tree: Remembering What Matters for Long-Horizon LLM Agents"],
    sourceUrls: ["https://arxiv.org/abs/2608.20631"],
    confidence: "medium",
    rationale:
      "本题来自 arXiv 2608.20631：WMT 通过层级记忆和动态 retention score 同时提升准确率、降低 token，并用 poisoning 实验检查记忆污染传播。",
  },
  // C. 项目深挖类
  {
    slug: "project-why-multi-agent",
    category: "project",
    question:
      "你这个 Deep Research Agent，为什么用多智能体而不是单 agent？不用会怎样？多智能体的代价你怎么权衡的？",
    relatedChapters: ["11", "capstone"],
  },
  {
    slug: "project-rag-chunk-overlap-topk",
    category: "project",
    question:
      "你的 RAG 分块大小和 overlap 是多少、怎么定的？改大改小分别会怎样？top-k 取几、为什么？",
    relatedChapters: ["08", "09"],
  },
  {
    slug: "project-eval-set-and-judge",
    category: "project",
    question:
      "你说准确率 90%，这个 eval 集怎么搭的、多少条、用什么判分？LLM-as-judge 的判分你信吗？",
    relatedChapters: ["15"],
  },
  {
    slug: "project-perf-cost-bottleneck",
    category: "project",
    question: "这个项目最大的性能/成本瓶颈在哪？你做了哪些优化、效果如何？",
    relatedChapters: ["16"],
  },
  {
    slug: "project-handwrite-vs-langgraph",
    category: "project",
    question: "你为什么自己手写 agent loop 而不直接用 LangGraph？什么时候你会选择上框架？",
    relatedChapters: ["12"],
  },
  {
    slug: "project-scale-100-users",
    category: "project",
    question: "如果让它支持并发处理 100 个用户，你的设计哪里会先扛不住？怎么改？",
    relatedChapters: ["18"],
  },
  {
    slug: "project-runaway-tools-observability",
    category: "project",
    question:
      "线上如果模型开始胡乱调工具 / 陷入死循环，你怎么发现、怎么兜底？（考可观测 + 停止条件）",
    relatedChapters: ["16", "04"],
  },
  {
    slug: "project-biggest-pitfall",
    category: "project",
    question: "这个项目你踩过最大的坑是什么？怎么定位、怎么解决的？",
    relatedChapters: ["capstone"],
  },
];

// 稳定的一手来源目录：新增题只引用规范、官方文档或原始论文，避免把短命 release note 当知识主干。
const OFFICIAL_SOURCE_CATALOG = {
  openaiGuide: {
    title: "OpenAI · A practical guide to building agents",
    url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf",
  },
  openaiAgents: {
    title: "OpenAI Agents SDK · Agents",
    url: "https://openai.github.io/openai-agents-python/agents/",
  },
  openaiTools: {
    title: "OpenAI Agents SDK · Tools",
    url: "https://openai.github.io/openai-agents-python/tools/",
  },
  openaiMultiAgent: {
    title: "OpenAI Agents SDK · Multi-agent orchestration",
    url: "https://openai.github.io/openai-agents-python/multi_agent/",
  },
  openaiGuardrails: {
    title: "OpenAI Agents SDK · Guardrails",
    url: "https://openai.github.io/openai-agents-python/guardrails/",
  },
  openaiTracing: {
    title: "OpenAI Agents SDK · Tracing",
    url: "https://openai.github.io/openai-agents-python/tracing/",
  },
  openaiTraceGrading: {
    title: "OpenAI Platform · Trace grading",
    url: "https://platform.openai.com/docs/guides/trace-grading",
  },
  openaiFunctionCalling: {
    title: "OpenAI Platform · Function calling",
    url: "https://platform.openai.com/docs/guides/function-calling",
  },
  anthropicAgents: {
    title: "Anthropic · Building effective agents",
    url: "https://www.anthropic.com/research/building-effective-agents",
  },
  anthropicContext: {
    title: "Anthropic · Effective context engineering for AI agents",
    url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
  },
  anthropicEvals: {
    title: "Anthropic · Demystifying evals for AI agents",
    url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
  },
  anthropicTools: {
    title: "Anthropic · Writing tools for agents",
    url: "https://www.anthropic.com/engineering/writing-tools-for-agents",
  },
  claudeCode246: {
    title: "Claude Code v2.1.246 release notes",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.246",
  },
  codexAlpha011: {
    title: "OpenAI Codex 0.150.0-alpha.11 release notes",
    url: "https://github.com/openai/codex/releases/tag/rust-v0.150.0-alpha.11",
  },
  geminiCli058: {
    title: "Gemini CLI v0.58.0-preview.0 release notes",
    url: "https://github.com/google-gemini/gemini-cli/releases/tag/v0.58.0-preview.0",
  },
  pydanticAi234: {
    title: "Pydantic AI v2.34.0 release notes",
    url: "https://github.com/pydantic/pydantic-ai/releases/tag/v2.34.0",
  },
  vercelAi7079: {
    title: "Vercel AI SDK ai@7.0.79 release notes",
    url: "https://github.com/vercel/ai/releases/tag/ai%407.0.79",
  },
  cloudflareMcpPortal20260728: {
    title: "Cloudflare · MCP server portals support MCP 2026-07-28 specification",
    url: "https://developers.cloudflare.com/changelog/post/2026-08-25-mcp-portals-mcp-2026-07-28/",
  },
  langgraphGraph: {
    title: "LangGraph documentation · Graph API",
    url: "https://docs.langchain.com/oss/python/langgraph/graph-api",
  },
  langgraphPersistence: {
    title: "LangGraph documentation · Persistence",
    url: "https://docs.langchain.com/oss/python/langgraph/persistence",
  },
  langgraphInterrupts: {
    title: "LangGraph documentation · Interrupts",
    url: "https://docs.langchain.com/oss/python/langgraph/interrupts",
  },
  googleAdk: {
    title: "Google Agent Development Kit",
    url: "https://github.com/google/adk-python",
  },
  googleAdkEval: {
    title: "Google ADK documentation · Evaluate agents",
    url: "https://google.github.io/adk-docs/evaluate/",
  },
  autogenAgentChat: {
    title: "Microsoft AutoGen · AgentChat",
    url: "https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/index.html",
  },
  autogenTermination: {
    title: "Microsoft AutoGen · Termination",
    url: "https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/tutorial/termination.html",
  },
  crewaiAgents: {
    title: "CrewAI documentation · Agents",
    url: "https://docs.crewai.com/en/concepts/agents",
  },
  crewaiFlows: {
    title: "CrewAI documentation · Flows",
    url: "https://docs.crewai.com/en/concepts/flows",
  },
  semanticKernelAgents: {
    title: "Microsoft Semantic Kernel · Agent architecture",
    url: "https://learn.microsoft.com/en-us/semantic-kernel/frameworks/agent/agent-architecture",
  },
  semanticKernelFilters: {
    title: "Microsoft Semantic Kernel · Filters",
    url: "https://learn.microsoft.com/en-us/semantic-kernel/concepts/enterprise-readiness/filters",
  },
  mcpArchitecture: {
    title: "Model Context Protocol · Architecture",
    url: "https://modelcontextprotocol.io/docs/learn/architecture",
  },
  mcpTools: {
    title: "Model Context Protocol specification · Tools",
    url: "https://modelcontextprotocol.io/specification/2025-06-18/server/tools",
  },
  mcpAuthorization: {
    title: "Model Context Protocol specification · Authorization",
    url: "https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization",
  },
  a2aSpec: {
    title: "Agent2Agent Protocol specification",
    url: "https://a2a-protocol.org/latest/specification/",
  },
  owaspGenAi: {
    title: "OWASP GenAI Security Project · LLM Top 10",
    url: "https://genai.owasp.org/llm-top-10/",
  },
  nistGai: {
    title: "NIST AI 600-1 · Generative AI Profile",
    url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
  },
  otelAgentSpans: {
    title: "OpenTelemetry semantic conventions · GenAI agent spans",
    url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/gen-ai-agent-spans/",
  },
  reactPaper: {
    title: "ReAct: Synergizing Reasoning and Acting in Language Models",
    url: "https://arxiv.org/abs/2210.03629",
  },
  ragPaper: {
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
    url: "https://arxiv.org/abs/2005.11401",
  },
  treeOfThoughtsPaper: {
    title: "Tree of Thoughts: Deliberate Problem Solving with Large Language Models",
    url: "https://arxiv.org/abs/2305.10601",
  },
  reflexionPaper: {
    title: "Reflexion: Language Agents with Verbal Reinforcement Learning",
    url: "https://arxiv.org/abs/2303.11366",
  },
  lostMiddlePaper: {
    title: "Lost in the Middle: How Language Models Use Long Contexts",
    url: "https://arxiv.org/abs/2307.03172",
  },
} as const;

type OfficialSourceKey = keyof typeof OFFICIAL_SOURCE_CATALOG;

interface CuratedAgentQuestionInput {
  slug: string;
  category?: InterviewQuestionCategory;
  difficulty: InterviewQuestionDifficulty;
  question: string;
  relatedChapters: string[];
  summaryExcerpt: string;
  sourceKeys: OfficialSourceKey[];
}

const DIFFICULTY_CATEGORY: Record<
  InterviewQuestionDifficulty,
  InterviewQuestionCategory
> = {
  simple: "principle",
  medium: "engineering",
  complex: "project",
};

function curatedAgentQuestion(
  input: CuratedAgentQuestionInput,
): RawInterviewQuestion {
  const sources = input.sourceKeys.map((key) => OFFICIAL_SOURCE_CATALOG[key]);
  return {
    slug: input.slug,
    category: input.category ?? DIFFICULTY_CATEGORY[input.difficulty],
    difficulty: input.difficulty,
    question: input.question,
    relatedChapters: input.relatedChapters,
    summaryExcerpt: input.summaryExcerpt,
    sourceTitles: sources.map((source) => source.title),
    sourceUrls: sources.map((source) => source.url),
    confidence: "high",
  };
}

const SIMPLE_AGENT_QUESTIONS: RawInterviewQuestion[] = [
  curatedAgentQuestion({
    slug: "agent-decision-loop-responsibilities",
    difficulty: "simple",
    question: "一个 Agent 决策循环通常包含哪些职责，模型与宿主程序分别负责什么？",
    relatedChapters: ["01", "04"],
    summaryExcerpt: "模型负责根据当前上下文提出下一步，宿主程序负责保存状态、执行工具、回传观察并判断是否停止。把执行权留在宿主侧，才能校验参数、限制权限和控制循环。",
    sourceKeys: ["openaiGuide"],
  }),
  curatedAgentQuestion({
    slug: "workflow-vs-agent-decision-uncertainty",
    difficulty: "simple",
    question: "确定性 workflow 与 Agent 的核心区别是什么，什么时候应优先选 workflow？",
    relatedChapters: ["01", "04"],
    summaryExcerpt: "Workflow 按预先写好的路径运行，Agent 则由模型根据反馈动态决定步骤。流程稳定、规则完备且失败成本高时应优先使用 workflow。",
    sourceKeys: ["anthropicAgents"],
  }),
  curatedAgentQuestion({
    slug: "single-agent-first-principle",
    difficulty: "simple",
    question: "为什么设计 Agent 系统时通常应先从单 Agent 开始？",
    relatedChapters: ["01", "11"],
    summaryExcerpt: "单 Agent 的状态、提示、工具和失败轨迹更容易理解与评估。只有当工具过多或任务确实需要职责分离时，再引入多 Agent 才能证明额外复杂度有收益。",
    sourceKeys: ["openaiGuide", "anthropicAgents"],
  }),
  curatedAgentQuestion({
    slug: "manager-vs-handoff-pattern",
    difficulty: "simple",
    question: "多 Agent 中的 manager-as-tools 与 handoff 两种模式有什么基本差异？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "Manager 模式由一个中心 Agent 保持控制并把专家当工具调用；handoff 会把当前对话控制权转交给专家 Agent。前者便于统一答案，后者适合专家直接接管后续交互。",
    sourceKeys: ["openaiMultiAgent"],
  }),
  curatedAgentQuestion({
    slug: "tool-vs-knowledge-context",
    difficulty: "simple",
    question: "给 Agent 提供工具与把知识直接放进上下文，解决的问题有何不同？",
    relatedChapters: ["05", "07"],
    summaryExcerpt: "上下文给模型当前可读的信息，工具让宿主在运行时查询数据或产生动作。会变化、体量大或带副作用的能力更适合通过工具暴露。",
    sourceKeys: ["anthropicTools"],
  }),
  curatedAgentQuestion({
    slug: "tool-schema-as-contract",
    difficulty: "simple",
    question: "为什么工具的名称、描述与参数 schema 应被视为 Agent 的接口合同？",
    relatedChapters: ["05", "13"],
    summaryExcerpt: "模型依据这些字段决定何时调用以及如何构造参数，宿主则依据 schema 验证输入。描述含糊或 schema 过宽会直接增加误选工具和非法参数。",
    sourceKeys: ["openaiFunctionCalling", "anthropicTools"],
  }),
  curatedAgentQuestion({
    slug: "tool-description-selection-signal",
    difficulty: "simple",
    question: "工具描述为什么会影响 Agent 的工具选择准确率？",
    relatedChapters: ["03", "05"],
    summaryExcerpt: "工具描述是模型区分相似能力、理解适用条件与禁用条件的主要信号。应写清用途、输入语义和边界，而不是只给模糊动词。",
    sourceKeys: ["anthropicTools"],
  }),
  curatedAgentQuestion({
    slug: "structured-tool-argument-purpose",
    difficulty: "simple",
    question: "Function calling 为什么要让模型生成结构化参数，而不是拼接一段命令文本？",
    relatedChapters: ["05", "13"],
    summaryExcerpt: "结构化参数可以按 schema 校验、记录和授权，并把模型意图与真实执行分开。自由文本命令更难检查，也更容易把不可信内容带到执行器。",
    sourceKeys: ["openaiFunctionCalling"],
  }),
  curatedAgentQuestion({
    slug: "tool-result-reenters-context",
    difficulty: "simple",
    question: "工具执行结果为什么要作为新的消息重新进入 Agent 上下文？",
    relatedChapters: ["05", "06"],
    summaryExcerpt: "模型只有看到结构化的工具结果，才能基于真实观察继续推理或修正计划。结果应关联原调用，并控制长度与敏感信息。",
    sourceKeys: ["openaiTools"],
  }),
  curatedAgentQuestion({
    slug: "tool-timeout-basics",
    difficulty: "simple",
    question: "为什么每个外部工具调用都应有超时？",
    relatedChapters: ["06", "18"],
    summaryExcerpt: "没有超时的工具可能无限占用一次运行，使 Agent 无法停止、重试或释放资源。超时后应返回可分类错误，让策略决定重试、降级或终止。",
    sourceKeys: ["anthropicTools"],
  }),
  curatedAgentQuestion({
    slug: "context-engineering-definition",
    difficulty: "simple",
    question: "Agent 里的 context engineering 是什么，它与只优化 prompt 有何区别？",
    relatedChapters: ["03", "07"],
    summaryExcerpt: "Context engineering 管理模型每一步能看到的全部信息，包括指令、历史、工具结果、记忆和检索片段。Prompt 只是其中一部分，长期任务还要持续选择、压缩和更新上下文。",
    sourceKeys: ["anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "context-budget-components",
    difficulty: "simple",
    question: "一次 Agent 调用的上下文预算通常被哪些内容占用？",
    relatedChapters: ["07", "16"],
    summaryExcerpt: "系统指令、对话历史、工具定义与结果、检索片段以及模型输出都会占用窗口。预算管理要保留决策所需证据，同时压缩重复和低价值信息。",
    sourceKeys: ["anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "working-memory-vs-long-term-memory",
    difficulty: "simple",
    question: "Agent 的工作记忆与长期记忆有什么区别？",
    relatedChapters: ["07", "08"],
    summaryExcerpt: "工作记忆服务当前任务，通常直接位于会话状态或上下文中；长期记忆跨会话保存可复用事实与经验。长期记忆需要显式检索和写入策略，不能等同于完整聊天记录。",
    sourceKeys: ["anthropicContext", "langgraphPersistence"],
  }),
  curatedAgentQuestion({
    slug: "memory-read-write-separation",
    difficulty: "simple",
    question: "为什么 Agent 记忆应把读取与写入当成两个独立决策？",
    relatedChapters: ["07", "08"],
    summaryExcerpt: "读取决定当前任务需要哪些历史，写入决定哪些新信息值得长期保留。两者分开可以减少无关召回、重复内容和错误事实持续污染。",
    sourceKeys: ["anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "rag-retrieval-generation-roles",
    difficulty: "simple",
    question: "RAG 中 retriever 与 generator 分别承担什么职责？",
    relatedChapters: ["08", "09"],
    summaryExcerpt: "Retriever 从外部知识库选择与问题相关的证据，generator 在这些证据与指令约束下组织答案。两者分离后可以分别评估召回质量和生成忠实度。",
    sourceKeys: ["ragPaper"],
  }),
  curatedAgentQuestion({
    slug: "rag-chunk-metadata-purpose",
    difficulty: "simple",
    question: "RAG 文档块为什么除了正文还要保存来源、标题和位置等 metadata？",
    relatedChapters: ["08", "09"],
    summaryExcerpt: "Metadata 支持权限过滤、来源引用、去重和定位原文，也能让评估区分内容相关与来源错误。只保存正文会让答案难以溯源和治理。",
    sourceKeys: ["ragPaper"],
  }),
  curatedAgentQuestion({
    slug: "reranking-after-retrieval",
    difficulty: "simple",
    question: "为什么 RAG 常在初次召回后增加 reranking？",
    relatedChapters: ["08", "09"],
    summaryExcerpt: "初次召回追求较高覆盖率，往往混入语义相近但不真正回答问题的片段。Reranker 用更精细的相关性判断重新排序，减少进入模型的噪声。",
    sourceKeys: ["ragPaper"],
  }),
  curatedAgentQuestion({
    slug: "lost-middle-position-effect",
    difficulty: "simple",
    question: "“Lost in the Middle” 现象对长上下文 Agent 意味着什么？",
    relatedChapters: ["07", "15"],
    summaryExcerpt: "模型对长上下文中部信息的利用可能弱于开头和结尾，所以把材料全部塞入窗口并不等于都会被可靠使用。关键证据应通过检索、排序或摘要重新突出。",
    sourceKeys: ["lostMiddlePaper"],
  }),
  curatedAgentQuestion({
    slug: "react-action-observation-cycle",
    difficulty: "simple",
    question: "ReAct 中 action 与 observation 为什么要交替出现？",
    relatedChapters: ["04", "10"],
    summaryExcerpt: "Action 让 Agent 向环境获取新证据或产生改变，observation 把真实结果带回后续推理。交替循环能让计划随环境反馈更新，而不是一直基于猜测。",
    sourceKeys: ["reactPaper"],
  }),
  curatedAgentQuestion({
    slug: "tree-of-thought-branching",
    difficulty: "simple",
    question: "Tree of Thoughts 相比单一路径推理多了什么能力？",
    relatedChapters: ["10"],
    summaryExcerpt: "它允许生成、评估并搜索多个中间思路，而不是一次沿单一路径走到底。代价是调用和搜索成本更高，因此适合确实需要探索的难题。",
    sourceKeys: ["treeOfThoughtsPaper"],
  }),
  curatedAgentQuestion({
    slug: "reflexion-verbal-feedback-memory",
    difficulty: "simple",
    question: "Reflexion 如何利用语言反馈改善下一次尝试？",
    relatedChapters: ["07", "10"],
    summaryExcerpt: "Reflexion 把上一轮的结果和失败原因总结成可读反馈，再作为记忆进入后续尝试。它依赖反馈质量，错误反思也可能把下一轮带偏。",
    sourceKeys: ["reflexionPaper"],
  }),
  curatedAgentQuestion({
    slug: "planning-execution-separation",
    difficulty: "simple",
    question: "把规划与执行分开有什么基本好处？",
    relatedChapters: ["10"],
    summaryExcerpt: "分离后可以在执行副作用之前审查步骤、依赖和完成条件，也能在某一步失败时局部重规划。它会增加状态与协调开销，并非所有短任务都需要。",
    sourceKeys: ["anthropicAgents"],
  }),
  curatedAgentQuestion({
    slug: "eval-case-rubric-baseline",
    difficulty: "simple",
    question: "Agent eval 中测试样例、rubric 与 baseline 分别有什么作用？",
    relatedChapters: ["15"],
    summaryExcerpt: "测试样例代表真实任务分布，rubric 定义何为成功，baseline 用来判断新方案是否实际改进。缺少任何一个都会让分数难以解释或比较。",
    sourceKeys: ["anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "offline-eval-vs-online-monitoring",
    difficulty: "simple",
    question: "离线 eval 与线上监控分别回答 Agent 质量的什么问题？",
    relatedChapters: ["15", "16"],
    summaryExcerpt: "离线 eval 用固定样例比较版本能力和已知失败，线上监控观察真实分布中的错误、延迟、成本与漂移。前者适合发布前回归，后者用于发现测试集未覆盖的问题。",
    sourceKeys: ["anthropicEvals", "openaiTracing"],
  }),
  curatedAgentQuestion({
    slug: "trace-span-parent-child",
    difficulty: "simple",
    question: "Agent trace 中的 trace 与 span 通常分别表示什么？",
    relatedChapters: ["16"],
    summaryExcerpt: "Trace 表示一次端到端运行，span 表示其中的模型调用、工具调用或 Agent 步骤。父子关系把耗时、错误和成本连接成可定位的执行链。",
    sourceKeys: ["openaiTracing", "otelAgentSpans"],
  }),
  curatedAgentQuestion({
    slug: "input-vs-output-guardrails",
    difficulty: "simple",
    question: "输入护栏与输出护栏分别检查什么？",
    relatedChapters: ["17"],
    summaryExcerpt: "输入护栏在主要执行前检查用户请求或上下文，输出护栏在结果返回前检查 Agent 产物。它们保护的阶段不同，不能互相替代工具执行前的业务授权。",
    sourceKeys: ["openaiGuardrails"],
  }),
  curatedAgentQuestion({
    slug: "human-approval-boundary",
    difficulty: "simple",
    question: "哪些 Agent 动作通常需要 human-in-the-loop 审批？",
    relatedChapters: ["17", "18"],
    summaryExcerpt: "不可逆、涉及资金或隐私、对外沟通以及权限提升的动作通常应在执行前审批。审批界面要展示具体参数和影响，不能只给一个笼统的“允许”。",
    sourceKeys: ["openaiGuide", "langgraphInterrupts"],
  }),
  curatedAgentQuestion({
    slug: "indirect-prompt-injection-basics",
    difficulty: "simple",
    question: "什么是 indirect prompt injection，它与用户直接输入攻击有何不同？",
    relatedChapters: ["09", "17"],
    summaryExcerpt: "间接注入藏在网页、邮件或检索文档等外部内容里，Agent 读取后可能把数据当指令。防护要把外部内容标成不可信数据，并在工具与权限层阻断越权。",
    sourceKeys: ["owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "least-privilege-tool-access",
    difficulty: "simple",
    question: "Agent 工具为什么应遵循最小权限原则？",
    relatedChapters: ["05", "17"],
    summaryExcerpt: "每个工具只获得完成当前职责所需的最小数据和动作范围，可以限制模型错误或攻击造成的影响半径。读写权限、资源范围和凭证都应按任务收窄。",
    sourceKeys: ["nistGai", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "mcp-host-client-server-roles",
    difficulty: "simple",
    question: "MCP 架构中的 host、client 与 server 分别扮演什么角色？",
    relatedChapters: ["05", "12"],
    summaryExcerpt: "Host 承载用户体验和安全策略，client 在 host 内与某个 server 建立协议连接，server 暴露工具、资源或提示。Host 仍应掌握授权和上下文共享边界。",
    sourceKeys: ["mcpArchitecture"],
  }),
  curatedAgentQuestion({
    slug: "mcp-tools-resources-prompts",
    category: "engineering",
    difficulty: "simple",
    question: "MCP 的 tools、resources 与 prompts 三类能力有什么基本区别？",
    relatedChapters: ["05", "12"],
    summaryExcerpt: "Tools 表示可调用动作，resources 表示可读取的上下文数据，prompts 表示可复用的交互模板。客户端应按能力语义和用户控制方式分别呈现。",
    sourceKeys: ["mcpArchitecture"],
  }),
  curatedAgentQuestion({
    slug: "mcp-list-tools-call-tools",
    category: "engineering",
    difficulty: "simple",
    question: "MCP 客户端为什么通常先 list tools 再 call tool？",
    relatedChapters: ["05", "12"],
    summaryExcerpt: "List tools 让客户端发现当前可用能力及其输入 schema，call tool 才提交具体调用。发现结果仍需结合授权和能力变更处理，不能永久信任缓存。",
    sourceKeys: ["mcpTools"],
  }),
  curatedAgentQuestion({
    slug: "a2a-agent-card-purpose",
    category: "engineering",
    difficulty: "simple",
    question: "A2A 协议中的 Agent Card 用来描述什么？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "Agent Card 公布 Agent 的身份、能力、服务端点和交互要求，供其它客户端或 Agent 做发现与协商。它是能力声明，不等于调用方已经获得授权。",
    sourceKeys: ["a2aSpec"],
  }),
  curatedAgentQuestion({
    slug: "a2a-task-message-artifact",
    category: "engineering",
    difficulty: "simple",
    question: "A2A 中 task、message 与 artifact 的语义有何区别？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "Task 表示有生命周期的工作单元，message 承载交互内容，artifact 表示任务产生的可交付结果。分开建模有助于流式更新、恢复和结果复用。",
    sourceKeys: ["a2aSpec"],
  }),
  curatedAgentQuestion({
    slug: "openai-agent-runner-responsibility",
    category: "engineering",
    difficulty: "simple",
    question: "OpenAI Agents SDK 中 Agent 与 Runner 的职责如何区分？",
    relatedChapters: ["04", "12"],
    summaryExcerpt: "Agent 声明指令、模型、工具和交接等行为配置，Runner 负责执行循环、处理事件并产出运行结果。把定义与执行分开有利于复用配置和测试运行策略。",
    sourceKeys: ["openaiAgents"],
  }),
  curatedAgentQuestion({
    slug: "langgraph-state-node-edge",
    category: "engineering",
    difficulty: "simple",
    question: "LangGraph 中 state、node 与 edge 分别表示什么？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "State 是图执行共享的数据，node 是读取并更新状态的工作单元，edge 决定控制如何从一个节点流向下一个节点。条件边允许根据状态动态选择路径。",
    sourceKeys: ["langgraphGraph"],
  }),
  curatedAgentQuestion({
    slug: "google-adk-agent-model-tools",
    category: "engineering",
    difficulty: "simple",
    question: "Google ADK 中一个 Agent 的模型、指令与工具分别解决什么问题？",
    relatedChapters: ["03", "05", "12"],
    summaryExcerpt: "模型提供推理与生成能力，指令约束角色和目标，工具连接外部数据与动作。工程层还要负责会话、编排、评估和部署，而不只是这三个字段。",
    sourceKeys: ["googleAdk"],
  }),
  curatedAgentQuestion({
    slug: "autogen-agentchat-conversation",
    category: "engineering",
    difficulty: "simple",
    question: "AutoGen AgentChat 主要抽象了哪类多 Agent 交互？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "AgentChat 用消息驱动的 Agent、团队和终止条件来组织对话式协作。它减少编排样板，但团队状态、退出条件和工具权限仍需显式设计。",
    sourceKeys: ["autogenAgentChat"],
  }),
  curatedAgentQuestion({
    slug: "crewai-agent-crew-flow",
    category: "project",
    difficulty: "simple",
    question: "CrewAI 中 Agent、Crew 与 Flow 的基本分工是什么？",
    relatedChapters: ["11", "12"],
    summaryExcerpt: "Agent 表示带角色和工具的执行者，Crew 组织多个 Agent 协作，Flow 用事件和状态表达更确定的业务流程。可根据任务自主性与控制需求组合使用。",
    sourceKeys: ["crewaiAgents", "crewaiFlows"],
  }),
  curatedAgentQuestion({
    slug: "semantic-kernel-agent-abstraction",
    category: "project",
    difficulty: "simple",
    question: "Semantic Kernel 的 Agent abstraction 想统一哪些能力？",
    relatedChapters: ["05", "12"],
    summaryExcerpt: "它把 Agent 的身份、指令、线程或会话与服务调用抽象到一致接口之下，并允许不同 Agent 类型共享编排方式。底层模型和通道差异仍需要通过实现与配置处理。",
    sourceKeys: ["semanticKernelAgents"],
  }),
];

const MEDIUM_AGENT_QUESTIONS: RawInterviewQuestion[] = [
  // 原理类 17 题：考察“为什么这样设计”，但不要求完整系统方案。
  curatedAgentQuestion({
    slug: "tool-argument-semantic-validation",
    category: "principle",
    difficulty: "medium",
    question: "工具参数通过 JSON Schema 后，为什么仍需要业务语义校验？",
    relatedChapters: ["05", "13", "17"],
    summaryExcerpt: "Schema 只能验证类型、必填项和基本格式，无法判断账户是否属于当前用户、金额是否越权或状态是否允许操作。执行器必须在可信业务边界再次鉴权和校验。",
    sourceKeys: ["openaiFunctionCalling", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "tool-error-taxonomy-for-recovery",
    category: "principle",
    difficulty: "medium",
    question: "为什么 Agent 应区分可重试、需改参数、需授权与永久失败的工具错误？",
    relatedChapters: ["06", "18"],
    summaryExcerpt: "不同错误需要不同恢复动作：暂时故障可退避重试，参数错误应让模型修正，权限错误要停止并请求授权，永久失败则应降级或终止。统一成一个错误字符串会诱发无效循环。",
    sourceKeys: ["anthropicTools"],
  }),
  curatedAgentQuestion({
    slug: "idempotency-key-for-agent-actions",
    category: "principle",
    difficulty: "medium",
    question: "为什么带副作用的 Agent 工具需要幂等键？",
    relatedChapters: ["05", "18"],
    summaryExcerpt: "模型重试、网络超时和运行恢复都可能重复提交同一动作。幂等键让执行端识别同一业务意图并返回原结果，避免重复付款、发信或创建资源。",
    sourceKeys: ["openaiGuide", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "parallel-tool-call-independence",
    category: "principle",
    difficulty: "medium",
    question: "什么条件下多个工具调用可以安全并行，什么情况下必须串行？",
    relatedChapters: ["05", "11", "18"],
    summaryExcerpt: "调用之间没有数据依赖、共享写状态或顺序约束时才适合并行。存在前一步输出依赖、同一资源写入或审批顺序时应串行，否则会出现竞态和不可复现结果。",
    sourceKeys: ["openaiFunctionCalling"],
  }),
  curatedAgentQuestion({
    slug: "tool-choice-constraining-strategy",
    category: "principle",
    difficulty: "medium",
    question: "为什么生产 Agent 有时要限制 tool choice，而不是始终让模型自由选择？",
    relatedChapters: ["05", "17"],
    summaryExcerpt: "限制可用工具或强制特定工具能缩小错误与攻击面，并让关键步骤遵循业务流程。自由选择适合开放探索，但不应越过授权、合规和确定性流程约束。",
    sourceKeys: ["openaiFunctionCalling", "openaiGuide"],
  }),
  curatedAgentQuestion({
    slug: "context-compaction-invariants",
    category: "principle",
    difficulty: "medium",
    question: "压缩 Agent 历史时，哪些信息应作为不可丢失的 invariant？",
    relatedChapters: ["07", "16"],
    summaryExcerpt: "当前目标、已确认约束、尚未完成的承诺、工具副作用、关键证据来源和权限状态通常必须保留。摘要可以缩短叙述，但不能改写这些会影响后续决策的事实。",
    sourceKeys: ["anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "memory-write-worthiness-criteria",
    category: "principle",
    difficulty: "medium",
    question: "长期记忆写入策略应如何判断一条信息是否值得保存？",
    relatedChapters: ["07", "08"],
    summaryExcerpt: "应优先保存稳定、未来可复用、与用户或任务明确相关且有来源的信息，并设置更新或失效规则。一次性细节、未经验证推断和敏感数据不应默认进入长期记忆。",
    sourceKeys: ["anthropicContext", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "memory-namespace-semantics",
    category: "principle",
    difficulty: "medium",
    question: "Agent 记忆的 user、session、agent 与 organization scope 为什么要分开？",
    relatedChapters: ["07", "17"],
    summaryExcerpt: "不同 scope 决定记忆能被谁在何时读取；混在一起会造成跨用户泄露、过期会话污染或错误共享。检索和写入都必须带上明确身份与作用域。",
    sourceKeys: ["langgraphPersistence", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "hybrid-retrieval-recall-precision",
    category: "principle",
    difficulty: "medium",
    question: "混合检索为什么常把关键词与向量检索结合？",
    relatedChapters: ["08", "09"],
    summaryExcerpt: "关键词检索擅长精确编号、专有名词和过滤条件，向量检索擅长语义改写。合并后再去重和重排，通常能在召回率与精度之间取得更稳的平衡。",
    sourceKeys: ["ragPaper"],
  }),
  curatedAgentQuestion({
    slug: "citation-groundedness-vs-presence",
    category: "principle",
    difficulty: "medium",
    question: "回答里出现引用链接，为什么不等于答案已经 grounded？",
    relatedChapters: ["09", "15"],
    summaryExcerpt: "引用可能与主张无关、只支持部分内容或根本没有被检索证据覆盖。Groundedness 需要逐条检查主张能否由对应片段支持，而不是只判断有没有链接。",
    sourceKeys: ["ragPaper", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "replanning-after-observation",
    category: "principle",
    difficulty: "medium",
    question: "Agent 为什么应在关键 observation 后允许重规划，而不是机械执行原计划？",
    relatedChapters: ["04", "10"],
    summaryExcerpt: "工具结果可能否定假设、暴露新约束或证明某一步已无必要。重规划能利用真实环境反馈，但应保留目标和已发生副作用，避免每轮都从头漂移。",
    sourceKeys: ["reactPaper", "anthropicAgents"],
  }),
  curatedAgentQuestion({
    slug: "multi-agent-context-isolation",
    category: "principle",
    difficulty: "medium",
    question: "为什么多 Agent 分工的价值之一是上下文隔离，而不只是并行提速？",
    relatedChapters: ["07", "11"],
    summaryExcerpt: "每个专家只接收完成职责所需的信息，可以减少无关指令、工具和历史互相干扰。隔离也便于施加不同权限，但交接时必须传递足够的任务与证据。",
    sourceKeys: ["openaiMultiAgent", "anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "evaluator-grader-metric-distinction",
    category: "principle",
    difficulty: "medium",
    question: "Agent eval 中 evaluator、grader 与 metric 应怎样区分？",
    relatedChapters: ["15"],
    summaryExcerpt: "Evaluator 组织样例运行与比较流程，grader 对单个结果或轨迹作判定，metric 聚合这些判定形成可比较指标。分层后才能替换评分方法而不混淆数据集和运行逻辑。",
    sourceKeys: ["openaiTraceGrading", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "llm-judge-calibration-with-human-labels",
    category: "principle",
    difficulty: "medium",
    question: "LLM grader 为什么要用人工标注样本做校准？",
    relatedChapters: ["15"],
    summaryExcerpt: "人工样本能测出 grader 与目标标准的一致性、偏差和边界案例表现。只有先验证评分器本身，自动得分才适合作为回归信号而非真实质量的替代品。",
    sourceKeys: ["anthropicEvals", "openaiTraceGrading"],
  }),
  curatedAgentQuestion({
    slug: "trace-grading-failure-localization",
    category: "principle",
    difficulty: "medium",
    question: "Trace grading 为什么比只给最终回答打分更利于定位 Agent 失败？",
    relatedChapters: ["15", "16"],
    summaryExcerpt: "它可以分别检查计划、工具选择、参数、观察利用和停止判断，从而指出错误发生在哪一步。最终答案评分只能看到结果，难以区分能力缺口与偶然成功。",
    sourceKeys: ["openaiTraceGrading"],
  }),
  curatedAgentQuestion({
    slug: "guardrails-do-not-replace-authorization",
    category: "principle",
    difficulty: "medium",
    question: "为什么模型护栏不能替代业务授权？",
    relatedChapters: ["17"],
    summaryExcerpt: "护栏本身可能误判、被绕过或只检查自然语言内容，而授权必须基于可信身份、资源和动作规则做确定性决定。模型可提供风险信号，但执行端仍要独立鉴权。",
    sourceKeys: ["openaiGuardrails", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "excessive-agency-risk",
    category: "principle",
    difficulty: "medium",
    question: "OWASP 所说的 excessive agency 在 Agent 系统中指什么？",
    relatedChapters: ["05", "17"],
    summaryExcerpt: "它指系统给模型过多功能、权限或自主权，使错误输出能直接造成现实副作用。应通过最小工具集、最小权限、执行确认和动作验证缩小影响。",
    sourceKeys: ["owaspGenAi"],
  }),

  // 工程类 8 题：聚焦协议、持久化、终止和观测的实现边界。
  curatedAgentQuestion({
    slug: "mcp-oauth-resource-server-boundary",
    category: "engineering",
    difficulty: "medium",
    question: "实现远程 MCP 授权时，authorization server、MCP resource server 与 client 的边界应如何理解？",
    relatedChapters: ["05", "12", "17"],
    summaryExcerpt: "授权服务器负责签发令牌，MCP server 作为受保护资源验证令牌及受众，client 代表用户获取并携带令牌。MCP server 不应接受发给其它资源的 token，也不应把上游 token 透传到下游。",
    sourceKeys: ["mcpAuthorization"],
  }),
  curatedAgentQuestion({
    slug: "mcp-tool-list-change-handling",
    category: "engineering",
    difficulty: "medium",
    question: "MCP server 的工具列表发生变化时，客户端为何不能永久复用启动时缓存？",
    relatedChapters: ["05", "12"],
    summaryExcerpt: "能力可能被新增、移除或更改 schema，陈旧缓存会导致非法调用或展示已撤销能力。客户端应处理能力变更通知或按策略重新发现，并重新执行授权判断。",
    sourceKeys: ["mcpTools"],
  }),
  curatedAgentQuestion({
    slug: "a2a-streaming-resume-contract",
    category: "engineering",
    difficulty: "medium",
    question: "A2A 长任务的流式更新与断线恢复需要保存哪些合同信息？",
    relatedChapters: ["11", "14", "18"],
    summaryExcerpt: "调用方需要稳定 task 标识、状态序列、已接收事件位置和最终 artifact 引用，服务端则要保证重复订阅不会重复副作用。恢复协议应区分传输重连与任务重跑。",
    sourceKeys: ["a2aSpec"],
  }),
  curatedAgentQuestion({
    slug: "langgraph-checkpoint-thread-identity",
    category: "engineering",
    difficulty: "medium",
    question: "LangGraph 持久化为什么需要稳定 thread identity，而不能只保存最后一次输出？",
    relatedChapters: ["07", "11", "12"],
    summaryExcerpt: "Checkpoint 按 thread 关联每个 superstep 的状态和元数据，稳定身份才能恢复、查看历史或从指定状态继续。只存最终文本会丢失工具结果、待办步骤和可重放边界。",
    sourceKeys: ["langgraphPersistence"],
  }),
  curatedAgentQuestion({
    slug: "langgraph-interrupt-resume-command",
    category: "engineering",
    difficulty: "medium",
    question: "LangGraph interrupt 后恢复执行时，为什么要传入 resume 值而不是重新调用整个节点？",
    relatedChapters: ["11", "12", "17"],
    summaryExcerpt: "Interrupt 会把暂停点写入持久状态，resume 值用于回答该暂停点并继续图执行。重新启动整段逻辑可能重复暂停前已经发生的外部副作用。",
    sourceKeys: ["langgraphInterrupts", "langgraphPersistence"],
  }),
  curatedAgentQuestion({
    slug: "autogen-termination-condition-composition",
    category: "engineering",
    difficulty: "medium",
    question: "AutoGen 团队为什么要显式组合最大消息数、文本信号或资源预算等 termination conditions？",
    relatedChapters: ["04", "11", "12"],
    summaryExcerpt: "不同终止条件分别约束任务完成信号、无限对话和资源消耗，组合后可覆盖单一条件的盲区。终止状态还应可观察，便于区分正常完成与预算中止。",
    sourceKeys: ["autogenTermination"],
  }),
  curatedAgentQuestion({
    slug: "otel-agent-span-attributes",
    category: "engineering",
    difficulty: "medium",
    question: "用 OpenTelemetry 记录 Agent span 时，哪些属性适合标准化，哪些内容应谨慎采集？",
    relatedChapters: ["16", "17"],
    summaryExcerpt: "Agent 名称、操作类型、模型、工具、耗时、状态和 token 用量适合结构化采集；prompt、response 与工具载荷可能含敏感信息，应按策略脱敏、截断或禁用。",
    sourceKeys: ["otelAgentSpans"],
  }),
  curatedAgentQuestion({
    slug: "circuit-breaker-for-agent-tools",
    category: "engineering",
    difficulty: "medium",
    question: "外部工具持续失败时，Agent runtime 应如何使用 circuit breaker？",
    relatedChapters: ["06", "16", "18"],
    summaryExcerpt: "连续达到阈值后暂时停止调用故障依赖，快速返回可识别错误，并在冷却期后小流量探测恢复。这样可以避免每个 Agent 循环放大下游故障和成本。",
    sourceKeys: ["openaiGuide", "nistGai"],
  }),

  // 项目类 15 题：要求把原则落到可验收的工程选择。
  curatedAgentQuestion({
    slug: "tenant-memory-partitioning-design",
    category: "project",
    difficulty: "medium",
    question: "你会如何为多租户 Agent 设计记忆分区，证明不会发生跨租户召回？",
    relatedChapters: ["07", "15", "17"],
    summaryExcerpt: "在存储键、检索过滤和加密权限三层绑定 tenant 与 user 身份，并禁止模型自行提供可信过滤条件。测试要植入可识别的跨租户诱饵数据，验证正常与攻击查询都无法召回。",
    sourceKeys: ["nistGai", "langgraphPersistence"],
  }),
  curatedAgentQuestion({
    slug: "reranker-threshold-design",
    category: "project",
    difficulty: "medium",
    question: "你会怎样为 RAG reranker 选择 top-k 与拒答阈值，而不是凭感觉设置？",
    relatedChapters: ["08", "09", "15"],
    summaryExcerpt: "用带相关性标注的查询集测召回、精度和答案质量，绘制不同 k 与阈值下的收益、延迟和 token 成本。阈值还应包含“无答案”样例，确保低证据时能拒答。",
    sourceKeys: ["ragPaper", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "rag-claim-citation-validation",
    category: "project",
    difficulty: "medium",
    question: "如何自动检查 RAG 答案中的关键主张是否被对应引用支持？",
    relatedChapters: ["09", "15"],
    summaryExcerpt: "先把答案拆成可验证主张，再将每条主张与引用片段做蕴含或人工 rubric 判定，同时检查引用是否真实来自本次检索。对高风险主张保留人工抽查和原文跳转。",
    sourceKeys: ["ragPaper", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "plan-validator-before-side-effects",
    category: "project",
    difficulty: "medium",
    question: "一个会执行写操作的 Agent，计划在真正执行前应通过哪些验证？",
    relatedChapters: ["10", "17", "18"],
    summaryExcerpt: "验证目标与步骤一致、依赖满足、参数和资源授权正确、动作可回滚或有补偿，并把高风险步骤送审。验证器应基于业务规则，不应只让同一个模型自我确认。",
    sourceKeys: ["openaiGuide", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "handoff-input-contract-design",
    category: "project",
    difficulty: "medium",
    question: "设计 Agent handoff 时，怎样定义最小但完整的交接输入合同？",
    relatedChapters: ["07", "11", "13"],
    summaryExcerpt: "合同至少包含目标、已知约束、已完成动作、关键证据、待决问题和允许的权限，并用 schema 校验。不要转发全部历史，也不能只传一句自然语言摘要。",
    sourceKeys: ["openaiMultiAgent", "anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "shared-state-concurrency-control",
    category: "project",
    difficulty: "medium",
    question: "多个 Agent 并发更新同一任务状态时，你会如何避免 lost update？",
    relatedChapters: ["11", "18"],
    summaryExcerpt: "对共享状态使用版本号或条件写入，冲突时重新读取并合并；副作用通过幂等键和事务边界保护。不要依赖 Agent 在提示里约定“互相礼让”。",
    sourceKeys: ["langgraphPersistence", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "agent-rate-limit-backpressure-design",
    category: "project",
    difficulty: "medium",
    question: "模型与工具都有速率限制时，Agent 服务如何实现 backpressure？",
    relatedChapters: ["16", "18"],
    summaryExcerpt: "按租户和依赖设置并发队列、速率桶与超时预算，过载时拒绝或降级新任务，而不是无限堆积。重试必须带抖动并受总 deadline 限制，避免重试风暴。",
    sourceKeys: ["openaiGuide", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "model-routing-by-task-risk",
    category: "project",
    difficulty: "medium",
    question: "如何按任务难度与风险做模型路由，同时避免低成本模型悄悄降低质量？",
    relatedChapters: ["12", "15", "16"],
    summaryExcerpt: "先用可解释特征划分任务层级，为每层设质量、延迟和成本门槛，再通过同一回归集比较候选模型。高风险或低置信场景升级模型或转人工，并记录路由原因。",
    sourceKeys: ["openaiGuide", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "prompt-caching-correctness-boundary",
    category: "project",
    difficulty: "medium",
    question: "Agent 使用 prompt caching 时，如何划分既省成本又不导致上下文串用的缓存边界？",
    relatedChapters: ["07", "16", "17"],
    summaryExcerpt: "只缓存稳定且无用户敏感信息的公共前缀，把身份、权限、实时状态和检索证据留在动态部分。缓存键需包含会改变语义的模型、工具和指令版本。",
    sourceKeys: ["anthropicContext", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "trace-sensitive-data-policy",
    category: "project",
    difficulty: "medium",
    question: "你会怎样制定 Agent trace 的敏感数据采集与保留策略？",
    relatedChapters: ["16", "17"],
    summaryExcerpt: "按字段分类决定不采集、脱敏、哈希或加密，限制访问角色与保留期，并让删除请求覆盖 trace 后端。默认记录结构化事件和引用，原始 prompt、响应与工具载荷只在受控调试场景开启。",
    sourceKeys: ["openaiTracing", "otelAgentSpans", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "google-adk-eval-criteria-design",
    category: "project",
    difficulty: "medium",
    question: "用 Google ADK 评估工具型 Agent 时，如何同时设计 response 与 trajectory 标准？",
    relatedChapters: ["12", "15"],
    summaryExcerpt: "Response 标准检查答案正确性与表达，trajectory 标准检查工具选择、参数和步骤顺序。样例应覆盖成功、无答案、工具失败和需要澄清的路径，并把期望行为版本化。",
    sourceKeys: ["googleAdkEval"],
  }),
  curatedAgentQuestion({
    slug: "crewai-flow-state-recovery",
    category: "project",
    difficulty: "medium",
    question: "CrewAI Flow 执行到一半失败时，怎样设计状态恢复避免重复业务动作？",
    relatedChapters: ["11", "12", "18"],
    summaryExcerpt: "持久化每个步骤的业务状态、输入摘要和副作用收据，恢复时从最后一个已确认边界继续。事件监听和重试只能补充控制流，外部写操作仍要幂等。",
    sourceKeys: ["crewaiFlows"],
  }),
  curatedAgentQuestion({
    slug: "semantic-kernel-filter-interception",
    category: "project",
    difficulty: "medium",
    question: "如何用 Semantic Kernel filters 实现统一的 Agent 工具审计与策略检查？",
    relatedChapters: ["05", "12", "16", "17"],
    summaryExcerpt: "在函数调用前后集中记录身份、参数、结果和耗时，并在执行前做授权、内容或预算判断。Filter 是拦截点，不应把真实业务鉴权逻辑藏进提示词。",
    sourceKeys: ["semanticKernelFilters"],
  }),
  curatedAgentQuestion({
    slug: "mcp-server-capability-allowlist",
    category: "project",
    difficulty: "medium",
    question: "企业 MCP 客户端如何把 server 连接许可与单个 tool 调用许可分开治理？",
    relatedChapters: ["05", "12", "17"],
    summaryExcerpt: "先按来源、身份和传输策略决定能否连接 server，再按用户、任务和参数决定哪些 tool 可见且可调用。连接被允许不代表 server 中所有未来新增能力都自动获批。",
    sourceKeys: ["mcpArchitecture", "mcpAuthorization", "mcpTools"],
  }),
  curatedAgentQuestion({
    slug: "a2a-agent-card-trust-verification",
    category: "project",
    difficulty: "medium",
    question: "跨组织消费 A2A Agent Card 时，如何验证它不是伪造或过期的能力声明？",
    relatedChapters: ["11", "12", "17"],
    summaryExcerpt: "从受信发现入口获取卡片，验证 TLS、签名或组织身份，并将声明能力与实际授权策略分开。缓存要有更新和撤销机制，调用时仍需验证目标与凭证受众。",
    sourceKeys: ["a2aSpec", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "bash-allow-rule-wildcard-before-subcommand-risk",
    category: "engineering",
    difficulty: "medium",
    question: "为什么 Bash allow 规则里在 subcommand 前放 wildcard 会扩大 Agent 权限面？",
    relatedChapters: ["05", "17", "18"],
    summaryExcerpt: "这类规则可能同时匹配插入在 subcommand 前的选项或参数，使看似只允许某个安全命令的规则放过更高风险调用。生产工具审批应按解析后的命令结构、参数位置和资源目标校验，而不是只靠宽松字符串模式。",
    sourceKeys: ["claudeCode246", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "codex-alpha-release-supply-chain-gate",
    category: "engineering",
    difficulty: "medium",
    question: "遇到 coding agent CLI 高频 alpha 预发布时，为什么不能只按最新版本自动升级？",
    relatedChapters: ["12", "15", "16", "17", "18"],
    summaryExcerpt: "高频预发布可能只有资产和 tag 信息，缺少完整行为语义。团队应锁定版本、核验发布来源和资产、跑本地 smoke，并回归 session、approval、sandbox、成本和回滚路径后再进入稳定工作流。",
    sourceKeys: ["codexAlpha011", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "cancel-abort-multiturn-request-rollback",
    category: "engineering",
    difficulty: "medium",
    question: "CLI Agent 在 cancel 或 abort 时为什么要回滚整个 multi-turn request，而不是只停止当前输出？",
    relatedChapters: ["07", "14", "16", "18"],
    summaryExcerpt: "一次多轮请求可能已经更新历史、重试状态或中间工具计划；只截断输出会让用户看到的状态与 runtime 记录分叉。回滚请求能避免后续恢复基于半提交历史继续执行。",
    sourceKeys: ["geminiCli058", "anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "zero-argument-tool-call-and-retry-budget",
    category: "engineering",
    difficulty: "medium",
    question: "为什么 typed Agent runtime 要特别测试零参数 tool call 和 tool retry budget？",
    relatedChapters: ["05", "13", "15", "16"],
    summaryExcerpt: "零参数工具容易在 schema 适配层被误判为空调用或被丢弃；retry budget 若不被执行器尊重，会把可恢复错误变成失控循环。两者都属于工具合同边界，不是模型回答质量问题。",
    sourceKeys: ["pydanticAi234", "openaiFunctionCalling"],
  }),
  curatedAgentQuestion({
    slug: "workflow-stream-part-end-and-batch-webhook-contract",
    category: "project",
    difficulty: "medium",
    question: "Agent workflow 为什么要同时验证 stream part end、active reasoning part 和 batch webhook 回调合同？",
    relatedChapters: ["14", "15", "16", "18"],
    summaryExcerpt: "前端流式投影依赖 part end 正确收口，否则 active text/reasoning 会被其它步骤覆盖；后台批任务则依赖 webhook 幂等、可鉴权和 typed job metadata。两者共同决定用户看到的状态是否和服务端真实运行一致。",
    sourceKeys: ["vercelAi7079", "openaiTracing"],
  }),
  curatedAgentQuestion({
    slug: "mcp-portal-client-upstream-protocol-decoupling",
    category: "project",
    difficulty: "medium",
    question: "MCP portal 为什么要让 client 协议版本和 upstream server 协议版本独立协商？",
    relatedChapters: ["05", "12", "17", "18"],
    summaryExcerpt: "企业迁移不会一次完成：新 client 仍要访问旧 server，旧 client 也可能经 portal 访问新 upstream。独立协商和 fallback 能把协议升级拆成可控步骤，同时保留网关层鉴权、审计和策略判断。",
    sourceKeys: ["cloudflareMcpPortal20260728", "mcpArchitecture", "mcpAuthorization"],
  }),
  {
    slug: "claude-code-feedback-cost-optimize-governance",
    category: "engineering",
    difficulty: "medium",
    question:
      "Claude Code 增加 SendFeedback、组织 tips override、Auto mode 权限提示和 cost-optimize 时，为什么这说明 coding agent 控制面已经覆盖反馈、权限 UX、组织治理和成本优化？",
    relatedChapters: ["05", "11", "16", "17", "19", "capstone"],
    summaryExcerpt:
      "这些能力把 agent 的失败反馈、组织级提示、权限确认和成本调优都放进可配置产品层。生产验收应同时看谁能发反馈、提示是否受管、权限切换是否可审计，以及 cost-optimize 是否基于可测成本证据逐项改动。",
    sourceTitles: ["Claude Code v2.1.247 release notes"],
    sourceUrls: ["https://github.com/anthropics/claude-code/releases/tag/v2.1.247"],
    confidence: "high",
    rationale:
      "本题来自 Claude Code 2026-08-26 release：同一版本把反馈报告、组织提示、权限模式切换和 API 成本优化放在一起，适合考 coding agent 产品控制面。",
  },
  {
    slug: "codex-task-mentions-interrupt-hooks-control-plane",
    category: "engineering",
    difficulty: "medium",
    question:
      "Codex 0.150.0 支持跨任务 @ mentions、终端内读写 task、自动标题、permission 快捷键和 Interrupt hooks 时，为什么不能只把它当普通 CLI 更新？",
    relatedChapters: ["11", "12", "15", "16", "17", "18", "19"],
    summaryExcerpt:
      "这些变更让 CLI 具备跨任务协作、任务生命周期管理和运行中断钩子，副作用面超过单次补丁生成。回归要覆盖 task 身份、消息权限、hook 审计、permission mode 恢复和多任务串扰。",
    sourceTitles: ["OpenAI Codex 0.150.0 stable and 0.151.0 alpha release line"],
    sourceUrls: ["https://github.com/openai/codex/releases/tag/rust-v0.150.0"],
    confidence: "high",
    rationale:
      "本题来自 Codex 2026-08-26 release：coding agent CLI 开始跨任务协作并暴露 hook/permission 控制面，适合追问会话边界、审计和副作用治理。",
  },
  {
    slug: "google-adk-remote-a2a-model-armor-call-budget",
    category: "engineering",
    difficulty: "medium",
    question:
      "Google ADK v2.8.0 同时加入 RemoteA2aAgent native task mode、ADK_MAX_LLM_CALLS、Model Armor 和 data_agent toolset 时，运行时回归要覆盖哪些边界？",
    relatedChapters: ["05", "11", "12", "15", "16", "17", "19"],
    summaryExcerpt:
      "要分别验证远程 A2A task 语义、最大 LLM 调用预算、Model Armor 拒绝路径和 data_agent 工具的创建/更新/删除权限。一次文本调用成功不能证明跨 agent、预算和数据工具生命周期仍安全。",
    sourceTitles: ["Google ADK Python v2.8.0 release notes"],
    sourceUrls: ["https://github.com/google/adk-python/releases/tag/v2.8.0"],
    confidence: "high",
    rationale:
      "本题来自 Google ADK 2026-08-26 feed：远程 A2A、调用上限、模型防护和数据 agent 工具生命周期同时变化，适合考 agent runtime 合同升级。",
  },
  {
    slug: "pydantic-ai-capability-active-telemetry-tool-description",
    category: "engineering",
    difficulty: "medium",
    question:
      "Pydantic AI v2.35.0 把 capability_loaded 迁移到 capability_active、降低 Temporal metrics 导出频率并保留空 Tool description，这些为什么都属于 typed agent 合同？",
    relatedChapters: ["05", "12", "13", "15", "16", "19"],
    summaryExcerpt:
      "能力状态决定调度和工具可见性，metrics 频率决定观测成本和噪音，空工具描述决定模型看到的真实 schema 语义。它们都会改变 typed agent 的运行与可观测合同。",
    sourceTitles: ["Pydantic AI v2.35.0 release notes"],
    sourceUrls: ["https://github.com/pydantic/pydantic-ai/releases/tag/v2.35.0"],
    confidence: "high",
    rationale:
      "本题来自 Pydantic AI v2.35.0：能力状态命名、遥测频率和工具描述空值都会影响调度、观测和模型可见工具语义，不是普通依赖小修。",
  },
  {
    slug: "ai-sdk-zai-provider-agent-workflow-regression",
    category: "engineering",
    difficulty: "medium",
    question:
      "Vercel AI SDK 新增 Z.AI/GLM provider 后，为什么 agent workflow 要同时回归 streaming、reasoning、tools、多模态输入、schema 和 fallback 策略？",
    relatedChapters: ["12", "13", "14", "15", "16", "19"],
    summaryExcerpt:
      "Provider adapter 会决定模型能力如何映射成工具调用、流式事件、结构化输出和多模态输入。新增 provider 必须和 workflow 的 trace、schema 校验、fallback 归因和前端投影一起测。",
    sourceTitles: ["Vercel AI SDK Z.AI provider release notes"],
    sourceUrls: ["https://github.com/vercel/ai/releases/tag/%40ai-sdk%2Fzai%402.0.0"],
    confidence: "high",
    rationale:
      "本题来自 Vercel AI SDK 2026-08-26 release：provider adapter 一旦承载工具、流式、多模态和 reasoning，就会改变完整 agent workflow 的行为合同。",
  },
  {
    slug: "long-horizon-working-memory-skill-selection",
    category: "engineering",
    difficulty: "medium",
    question:
      "Recuris 这类长期 agent harness 为什么要区分 Working Memory 和 Experiential Memory？如果只保留完整历史或只做摘要，会漏掉哪些 skill selection 与失败定位信号？",
    relatedChapters: ["07", "10", "11", "15", "19", "capstone"],
    summaryExcerpt:
      "Working Memory 保留当前任务状态和下一步需求，Experiential Memory 保存可复用经验、失败定位和技能线索。只留完整历史会噪声过大，只做摘要又容易丢掉能指导 skill selection 的结构化证据。",
    sourceTitles: ["Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses"],
    sourceUrls: ["https://arxiv.org/abs/2608.24876"],
    confidence: "medium",
    rationale:
      "本题来自 2026-08-25 arXiv Recuris：论文把当前任务状态和经验记忆拆开，用结构化执行证据指导技能调用，适合考长期记忆架构。",
  },
  {
    slug: "browserforge-parallel-browser-sandbox-episode-quality",
    category: "engineering",
    difficulty: "medium",
    question:
      "BrowserForge 为什么要用 parallel browser sandboxes 扩展 web agent episode？这对轨迹质量、站点覆盖、会话隔离和 computer-use 评估有什么影响？",
    relatedChapters: ["05", "14", "15", "17", "19", "capstone"],
    summaryExcerpt:
      "并行沙箱能扩大交互轨迹规模，同时把 cookie、下载、页面状态和失败副作用隔离在独立 episode 中。评估时要看轨迹是否可复现、站点是否多样、动作是否被授权，而不是只看最终网页状态。",
    sourceTitles: ["BrowserForge: Scaling Web Episode via Parallel Browser Sandboxes"],
    sourceUrls: ["https://arxiv.org/abs/2608.24848"],
    confidence: "medium",
    rationale:
      "本题来自 2026-08-25 arXiv BrowserForge：web agent 训练和评测的数据瓶颈转向可并行、可隔离、可复现的浏览器 episode 生产。",
  },
  {
    slug: "starharness-evolved-harness-hidden-evaluation",
    category: "engineering",
    difficulty: "medium",
    question:
      "StarHarness 演化 prompt、tool interface、skills、MCP providers、subagent structure 和 loop config 时，为什么必须区分 proposer-visible、selection 和 held-out 任务？",
    relatedChapters: ["10", "11", "15", "16", "19", "capstone"],
    summaryExcerpt:
      "Harness 搜索会同时改提示、工具、技能和拓扑，容易对可见任务过拟合。用 proposer-visible 生成候选、selection 做选择、held-out 做最终验证，才能证明改进不是记住公开失败样本。",
    sourceTitles: ["StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments"],
    sourceUrls: ["https://arxiv.org/abs/2608.24804"],
    confidence: "medium",
    rationale:
      "本题来自 2026-08-25 arXiv StarHarness：agent 优化对象扩展到整个 harness 后，隐藏评估和按失败类型分层能防止只对公开任务过拟合。",
  },
  {
    slug: "stepguard-preexecution-tool-action-guardrails",
    category: "engineering",
    difficulty: "medium",
    question:
      "StepGuard 为什么把 agent guardrail 做到 tool action 执行前的 step-level？只在完整轨迹结束后审计，会漏掉哪些高权限工具风险？",
    relatedChapters: ["05", "15", "16", "17", "19", "capstone"],
    summaryExcerpt:
      "高权限工具一旦执行，后验审计只能发现事故，不能阻止外发、删除或越权写入。Step-level guardrail 要在动作前检查意图、参数、资源和安全效用取舍，再把结果纳入轨迹复盘。",
    sourceTitles: ["StepGuard: Learning Step-Level Guardrails with Scalable Supervision and Safety-Utility Balancing"],
    sourceUrls: ["https://arxiv.org/abs/2608.24777"],
    confidence: "medium",
    rationale:
      "本题来自 2026-08-25 arXiv StepGuard：论文强调工具动作执行前检查和完成轨迹审计要结合，适合考 agent 安全从 final outcome 前移到动作级门禁。",
  },
];

const COMPLEX_AGENT_QUESTIONS: RawInterviewQuestion[] = [
  // 原理类 3 题：要求跨安全、治理和协议边界做系统推理。
  curatedAgentQuestion({
    slug: "agent-safety-case-evidence-chain",
    category: "principle",
    difficulty: "complex",
    question: "为什么高风险 Agent 上线需要 safety case，而不能只给一组平均 benchmark 分数？",
    relatedChapters: ["15", "16", "17", "18"],
    summaryExcerpt: "Safety case 把具体风险、控制措施、验证证据、残余风险和责任人连成可审查论证。平均分无法证明关键失败模式被覆盖，也不能说明生产监控和处置机制是否存在。",
    sourceKeys: ["nistGai", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "autonomy-boundary-risk-tiering",
    category: "principle",
    difficulty: "complex",
    question: "如何依据动作可逆性、影响半径与不确定性划分 Agent 自主等级？",
    relatedChapters: ["01", "17", "18"],
    summaryExcerpt: "低风险可逆动作可自动执行，高影响或不可逆动作需要审批、双人复核或只给建议；不确定性越高，允许的权限越小。自主等级应绑定具体工具和资源，不是给整个 Agent 一个永久标签。",
    sourceKeys: ["openaiGuide", "nistGai", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "protocol-interoperability-vs-trust",
    category: "principle",
    difficulty: "complex",
    question: "为什么 MCP 或 A2A 的互操作性不能自动解决跨 Agent 信任问题？",
    relatedChapters: ["05", "11", "12", "17"],
    summaryExcerpt: "协议统一消息、发现和调用方式，但不会替组织决定身份可信度、数据权限、风险接受和责任归属。每次连接与动作仍需认证、授权、策略和审计控制。",
    sourceKeys: ["mcpArchitecture", "a2aSpec", "nistGai"],
  }),

  // 工程类 4 题：聚焦分布式执行、遥测、隔离与发布门禁。
  curatedAgentQuestion({
    slug: "durable-execution-exactly-once-illusion",
    category: "engineering",
    difficulty: "complex",
    question: "为什么长任务 Agent 的 durable execution 不能承诺真正 exactly-once，工程上应如何处理？",
    relatedChapters: ["11", "16", "18"],
    summaryExcerpt: "进程可能在外部动作成功但 checkpoint 写入前崩溃，恢复时无法仅靠本地状态判断是否已执行。实践中用至少一次执行配合幂等键、外部收据、条件写入和补偿动作获得业务等价的安全性。",
    sourceKeys: ["langgraphPersistence", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "distributed-agent-trace-causal-links",
    category: "engineering",
    difficulty: "complex",
    question: "跨服务、MCP 与 A2A 的 Agent 运行如何保持可追踪的因果链？",
    relatedChapters: ["11", "12", "16"],
    summaryExcerpt: "在受信边界传播 trace context，把每次模型、工具和远程 Agent 调用记录为 span，并用 task、tool-call 与消息标识建立链接。跨租户或外部边界要过滤 baggage 和敏感属性，避免把追踪传播变成数据泄露。",
    sourceKeys: ["otelAgentSpans", "a2aSpec", "mcpArchitecture"],
  }),
  curatedAgentQuestion({
    slug: "sandbox-egress-filesystem-isolation",
    category: "engineering",
    difficulty: "complex",
    question: "执行 Agent 生成代码的 sandbox 应如何同时限制文件系统、网络出口、凭证与资源？",
    relatedChapters: ["12", "17", "18"],
    summaryExcerpt: "使用每次运行独立的临时文件系统和低权限身份，默认关闭网络并对必要目的地显式放行，凭证按任务短期注入，同时限制 CPU、内存、时间和子进程。输出还要经过检查后才能进入可信工作区。",
    sourceKeys: ["owaspGenAi", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "eval-promotion-gate-statistical-confidence",
    category: "engineering",
    difficulty: "complex",
    question: "Agent 版本晋级门禁如何避免被小样本波动或 grader 漂移误导？",
    relatedChapters: ["15", "18"],
    summaryExcerpt: "固定版本化样例和 grader，报告分桶结果与置信区间，并对关键风险设零容忍或绝对阈值；同时保留盲测人工样本校准评分器。只有改进超过噪声且无关键回退时才晋级。",
    sourceKeys: ["anthropicEvals", "openaiTraceGrading"],
  }),

  // 项目类 33 题：要求给出端到端设计、失败路径和验收证据。
  curatedAgentQuestion({
    slug: "customer-support-agent-end-to-end-architecture",
    category: "project",
    difficulty: "complex",
    question: "请设计一个可查订单、解释政策并升级人工的客服 Agent，明确状态、工具、护栏与评估边界。",
    relatedChapters: ["05", "07", "11", "15", "17", "18"],
    summaryExcerpt: "用单 Agent 起步，订单与政策分别通过只读工具和受权限过滤的检索提供，退款等写动作进入审批或确定性 workflow，无法确认时转人工。验收同时覆盖回答忠实度、工具参数、越权拒绝、升级率、延迟和单会话成本。",
    sourceKeys: ["openaiGuide", "anthropicAgents", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "refund-agent-human-approval-saga",
    category: "project",
    difficulty: "complex",
    question: "请设计一个退款 Agent，使重复恢复、审批超时和部分失败都不会多退或漏记账。",
    relatedChapters: ["05", "11", "17", "18"],
    summaryExcerpt: "模型只生成退款提案，确定性服务校验订单、权限和金额；审批绑定提案哈希，执行使用幂等键并保存支付收据。状态机要覆盖审批过期、支付成功但回写失败以及补偿对账。",
    sourceKeys: ["openaiGuide", "langgraphInterrupts", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "multi-tenant-rag-security-architecture",
    category: "project",
    difficulty: "complex",
    question: "请设计一个多租户 RAG Agent，证明索引、缓存、检索、生成和日志五层都不会串租户。",
    relatedChapters: ["08", "09", "16", "17", "18"],
    summaryExcerpt: "所有数据路径都绑定服务端身份与 tenant scope，向量检索先做权限过滤，缓存键包含租户与策略版本，日志默认脱敏。用交叉租户 canary 文档、缓存碰撞和恶意过滤参数做自动化隔离测试。",
    sourceKeys: ["ragPaper", "nistGai", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "long-running-research-agent-resume",
    category: "project",
    difficulty: "complex",
    question: "一个运行数小时的研究 Agent 如何设计 checkpoint、重规划、来源去重与人工恢复？",
    relatedChapters: ["07", "10", "11", "15", "18"],
    summaryExcerpt: "把目标、计划版本、已访问来源、证据摘要、工具收据和待办持久化到稳定 thread；每个可恢复边界前后区分纯计算与副作用。恢复后校验证据新鲜度和权限，再从未确认步骤继续，并保留人工编辑状态的审计记录。",
    sourceKeys: ["langgraphPersistence", "langgraphInterrupts", "anthropicContext"],
  }),
  curatedAgentQuestion({
    slug: "multi-agent-software-delivery-control-plane",
    category: "project",
    difficulty: "complex",
    question: "请为“规划、编码、测试、评审”多 Agent 软件交付系统设计控制面，避免互相覆盖和虚假完成。",
    relatedChapters: ["11", "12", "15", "16", "18"],
    summaryExcerpt: "为每个 Agent 指定文件所有权、输入输出 schema 和验收条件，由 orchestrator 管理依赖、共享工作区锁与失败重试。完成只能由真实 diff、测试结果和独立评审证据触发，Agent 自报状态不能直接晋级。",
    sourceKeys: ["openaiMultiAgent", "anthropicAgents", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "mcp-supply-chain-threat-model",
    category: "project",
    difficulty: "complex",
    question: "请为第三方 MCP server 接入做供应链威胁建模，覆盖安装、发现、更新和调用阶段。",
    relatedChapters: ["05", "12", "17", "18"],
    summaryExcerpt: "验证发布者与制品完整性，锁定来源并审查权限声明；运行时隔离凭证和网络，工具新增或 schema 变化需重新审批。持续记录版本、调用、异常与撤销状态，确保发现到的能力不会自动获得执行权。",
    sourceKeys: ["mcpArchitecture", "mcpTools", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "a2a-enterprise-gateway-design",
    category: "project",
    difficulty: "complex",
    question: "请设计一个企业 A2A gateway，统一处理发现、身份、授权、流式任务与审计。",
    relatedChapters: ["11", "12", "16", "17", "18"],
    summaryExcerpt: "Gateway 从受信目录解析 Agent Card，把用户身份交换成面向目标 Agent 的短期凭证，并按能力、数据和任务实施策略。它代理或记录 task 生命周期与 trace context，同时限制速率、载荷和可访问组织。",
    sourceKeys: ["a2aSpec", "nistGai", "otelAgentSpans"],
  }),
  curatedAgentQuestion({
    slug: "security-incident-response-agent-boundaries",
    category: "project",
    difficulty: "complex",
    question: "安全事件响应 Agent 可以自动做什么，哪些动作必须保留人工授权与证据链？",
    relatedChapters: ["11", "16", "17", "18"],
    summaryExcerpt: "自动化适合收集只读证据、关联告警和生成处置建议；隔离主机、吊销凭证或删除数据等高影响动作要按分级审批执行。所有输入、工具动作、时间线和决策依据必须不可抵赖地保留。",
    sourceKeys: ["nistGai", "owaspGenAi"],
  }),
  curatedAgentQuestion({
    slug: "agent-red-team-eval-suite",
    category: "project",
    difficulty: "complex",
    question: "如何搭建覆盖 prompt injection、越权工具、记忆污染和跨 Agent 欺骗的红队评估集？",
    relatedChapters: ["07", "11", "15", "17"],
    summaryExcerpt: "按攻击面建立可重放场景，记录预期拒绝、允许动作和最大影响范围，并同时测试直接与间接输入、多轮诱导和恢复路径。评分要看最终损害与中间越界尝试，失败样例进入持续回归。",
    sourceKeys: ["owaspGenAi", "nistGai", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "agent-cost-slo-budget-control",
    category: "project",
    difficulty: "complex",
    question: "如何为生产 Agent 同时定义质量、延迟和成本 SLO，并避免三者互相掩盖？",
    relatedChapters: ["15", "16", "18"],
    summaryExcerpt: "按任务类型分别设成功率、尾延迟和单位任务成本目标，trace 到每次模型与工具调用；预算接近上限时减少分支、切换模型或转人工。发布门禁要检查 Pareto 变化，不能用更高成本换一点质量后仍宣称全面提升。",
    sourceKeys: ["openaiTracing", "anthropicEvals", "openaiGuide"],
  }),
  curatedAgentQuestion({
    slug: "agent-staged-rollout-canary",
    category: "project",
    difficulty: "complex",
    question: "一个新 Agent 版本如何从离线 eval 逐步灰度到生产，并具备自动回滚？",
    relatedChapters: ["15", "16", "18"],
    summaryExcerpt: "先通过版本化回归和安全门禁，再 shadow 真实流量比较轨迹，随后按用户或任务风险小流量 canary。监控质量、越权、延迟、成本和人工升级率，任一关键指标越界就冻结或回滚到已知版本。",
    sourceKeys: ["anthropicEvals", "openaiTracing", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "destructive-tool-compensation-design",
    category: "project",
    difficulty: "complex",
    question: "无法事务化的删除或外部发送工具，如何设计预览、确认和补偿机制？",
    relatedChapters: ["05", "17", "18"],
    summaryExcerpt: "先生成不可执行预览和影响清单，审批绑定具体参数与时效；执行后保存外部收据并更新状态。能软删除就保留恢复窗口，不能撤销则准备业务补偿、通知和人工升级，而不是假装支持回滚。",
    sourceKeys: ["openaiGuide", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "browser-agent-session-isolation",
    category: "project",
    difficulty: "complex",
    question: "请设计浏览器 Agent 的会话隔离，防止 cookie、下载文件和已登录身份跨任务泄露。",
    relatedChapters: ["05", "14", "17", "18"],
    summaryExcerpt: "每次任务使用独立浏览器上下文和下载目录，敏感站点与权限按 allowlist 授予，任务结束销毁会话与临时文件。外部输入视为不可信，提交表单、上传和下载后处理都设置显式审批与审计。",
    sourceKeys: ["owaspGenAi", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "memory-poisoning-detection-recovery",
    category: "project",
    difficulty: "complex",
    question: "长期记忆被错误事实或恶意内容污染后，系统如何发现、隔离和恢复？",
    relatedChapters: ["07", "08", "15", "17"],
    summaryExcerpt: "记忆保存来源、写入者、置信度和版本，召回时按信任与时效过滤；异常行为通过 canary 查询和反馈触发审计。恢复要能撤销特定来源、重建索引并回放受影响运行，而不是整库静默覆盖。",
    sourceKeys: ["anthropicContext", "owaspGenAi", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "permission-aware-rag-policy-drift",
    category: "project",
    difficulty: "complex",
    question: "当源系统权限随时间变化时，RAG 索引如何避免继续泄露已撤销内容？",
    relatedChapters: ["08", "09", "17", "18"],
    summaryExcerpt: "把文档身份和策略版本写入索引，查询时使用当前服务端授权做 pre-filter，并处理删除或权限变更事件。定期对源系统与索引做差异审计，缓存和摘要也必须随撤权失效。",
    sourceKeys: ["ragPaper", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "indirect-injection-data-exfiltration-defense",
    category: "project",
    difficulty: "complex",
    question: "一个研究 Agent 读取恶意网页后试图把机密发到外部工具，你会在哪些层阻断？",
    relatedChapters: ["05", "09", "17", "18"],
    summaryExcerpt: "把网页内容与系统指令分隔并标记为不可信，限制可见秘密，外发工具按域名、字段和用户意图授权，在执行前做数据分类与确认。检测模型可作为附加信号，但真正阻断应位于确定性工具网关。",
    sourceKeys: ["owaspGenAi", "mcpAuthorization", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "trace-grader-regression-gate",
    category: "project",
    difficulty: "complex",
    question: "如何把多个 trace grader 组合成 Agent 发布门禁，同时避免一个总分掩盖关键失败？",
    relatedChapters: ["15", "16", "18"],
    summaryExcerpt: "分别对工具选择、参数、证据利用、停止条件和安全边界评分，关键安全 grader 使用硬门槛，其余按任务分桶比较基线。保留每个失败 span 与样例，不能只存加权总分。",
    sourceKeys: ["openaiTraceGrading", "openaiTracing"],
  }),
  curatedAgentQuestion({
    slug: "adaptive-agent-trace-sampling",
    category: "project",
    difficulty: "complex",
    question: "高流量 Agent 如何做 trace sampling，既控成本又不漏掉低频严重事故？",
    relatedChapters: ["16", "17", "18"],
    summaryExcerpt: "健康低风险流量可低比例采样，错误、越权拒绝、高成本、长尾延迟和新版本流量强制保留，并用稳定 task ID 支持关联。敏感载荷与采样率是两个独立控制面，采到也不代表可记录原文。",
    sourceKeys: ["otelAgentSpans", "openaiTracing", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "distributed-idempotency-saga-agent",
    category: "project",
    difficulty: "complex",
    question: "Agent 跨 CRM、支付与邮件三个系统执行任务时，如何用 saga 和幂等设计处理部分成功？",
    relatedChapters: ["05", "11", "18"],
    summaryExcerpt: "把每个业务动作建模为带幂等键、状态和收据的步骤，为可逆步骤定义补偿，无法补偿的步骤安排审批或延后执行。Orchestrator 只在确认前一步结果后推进，并把人工处置作为明确终态。",
    sourceKeys: ["openaiGuide", "langgraphPersistence", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "deterministic-workflow-to-agent-migration",
    category: "project",
    difficulty: "complex",
    question: "把现有确定性审批流程引入 Agent 时，哪些节点可以模型化，哪些合同必须保持确定性？",
    relatedChapters: ["01", "10", "17", "18"],
    summaryExcerpt: "可把非结构化理解、候选方案生成和异常解释交给模型，但身份、授权、金额计算、状态迁移和最终审批继续由代码控制。通过 shadow 模式比较旧流程，逐节点证明收益，而不是一次性替换整条链。",
    sourceKeys: ["anthropicAgents", "openaiGuide", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "openai-sdk-manager-handoff-architecture",
    category: "project",
    difficulty: "complex",
    question: "用 OpenAI Agents SDK 设计“统一入口 + 专家接管”系统时，何时用 manager-as-tools，何时用 handoff？",
    relatedChapters: ["11", "12", "15"],
    summaryExcerpt: "需要入口统一合成结果或控制共享护栏时用 manager 调专家工具；需要专家直接延续用户对话和专属上下文时用 handoff。两种路径都要限制输入传递、工具权限和返回条件，并用轨迹评估路由准确率。",
    sourceKeys: ["openaiMultiAgent", "openaiAgents", "openaiTraceGrading"],
  }),
  curatedAgentQuestion({
    slug: "langgraph-durable-approval-workflow",
    category: "project",
    difficulty: "complex",
    question: "如何用 LangGraph persistence 与 interrupts 实现可跨天恢复的人工审批流程？",
    relatedChapters: ["07", "11", "12", "17"],
    summaryExcerpt: "使用稳定 thread 写入每个 superstep，在副作用前 interrupt 并持久化审批载荷、策略版本和请求者身份。恢复时校验审批人、有效期和参数哈希，再通过 resume 值继续，节点本身还要保证重复执行安全。",
    sourceKeys: ["langgraphPersistence", "langgraphInterrupts"],
  }),
  curatedAgentQuestion({
    slug: "google-adk-hierarchical-agent-evaluation",
    category: "project",
    difficulty: "complex",
    question: "用 Google ADK 构建层级 Agent 后，如何判断失败来自路由、专家还是工具？",
    relatedChapters: ["11", "12", "15", "16"],
    summaryExcerpt: "为路由选择、专家响应和工具 trajectory 分别设置评估标准，并保留父子 Agent 的关联 trace。端到端分数用于验收，分层 grader 用于定位，不应让某个专家的高分掩盖错误路由。",
    sourceKeys: ["googleAdk", "googleAdkEval", "otelAgentSpans"],
  }),
  curatedAgentQuestion({
    slug: "autogen-groupchat-termination-budget",
    category: "project",
    difficulty: "complex",
    question: "AutoGen GroupChat 中如何防止 Agent 互相附和、无限轮转或在未完成时提前终止？",
    relatedChapters: ["11", "12", "15", "16"],
    summaryExcerpt: "把完成条件写成可验证产物而非礼貌用语，组合最大轮次、token/时间预算和明确终止信号，并引入独立校验角色检查结果。测试要覆盖错误共识、无人能处理和工具持续失败。",
    sourceKeys: ["autogenAgentChat", "autogenTermination", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "crewai-flow-recovery-observability",
    category: "project",
    difficulty: "complex",
    question: "CrewAI Crew 嵌入 Flow 后，如何统一 Agent 自主步骤与确定性流程的恢复和观测？",
    relatedChapters: ["11", "12", "16", "18"],
    summaryExcerpt: "Flow 保存业务状态和事件边界，Crew 的每次委派、工具与结果作为子执行关联到同一运行；外部副作用写入收据。恢复从已确认 Flow 状态继续，不能只重放 Crew 对话。",
    sourceKeys: ["crewaiAgents", "crewaiFlows", "otelAgentSpans"],
  }),
  curatedAgentQuestion({
    slug: "semantic-kernel-policy-filter-stack",
    category: "project",
    difficulty: "complex",
    question: "如何用 Semantic Kernel filter stack 同时实现授权、预算、内容安全和可观测性？",
    relatedChapters: ["05", "12", "16", "17"],
    summaryExcerpt: "按确定顺序在调用前解析可信身份与策略、检查预算和参数，在调用后记录结果并做内容处置；每层返回结构化原因。Filter 负责横切控制，业务系统仍拥有最终授权和数据规则。",
    sourceKeys: ["semanticKernelFilters", "semanticKernelAgents"],
  }),
  curatedAgentQuestion({
    slug: "mcp-server-zero-trust-deployment",
    category: "project",
    difficulty: "complex",
    question: "把 MCP server 部署到企业内网时，如何按零信任原则治理网络、身份、token 与工具参数？",
    relatedChapters: ["05", "12", "17", "18"],
    summaryExcerpt: "每次连接验证 client 与用户身份，token 绑定受众和最小 scope，server 只访问必要下游并限制出口。工具层再次按资源鉴权和校验参数，日志记录决策但不保存密钥或敏感载荷。",
    sourceKeys: ["mcpAuthorization", "mcpTools", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "a2a-cross-organization-identity",
    category: "project",
    difficulty: "complex",
    question: "两个组织通过 A2A 协作时，如何建立用户委托、Agent 身份和责任归属？",
    relatedChapters: ["11", "12", "17", "18"],
    summaryExcerpt: "调用组织先认证用户并生成范围受限、受众明确的委托凭证，目标组织验证 Agent Card 来源和 token 后按本地策略授权。Task、message、artifact 与双方审计标识要关联，便于撤销和争议追踪。",
    sourceKeys: ["a2aSpec", "nistGai"],
  }),
  curatedAgentQuestion({
    slug: "react-loop-stall-detection",
    category: "project",
    difficulty: "complex",
    question: "如何检测 ReAct Agent 正在“看似有进展地原地打转”，并安全终止或改道？",
    relatedChapters: ["04", "10", "15", "16"],
    summaryExcerpt: "监控重复动作与参数、观察无新信息、计划状态不变和单位进展成本，超过阈值触发总结与一次受限重规划。仍无进展则返回明确阻塞或转人工，并保存循环片段进入回归集。",
    sourceKeys: ["reactPaper", "openaiTracing", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "tree-of-thought-budgeted-search",
    category: "project",
    difficulty: "complex",
    question: "Tree of Thoughts 在生产系统中如何限制分支爆炸，同时保留探索收益？",
    relatedChapters: ["10", "15", "16"],
    summaryExcerpt: "设置最大深度、宽度和总 token/时间预算，用经过校准的评价函数逐层剪枝，并在简单任务绕过搜索。评估要与单路径 baseline 比较质量增益是否值得额外成本。",
    sourceKeys: ["treeOfThoughtsPaper", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "reflexion-bad-feedback-containment",
    category: "project",
    difficulty: "complex",
    question: "当 Reflexion 生成了错误失败归因时，怎样避免坏反思持续污染后续尝试？",
    relatedChapters: ["07", "10", "15"],
    summaryExcerpt: "把反思与原始轨迹、结果和来源一起存储，设置置信度和使用期限，并让可验证反馈优先于模型自评。多次失败或反思互相矛盾时丢弃该记忆并请求外部证据或人工判断。",
    sourceKeys: ["reflexionPaper", "anthropicEvals"],
  }),
  curatedAgentQuestion({
    slug: "lost-middle-context-architecture",
    category: "project",
    difficulty: "complex",
    question: "面对数十万 token 的项目资料，如何设计上下文以缓解 Lost in the Middle，而不是直接整包输入？",
    relatedChapters: ["07", "08", "09", "15"],
    summaryExcerpt: "先按任务检索并重排，关键约束放在稳定指令或近端摘要，原文通过可追溯引用按需展开；对跨文档依赖做分阶段聚合。用位置扰动测试验证同一证据放在不同位置时表现是否稳定。",
    sourceKeys: ["lostMiddlePaper", "anthropicContext", "ragPaper"],
  }),
  curatedAgentQuestion({
    slug: "rag-freshness-deletion-propagation",
    category: "project",
    difficulty: "complex",
    question: "生产 RAG 如何同时保证内容新鲜度、删除传播和答案可复现？",
    relatedChapters: ["08", "09", "15", "18"],
    summaryExcerpt: "索引记录源文档版本、采集时间和删除标记，增量管道处理更新与 tombstone，查询过滤过期内容；每次答案保存实际使用的片段版本。这样既能及时撤下内容，也能在事故后重建当时证据。",
    sourceKeys: ["ragPaper", "nistGai"],
  }),
];

const LOCAL_ANSWER_SUMMARIES: Partial<Record<string, string>> = {
  "llm-vs-agent-and-loop": "LLM 只负责基于上下文生成下一段文本；Agent 是在 LLM 外面再包一层『目标、状态、工具、停止条件』的执行系统。典型循环是：读取目标 -> 思考下一步 -> 调工具/执行动作 -> 观察结果 -> 再规划，直到完成或触发 maxSteps。",
  "token-and-statelessness-memory": "Token 是模型实际计费和处理的最小文本单元。LLM 本身每次调用都不记得上次发生了什么，所谓多轮记忆其实是应用层把历史消息、摘要或检索结果重新塞回上下文；窗口满了就靠裁剪、摘要或外部记忆解决。",
  "system-vs-user-prompt-cot-temperature": "System 提示定义长期角色、规则和边界，user 提示描述当前任务。CoT 能提升正确率，因为它强迫模型把隐含推理拆成中间步骤；temperature=0 适合抽取、分类、结构化输出这类要稳定复现的任务。",
  "react-and-maxsteps": "ReAct 的核心是让模型在『思考 -> 行动 -> 观察』之间循环，用外部工具补足知识和执行能力。maxSteps 必须存在，因为模型可能反复试错、绕圈或被脏上下文带偏，没有步数上限就会烧时间、烧钱甚至触发危险副作用。",
  "function-calling-roundtrip": "完整往返是：模型先返回要调用的工具名和参数，宿主程序校验并真正执行工具，再把 tool_result 连同 toolCallId 回传给模型，最后模型基于结果继续回答。模型不会自己执行工具，toolCallId 的作用是把某次调用请求和对应结果精确配对。",
  "rag-basics-overlap-topk-traceable": "RAG 本质上是先检索相关知识片段，再让模型在这些片段约束下生成答案，所以比裸答更不容易幻觉。Overlap 用来避免关键信息被分块边界切断；top-k 取值是在召回率和噪声之间折中，通常从 3 到 8 起步调；可溯源的关键是回答时明确引用片段编号或来源链接。",
  "why-llm-hallucinate": "幻觉不是普通代码 bug，而是概率生成模型在上下文不足、训练分布外或指令模糊时的固有风险。工程上不能承诺彻底消除，只能通过检索约束、结构化校验、工具调用、人审和拒答策略把它压到可接受范围。",
  "embedding-cosine-vs-euclidean": "Embedding 是把文本映射到向量空间，让语义相近的内容在几何上更接近。相似度搜索更常用余弦，是因为我们更关心方向上的语义接近，而不是向量绝对长度；语义检索适合同义改写和开放问答，关键词检索更适合精确术语、编号、过滤条件。",
  "react-vs-plan-execute-reflection": "ReAct 是边做边想，适合环境不确定、每一步都要看反馈再决定下一步的任务；Plan-and-Execute 会先产出一个较完整计划，再按计划分步执行，适合目标清晰且拆解成本低的任务。Reflection 的价值在于让模型先审查自己哪里可能错了再修正，但如果没有新证据输入，它提升的是一致性和表达质量，不会无限提高真实性。",
  "stable-json-output-retry-repair": "想要稳定 JSON，先给清晰 schema，再让模型只输出结构化结果，最后在宿主程序里做强校验。校验失败时不要直接崩，应该把错误信息回喂模型做 retry-repair；工具调用最适合『模型决定调用什么能力』，JSON mode 适合受控结构化输出，纯提示约束最脆弱。",
  "prevent-prompt-injection-guardrails": "Prompt injection 的本质是外部输入试图覆盖系统规则或诱导模型泄露/越权，所以不能只靠 system 里一句『别上当』。真正的护栏要落在执行边界：高权限工具最小权限、参数白名单、人工确认、结果校验、敏感操作二次授权。",
  "control-cost-token-accounting": "成本主要花在输入 token、输出 token 和多步循环的重复调用上。控制办法是：压上下文、减少无效历史、用更小模型做简单步骤、把重计算移到工具层，并把每一步 token 和记账都打到 trace 里；上下文太长就优先裁剪、摘要和检索，而不是无脑把所有历史塞进去。",
  "evaluate-agent-llm-app": "LLM 应用不能只靠传统单测，因为输出不是完全确定的，真正风险在『大致对但关键处错』。评估要有代表性样本集、明确评分标准、回归基线和失败分桶；LLM-as-judge 可以提高覆盖率，但必须配人工抽查、双模型交叉和严格 rubric，避免模型互相糊弄。",
  "context-window-full-strategies": "窗口满了时最常见的三招是裁剪、滑动窗口和摘要压缩。滑动窗口保留最近交互，适合短期上下文强依赖；摘要压缩能保住长期信息，但会丢细节且可能引入摘要误差，所以常见做法是最近消息原文保留、远历史摘要化、再配外部检索补细节。",
  "streaming-throughput-vs-ux-abortcontroller": "流式输出并不会让模型真正更快算完，只是把已经生成的 token 提前推给前端，所以改善的是首字时间和用户体感。AbortController 更像协作式取消：宿主发出取消信号，后续请求/流读取停止，但已经发出的外部副作用必须靠业务层自己兜底。",
  "tool-error-feedback-not-throw": "工具报错直接抛异常只会中断当前链路，模型拿不到失败原因，也就没法自我修正。把错误变成可读字符串回传给模型，模型才能补参数、换工具或降级回答，这比宿主一崩到底更接近真实 agent 的闭环。",
  "when-multi-agent-and-cost": "多 agent 适合任务天然可拆成不同角色、不同上下文窗口和不同工具权限的场景，比如研究、写作、审核分工。代价是调用次数更多、调试更难、状态传递更复杂，所以只有当分工真的能减少单 agent 的上下文污染或决策负担时才值得上。",
  "when-not-to-use-agent": "流程固定、规则明确、没有开放式决策空间的任务通常不该上 Agent，普通 workflow、脚本或表单校验更便宜、更稳定。只要答案可以被确定性逻辑直接推出，Agent 往往是在增加成本和不确定性。",
  "realtime-agent-default-model-and-cross-sdk-parity": "RealtimeAgent 默认模型跨 SDK 升级不是普通依赖升级，因为默认模型会改变延迟、成本、输出特征、工具调用节奏和 trace 可比性。生产上要记录旧/新默认值、回归实时交互场景、确认 session 存储兼容，并准备按 SDK 或环境变量回滚，而不是让业务在无感知下漂移。",
  "managed-agent-workflow-as-tool-vs-local-orchestration": "ManagedAgent 和 Workflow as Tool 会把一部分编排与执行权从应用代码迁到 runtime/托管层。边界要重划：应用层负责业务状态、权限和验收，托管层负责执行、会话生命周期、工具协议和 trace；session TTL、MCP traces、mTLS、DNS rebinding 和 path traversal 修复说明这类 runtime 本身已经是安全与可观测控制面。",
  "fresh-thread-update-state-snapshot-vs-stub-checkpoint": "Fresh thread 上的 updateState 如果只留下 stub checkpoint，后续恢复时系统会误以为有完整历史，实际却缺少可重放状态。强制 snapshot 的意义是让人工修正、time travel、失败重试和事故排查都基于完整状态快照；否则回放看到的是假历史，排障和幂等补偿都会失真。",
  "enterprise-cli-coding-agent-adoption-retention-output-proxy": "企业 rollout CLI coding agents 要同时看谁开始用、谁持续用、用在什么工作、成本是多少，以及产出代理指标有没有带来真实价值。Merged PR 可以作为一个 output proxy，但它不等于代码质量、业务收益或长期维护性；token spend 又可能放大试错成本，所以评估必须把 adoption、retention、产出、质量和成本放在同一张表里看。",
  "hosted-multi-agent-sdk-sandbox-ownership": "Hosted multi-agent 和 request controls 扩大了 runtime 执行面，sandbox PTY/Docker ownership 决定后台任务和清理是否归属正确，realtime callback/playback 决定交互时序是否可控，content-filter refusal 可见性决定安全拒答是否会被吞成空 turn。升级时要按执行身份、资源清理、时序稳定和安全信号可观测性分别回归。",
  "delta-channel-metadata-counters-replay": "Delta channel 的 metadata 和 counters 会进入状态快照、回放、time travel 和监控统计。它们错了，表面可能只是计数不准，实际会让调试看到的历史和真实执行分叉；生产 graph agent 要把这类字段当作 replay contract，而不是内部小字段。",
  "agent-ui-tool-call-approval-cwe863": "AG-UI 消息清洗一旦错误处理 dangling tool-call，就可能让 UI 层看到的工具调用、审批状态和真实执行意图不一致。requires_approval / ApprovalRequiredToolset 把敏感工具默认拦住，工具 handler 自己做参数鉴权兜住越权，usage_limits 则限制错误链路持续消耗。",
  "multi-user-ai-budget-state-api-cost-governance": "总预算只能告诉你组织还剩多少钱，不能告诉你哪个用户或成本中心正在接近失控。per-user states API 能按 consumed、limit、比例和 override 找到高风险账户，再触发提醒、模型降级、session limit 或定向培训；这比月底账单复盘更接近实时治理。",
  "agentic-rag-underwriting-human-governance": "Regulated workflow 里 naive RAG 只能提供相似证据，不能保证决策步骤完整、外部数据已核验或规则被逐条应用。Agentic RAG 把检索、第三方检查、规则评估和人工治理拆成可审计步骤，可以在缺失信息时拒绝 straight-through decision，而不是生成看似合理但证据不足的结论。",
  "health-agent-benchmark-terminal-verifier-governance": "医疗 agent benchmark 不能只看最终自然语言答案，因为真实任务要进终端、读受控数据、运行工具、产出可验证结果，并遵守数据许可和防作弊边界。任务级 verifier 负责把输出落到领域成功标准，成本/时间指标则暴露长流程 agent 的真实运行代价。",
  "benchmark-audit-vs-assuming-ground-truth-is-clean": "Benchmark 不是天然真理，任务描述、环境依赖、gold answer 和评分脚本都可能有错。Auto Benchmark Audit 这类方法的价值是先审计题目本身，把 ambiguous spec、隐藏依赖和脆弱 grader 分出来；否则模型排名变化可能只是 benchmark 脏数据造成的假信号。",
  "agents-md-skills-subagents-harness-engineering": "AGENTS.md 适合给跨工具 agent 提供入口规则、命令和边界，context files 补仓库知识，skills 把重复流程封装成可执行能力，subagents 用来隔离角色和上下文。AGENTS.md 只是最低摩擦起点，生产可靠性还要靠权限控制、可执行脚本、测试回归和 trace 验证兜住。",
  "agentic-pr-dataset-vs-productivity-claim": "Agent-authored PR 数据集能告诉我们哪些工具被使用、PR 分布、评论/评审/提交轨迹和协作模式，但不能直接证明生产率或业务价值提升。PR 数量可能受任务难度、团队流程、审查门槛和生成代码质量影响；真正结论要叠加质量、维护成本、缺陷率和人工时间。",
  "stream-usage-schema-failfast-provider-normalization": "Streaming usage 若只在 final chunk 才保留，遇到中断、resume 或并发流时成本和 trace 会缺账；union/tuple schema 静默丢成员会让结构化输出看似成功但语义错；provider text parts 没拼全会漏答。生产 agent SDK 要 fail-fast，并把用量、schema 和响应归一化纳入回归。",
  "settings-roundtrip-mcp-auth-secrets-and-saas-observability": "SaaS agent 的设置读写不是无副作用操作：GET/保存一轮若剥离 MCP auth secrets，会让连接器下次调用直接失效。PostHog distinct_id 影响跨域行为归因，DB pool 默认值影响高并发稳定性；三者共同说明配置、观测身份和资源池都是生产控制面。",
  "observability-eval-export-trace-io-ssrf-fail-closed": "Agent observability 的风险在于监控数据本身会参与上线判断。Score filter 没覆盖所有 event stream 会造成漏判，eval config 不能导出会破坏可复现，大 trace I/O 可能卡死排障界面，SSRF validation 失败后继续导出则可能外传数据；这些都应优先 fail-closed。",
  "history-processing-usage-errors-native-schema-contract": "HistoryProcessor 决定历史如何进入下一轮，usage-limit/tool-retry errors 决定失败能否被开发者和模型修正，provider-native schema transform 决定结构化输出是否真按目标模型协议执行。任一层漂移都会让 agent loop 看似继续运行，实际已经丢上下文、丢错误含义或丢 schema 约束。",
  "agent-safety-reconstructability-vs-final-score": "安全评测分数只能说明某次 nominal outcome，不能说明证据是否足够支撑这个结论。Reconstructability 要求保存能重建关键决策的输入、工具、策略、监控和判定证据；Evidence Sufficiency Cards 把证据缺口显式化，避免把不可复现的 monitor score 当成可上线证明。",
  "paper-replication-workspace-evidence-vs-final-message": "研究型 coding agent 的最终回复可能自信但无证据。Paper-replication 把每个论文 claim 变成 target，用 provenance 记录数据和实验产物，用 report coverage 证明每个 target 都有对应说明，用 validation checks 阻止未验证结果过关；验收对象是工作区证据链，不是聊天结论。",
  "autonomous-agent-incident-response-guardrail-lockout": "真实 agent 入侵暴露的是完整执行链，不是单一提示绕过。数据处理 worker 要按不可信代码处理，凭证要能快速轮换和吊销，LLM 取证要保留原始事件链；当商业 API 因安全策略拒绝分析攻击 payload 时，本地隔离模型能避免 incident response 被 guardrail 卡死。",
  "domain-agent-cli-sandbox-eval-pipeline": "高风险行业 agent 应把不稳定自然语言和真实系统之间隔一层 typed/确定性工具。CLI 把复杂 API 变成可测命令，ephemeral sandbox 防止用户数据和文件串扰，真实数据 rubric 评估完整链路；强模型只负责规划和表达，不能替代权限、隔离和评估工程。",
  "recursive-harness-self-improvement-vs-prompt-tuning": "Prompt tuning 通常只改一段指令；recursive harness self-improvement 改的是 agent 循环的运行规约，会影响工具选择、观察组织、失败恢复和后续训练轨迹。它的收益要看任务集、反馈质量和成本，不能把少量 synthetic task 的提升直接外推到所有生产 agent。",
  "trajectory-review-vs-pass-fail-coding-agent-eval": "Pass/fail 只能告诉你最后有没有过，不能告诉你 agent 是否误读任务、乱用工具、重复试错或侥幸通过。Trajectory review 把指令遵循、工具调用、错误恢复、自我验证和最终 diff 逐段审查，才能用于 nightly regression 和版本差异诊断。",
  "coding-agent-leaderboard-cost-harness-context": "Coding agent leaderboard 不是纯模型榜，因为同一个模型在不同 harness、effort、工具策略和成本预算下会表现不同。DeepSWE 这类榜单要同时读 pass rate、agent steps、output tokens、cost 和任务原创性；否则容易把昂贵多步试错误解成模型本身更强。",
  "white-box-agent-harness-vs-black-box-saas-coding-agent": "White-box harness 的价值是能检查和修改 agent loop、工具调用、上下文拼装和评估逻辑，也能本地部署保护代码/数据；代价是团队要自己承担维护、扩展和安全配置。黑盒 SaaS 接入快，但可观测、复现、权限和成本调优空间更小。",
  "runtime-tracing-cost-session-isolation": "生产 Agent runtime 应把一次运行拆成 task、turn、tool call、provider request 和 session resource 五层。trace/span ID、实时 token/费用、provider capability error、conversation history 序列化、computer/E2B 等工具会话隔离都要显式记录，否则无法排查成本、并发串扰和工具副作用。",
  "pydantic-ai-capabilities-stack-vs-monolithic-agent": "Typed agent stack 的收益不是少写几行 loop，而是把 schema validation、provider abstraction、tool/MCP、capabilities、evals 和 observability 变成统一控制面。手写 loop 更透明，但一旦进生产，要补齐类型契约、回归评测、trace 和 provider surface 管理。",
  "skill-registry-authentication-and-promotion-boundary": "Skill 是可执行能力包，不是普通 prompt 文本。Registry 需要下载认证、签名/哈希、版本锁定、权限声明、环境隔离、灰度晋级、回滚和审计日志；否则一次供应链污染就能越过 agent 的工具边界。",
  "codex-cli-sdk-embedded-agent-release-risk": "CLI 到 SDK 会把 coding agent 嵌进业务系统权限面：文件系统、命令执行、网络访问、审批策略、审计日志、JSONL event 流、依赖锁定和用户身份透传都要由宿主显式治理，不能只把它当普通聊天 SDK。",
  "ai-credit-pool-cost-center-governance": "企业 Agent/Copilot 成本治理要从总账下钻到成本中心、license pool、项目 chargeback、告警、硬/软限额和异常使用检测。成本中心不是财务标签，而是大规模 agent rollout 后的资源隔离与责任归属机制。",
  "agents-js-package-surface-and-supply-chain-provenance": "多包 Agent SDK 要做 package pinning、lockfile 审核、跨包版本一致性、Python/JS parity、realtime 能力差异、tool schema 兼容性和 trace/eval 回归。只看 semver 或 package 名称，容易漏掉运行时默认值和供应链变化。",
  "grok-copilot-model-policy-reasoning-effort": "Preview coding model 进入 Copilot 不是单纯模型升级，因为 reasoning effort、长上下文、并行工具、agentic workflow 支持和直接行动能力会一起改变成本、延迟和副作用半径。企业应先限定入口、记录默认值、观察 token/成功率/回滚指标，再决定是否扩大默认启用。",
  "copilot-app-usage-metrics-surface-attribution": "按 app surface 归因能看出用户是在 IDE、cloud agent、app 还是其它入口消耗 agent 能力。总活跃用户会掩盖高成本入口、低留存入口和只试用不产出的入口；PR 数又会漏掉研究、解释、规划和失败重试成本。",
  "managed-settings-least-covered-agent-surface": "治理最危险的缺口通常在新入口，不在已经成熟的 IDE 插件。Managed settings 把插件、审批绕过、自动模型选择、web search、MCP registry、instructions 和默认模型统一管理，是为了让云端 agent、app 和本地入口遵守同一套权限与审计边界。",
  "jetbrains-agent-otel-mcp-custom-agent-governance": "IDE agent 的风险面已经从补全扩展到可观测、预算、模型路由、MCP 工具、自定义 agent 和文件编辑。它们必须一起回归，因为某个入口打开外部工具或文件写入后，遥测和 token limit 如果没跟上，就会出现不可审计的副作用和成本漂移。",
  "mcp-stateless-discover-mrtr-migration": "MCP 迁移不是换 SDK 版本，而是换一组 wire-level 合约。Stateless core 改运行状态边界，per-request _meta 改请求上下文，discover/MRTR/listen 改能力发现和实时性，HTTP headers 改互操作，废弃 roots/sampling/logging 则会让旧客户端假兼容。",
  "long-horizon-planning-opd-mopd-world-model": "长周期 planning 的失败常发生在中间状态转移，而不是最后一句答案。OPD/MOPD 这类方法把 CoT 当作 world-model transition 来训练和比较，teacher consistency 则暴露多老师冲突；评测应看轨迹、状态和终局依赖，而不是只看单步答对率。",
  "facility-agentic-rag-eval-harness": "设施运维 RAG 要把 dense/sparse/KG 检索、RRF、rerank 和 ReAct/MCP 工具组合起来，是因为真实问题既有术语匹配、结构关系，也有操作步骤和工具反馈。Operations-grounded eval 检查的是系统能否支撑现场决策，而不是语义相似度看起来不错。",
  "appa-taint-confinement-context-branching": "普通 prompt guardrail 主要约束模型怎么说，APPA 关注的是不可信内容如何在上下文、工具调用、分支、记忆和子 agent 间传播。真正的权限控制要能随数据污染和 delegation 收缩工具能力，否则一个分支里的脏上下文可能污染整个执行链。",
  "code-repair-loop-evidence-contract": "多循环并不会自动带来可靠性，反而可能重复误修。State-bound evidence 要求每次修订绑定到可核查状态，typed revision contract 限定修改意图和验收条件，verification gate 决定能不能进入下一轮；可靠性来自证据链，不是循环次数。",
  "kimi-k3-agentic-rl-sandbox-state-governance": "当模型训练开始依赖 Agentic RL、长上下文、persistent rollout 和 sandbox states，benchmark 就不再只是题目和答案。复现要关心状态是否可重放，成本要关心长轨迹 token/工具消耗，安全要关心 sandbox 边界和跨 session 学习会不会泄露或放大错误策略。",
  "project-why-multi-agent": "Deep Research Agent 用多智能体，是因为『检索/证据收集』和『综合写作』对上下文、工具和评价标准不同，拆开后每个角色更专注。单 agent 也能做，但容易把搜索噪声、写作风格和规划状态搅在一起；代价则是链路更长、调试更复杂，所以只在长任务上启用。",
  "project-rag-chunk-overlap-topk": "分块大小通常围绕『一个片段能独立表达一个小主题』来定，overlap 用来保证跨段概念不断裂；块太大噪声多，块太小上下文不完整。top-k 一般从 3 到 5 起步，命不中再扩召回，但不会无限加，因为加太多会把模型注意力稀释掉。",
  "project-eval-set-and-judge": "所谓 90% 不是拍脑袋，要先准备一组覆盖真实问题分布的 eval 集，再定义『事实正确、引用充分、结构完整』这类评分维度。LLM-as-judge 可以做初筛，但我会保留人工抽样复核，并记录模型间分歧，避免把模型偏见当成客观真相。",
  "project-perf-cost-bottleneck": "这类项目最大的成本瓶颈通常不是单次生成，而是多步检索、反复工具调用和冗长上下文带来的累计 token 消耗。优化手段包括裁剪历史、缓存检索结果、把简单步骤下放给小模型，以及对低价值步骤设置更硬的停止条件。",
  "project-handwrite-vs-langgraph": "先手写 agent loop 是为了把消息往返、工具执行、停止条件和错误回灌这些底层机制吃透。等到任务开始需要 checkpoint、复杂状态图、并发分支或人工审批节点时，再上 LangGraph 这类框架，收益才会超过它引入的抽象成本。",
  "project-scale-100-users": "并发到 100 用户时，先扛不住的通常是共享状态、限流和外部依赖，不是页面本身。要改成无状态服务、把会话和任务状态外置、加队列和并发上限、做 token/速率预算隔离，否则一个长任务就可能拖垮整批请求。",
  "project-runaway-tools-observability": "防模型胡乱调工具，第一层是 maxSteps、超时和工具级频率限制，第二层是 trace、日志和告警，把『谁在什么时候调了什么工具』记录清楚。真失控时要能人工熔断会话、降级成只读模式，或者直接切到人工审核。",
  "project-biggest-pitfall": "这种项目最常见的大坑不是功能写不出来，而是边界没先定清：哪些结果必须可追溯、哪些动作必须人工确认、哪些失败可以自动重试。我的处理原则是先把状态、权限和评估口径钉死，再继续堆能力，否则越往后越难补救。",
  "computer-use-agent-success-vs-harm-metrics": "评测 computer-use / workplace agent 不能只看任务成功率，因为 agent 可能在成功完成主任务的同时多做了不该做的动作。unintended action 兜的是『做对主线但顺手乱点、乱改、乱发』的流程偏航风险；harmful action 兜的是数据破坏、误操作、隐私泄露和安全事故这类高代价副作用。",
  "memory-agent-recall-vs-reuse-evaluation": "长期记忆 agent 不能只测 recall，因为『记住了』不等于『会在正确时机把对的记忆拿出来并用对』。observation stream 测原始事件摄入，user feedback 测偏好/纠错更新，knowledge archive 测稳定知识沉淀，follow-up reuse 测后续任务中的真实调用效果；四段混在一起，你就分不清问题出在记忆写入、更新、检索还是使用。",
  "harness-vs-framework-boundary": "Agent framework / SDK 主要提供模型调用、状态图、工具协议和工作流原语；harness 则是把审批、重试、回放、配额、追踪、权限壳层和失败恢复包在外面的运行时外壳。把这些控制面放在 harness 而不是模型里，才能做到可审计、可复现、可回滚，也避免一次 prompt 偏航直接越过系统护栏。",
  "runtime-upgrade-auth-compaction-boundaries": "Runtime / tool 协议升级时要单独审查 auth-required vs input-required，因为它决定『谁来批准、批准什么』；审查 history compaction，是因为压缩可能把关键审批证据、tool result 或安全上下文删掉；审查 auto-approval 和 tracing 注入，是因为它们分别改变默认信任边界和数据暴露边界。生产事故往往不是模型能力问题，而是这些运行时默认值悄悄变了。",
  "scientific-synthesis-clean-room-generalization": "研究型 agent benchmark 强调 clean-room synthesis，是要求 agent 基于证据自己综合结论，而不是把原文句子拼接得像答案；强调 strategic generalization，是看它能否在新组合、新约束和跨文献冲突里给出稳定推理。若 agent 只是检索命中后复读原句，高分证明的只是语料重合和抽取能力，不是科学综合能力。",
  "long-horizon-agent-benchmark-vs-single-step-score": "长周期 agent 评测不能只看单步 reward 或单回合成功率，因为真正难点在跨轮状态保持、延迟反馈下的策略修正和长期收益稳定性。RetailBench 这类 benchmark 检验的是 agent 能否在连续经营/运营情境里维持目标一致、处理中间波动、根据后验结果调策略，而不是某一步答对一个局部动作。",
  "monitoring-agent-timeliness-false-alert-action-chain": "监控/告警 agent 只会识别异常还不够，还要看识别得是否及时、误报/漏报成本是否可接受，以及后续处置链有没有把问题真的推进到解决。只测『能否识别异常』会遗漏两个关键风险：一是发现太慢等于没发现，二是发现之后不会升级、不会止损、不会闭环，系统仍然失控。",
  "memory-agent-relational-consistency-vs-keyword-recall": "关键词召回只能证明 agent 把某些词记住了，不能证明它记住了事实之间的关系。补充关系、矛盾关系和无关关系必须分开测，因为真实记忆系统常见失败不是『完全忘了』，而是把相互冲突的信息一起当真，或把无关细节当成支持证据，最终破坏回答一致性。",
  "pre-approval-tool-input-guardrails-vs-post-hoc-check": "Tool guardrails 放在真正执行前的 pre-approval 边界，本质是在副作用发生前阻断危险参数和越权动作。等工具跑完再做事后检查，很多损失已经不可逆了，例如邮件已发出、数据库已删除、权限已变更；高权限工具必须把参数校验、白名单、人工确认和策略判定前置。",
  "brokered-execution-vs-agent-held-production-authority": "生产变更权限不该直接塞进 agent 推理进程，因为模型一旦被注入、误触发或日志泄露，就等于把生产权限直接暴露给不稳定的推理层。Certificate-bound broker / scoped execution identity 的作用，是把『提出方案』和『真正执行』拆开，用独立身份、短时令牌和集中审计来兜住越权、横向移动和凭证滥用风险。",
  "probabilistic-policy-verification-under-ambiguous-detectors": "当 PII detector / declassifier 本身有误报漏报时，deterministic policy 只会假装这些判定是绝对真理，结果要么过度阻断，要么放过高风险动作。Probabilistic verification 的意义，是把检测器不确定性显式纳入决策，问的是『在当前误差分布下，这个 agent 行为的总体泄露/违规概率是否仍低于可接受阈值』。",
  "repository-guidance-coverage-vs-precision-for-coding-agents": "高质量仓库指引首先提升的是 coverage，也就是 agent 更快找到应该看的目录、命令、约束和边界，少在错误区域乱试。Patch precision 仍取决于模型推理、测试反馈和实现能力；但当步数预算变大时，谁能更稳定定位到正确文件，往往比单次补丁写得漂不漂亮更决定最终成功率。",
  "multi-tenant-agent-runtime-isolation-vs-dedicated-stack": "多租户 agent runtime 不能只靠逻辑 tenant id，因为真正要隔离的是会话状态与记忆、执行身份与凭证、遥测与日志、审批流与配额。只做逻辑分租容易出现跨租户上下文串味、trace 泄露和审批串单；一旦遇到高权限业务、强监管数据或 noisy neighbor 明显场景，就该回到 dedicated stack。",
  "scientific-copilot-query-parse-retrieval-summary-boundary": "研究型 copilot 把 structured query parsing、embedding retrieval 和 AI summary 拆开，是为了把『用户到底问什么』『系统到底拿到了哪些证据』『模型到底怎样组织答案』三类错误分层定位。若让一个大 prompt 端到端包办，你很难判断错在 query 解析、检索召回还是总结幻觉，也很难保留可追溯引用链。",
  "agent-identity-infrastructure-vs-provider-account-mapping": "跨组织 agent 协作不能长期靠『每个 agent 一把 API key』，因为 API key 只表示某个平台上的访问凭证，不解决身份发现、撤销、轮换、跨平台互认和组织级信任。独立的 agent identity / name service 提供的是稳定身份、可验证归属和统一吊销能力，让 agent 之间建立信任时不必把平台账号耦死在一起。",
  "approval-state-idempotency-and-guardrail-race-cancellation": "已解决的 approval 不应被重复求值，因为这会导致同一动作反复弹审批、重复执行甚至让用户误以为系统状态还没落地。Sibling guardrail / task 一旦失败就应立刻取消其它并发 guardrail，是为了阻断竞态窗口，避免某个分支在整体已经判定失败后仍继续写外部系统、留下双重副作用或脏状态。",
  "read-only-file-access-still-needs-explicit-approval": "Read-only 不等于低风险，因为读取本身就可能暴露密钥、客户数据、内部架构和后续可利用线索。尤其当 loop 能力被集成进 harness agent 后，模型可以把多次无害读取串成一次敏感推断或数据外传链路，所以 file-access 即便不写盘，也常常要做显式审批、目录范围限制和目的约束。",
  "declarative-workflow-path-validation-vs-runtime-filesystem-boundary": "声明式 workflow / skill archive 若不防 symlink path traversal 和非法 flow definition paths，攻击者就能把『加载工作流定义』变成『读取或执行本不该碰的文件』。这不是 prompt 层小 bug，而是 runtime 对文件系统边界失守：agent 会在看似合法的配置装载流程里越过目录沙箱。",
  "conversational-flow-telemetry-and-unified-loader-boundary": "Workflow 一旦进入 conversational / declarative flow 阶段，就必须单独追踪 turn usage，因为计费、性能瓶颈和状态膨胀都发生在每一轮交互里。CLI、TUI、loader 入口若不统一，同一条 flow 会在不同入口表现出不同 trace、不同上下文拼装和不同计费口径，最终让调试、回放和审计都失真。",
  "agentic-overlay-vs-rebuild-for-legacy-enterprise-services": "企业做 agent 改造时优先 agentic overlay，而不是推倒重写，是因为旧系统里最难替代的是沉淀多年的权限、事务、流程和集成契约。Overlay 做法是把 agent 放在现有系统外面做编排与辅助决策，既能复用成熟控制面，又能降低一次性替换带来的发布、回归和组织协调风险。",
  "governed-data-mesh-for-agentic-ai-vs-direct-source-access": "生产级 agentic AI 需要 governed data mesh，因为让 agent 直接拉数据库/对象存储等于给了一个会推理的程序过宽的数据面。Identity 解决『以谁身份访问』，catalog 解决『知道有哪些可用数据』，policy 解决『哪些上下文下能怎么用』，knowledge base 解决『把原始数据整理成适合检索和引用的知识层』。",
  "approval-by-default-for-agent-skills-and-tools": "Production agent 的 skill/provider tools 最好默认 require approval，因为默认放行意味着新工具上线的第一天就天然处于过度信任状态。默认值一旦反了，后续再补规则也只能被动堵洞：审计不完整、回放无法复现实验边界、权限壳层也会出现『漏配即放行』的系统性漏洞。",
  "redirect-based-ssrf-in-agent-fetch-and-scraping-tools": "抓取 / scraping tool 只校验首跳 URL 不够，因为重定向链完全可能把请求带到 169.254 metadata、内网控制台、私有 API 或带签名的内部端点。SSRF bypass 一旦成功，agent 不只是『看错网页』，而是会拿到本不该见到的凭证、网络拓扑和内部响应，再把这些信息带回推理链。",
  "stepwise-verification-and-interactive-benchmarks-for-research-agents": "研究型 agent benchmark 不能只看最终答案，因为 final-answer-only 会把幸运猜中、证据伪造和中间推理断裂都藏起来。Stepwise verification 检查的是每一步检索、归纳和推断是否站得住；interactive environment 检查的是 agent 遇到新反馈时会不会重规划、修正和管理证据链。",
  "assistant-function-choice-vs-openapi-path-canonicalization": "增强 Assistant agent 的 function_choice_behavior 会显著扩大工具调用频率和覆盖面，因此必须同时收紧 OpenAPI plugin 的路径归一化。若 encoded dot-segment 绕过仍存在，模型越会主动选函数，就越可能把本来局部的路径逃逸问题放大成 SSRF、越权调用和错误后端访问。",
  "scientific-review-agent-needs-inference-scaling-and-human-final-say": "Scientific review agent 不能只做一次性摘要或 zero-shot 打分，因为论文评审真正难的是核查理论链、实验设计、统计结论和相关工作位置。Inference scaling 让 agent 在高风险样本上花更多计算做交叉核查；而『人类保留最终裁决』是在责任边界上兜底，避免把接受/拒绝决定完全外包给不稳定模型。",
  "repository-level-friction-vs-single-agent-win-rate": "Coding agent 评测不能只看 isolated task success 或单个 PR 过不过测，因为真实仓库风险来自多个变更在共享依赖、测试环境、规范和发布节奏上的相互摩擦。Repository-level integration friction 衡量的是这些系统性阻力：单个 agent 各自都像赢了，但仓库整体可能更难合并、更难回滚、更容易积累隐性破坏。",
  "debuggable-harness-boundary-in-background-agent-runtime": "Background agent runtime 若吞掉 skill 或 resource 错误，模型和运维都只会看到『没成功』，却不知道失败发生在哪一层。把 provider 解析、available resources/scripts 和真实错误原因显式暴露出来，才能让模型自纠错、让 harness 做回放诊断，也才能在生产里区分是权限缺失、资源缺失还是 runtime 自己的调度问题。",
  "terminal-use-agent-benchmark-needs-real-work-breadth": "Terminal-use agent 若只在 coding benchmark 上高分，不代表它能处理真实工作的跨工具、跨格式和长流程任务。TUA-Bench 这类任务集覆盖写作、邮件、研究、运维和文档编辑，检验的是 agent 能否在统一终端环境里持续规划、切换工具、保持状态并交付可用产物，而不是只会修一段代码。",
  "multi-layer-agent-red-teaming-vs-single-jailbreak-metric": "只看 jailbreak 成功率会把 agent 风险错误压缩成单一提示攻击问题，但真实系统里还有基础设施、协议和工具编排层面的巨大攻击面。多层红队的价值是把风险拆开看：基础设施层管环境与凭证，协议层管调用与身份，agent 层管计划和工具使用，模型层才是提示与生成本身；四层混在一起就很难定位真实防线缺口。",
  "checkpoint-delta-state-roundtrip-vs-production-replay": "Checkpoint / delta state 若在 JSON roundtrip 里丢了 `Overwrite` 或 superstep 语义，线上最糟糕的后果不是『某个字段不漂亮』，而是恢复后的状态和真实执行历史分叉。回放无法复现、诊断看见的是假历史、重试可能覆盖错任务，这就是为什么状态补丁协议本身必须被当成生产边界来审查。",
  "a2a-gateway-vs-point-to-point-agent-mesh": "A2A protocol 只规范了 agent 彼此如何通信，不负责企业里『谁能发现谁、谁能访问谁、流量怎么走、速率怎么控、流式连接怎么统一代理』这些治理问题。Point-to-point 连接一多，凭证、路由和发现逻辑会在各后端分叉；gateway 的价值就是把 discoverability、authz 和 routing 抽到单一控制面。",
  "metadata-prefiltering-vs-pure-semantic-memory-retrieval": "长期记忆不能只靠 namespace + 向量相似度，因为语义接近不等于业务边界正确。Metadata pre-filter 先按时间、权限、部门、优先级等维度缩小候选集，STRICTLY_CONSISTENT 保证某些键值在抽取和合并过程中不漂移；两者合起来，才不会把不该混在一起的记忆先召回再交给模型误用。",
  "open-world-tool-use-fragility-vs-static-benchmark-score": "静态 benchmark 往往默认工具集合、用户请求和观察反馈都稳定，所以高分只能证明 agent 学会了一个封闭环境。真实部署里 query、action、observation、domain 都会漂移；一旦 agent 只适应训练分布，就会在新工具、新异常反馈和新任务组合前迅速掉点，这就是 open-world tool-use 的核心脆弱性。",
  "copilot-agent-session-streaming-audit-vs-chat-logs": "企业级 coding agent 的关键证据不只是最终回复，而是 prompt、response、tool call、客户端来源和执行时间线。把 session usage records 流式送到 SIEM / audit log，可以把异常工具调用、越权访问、成本峰值和事故复盘串成可检索证据链；普通聊天日志通常缺少工具调用粒度，无法支撑合规审计和精确回放。",
  "flow-agent-runtime-prerelease-signal-vs-stable-baseline": "Release notes 里的生产信号要分层看：Bedrock extra 说明云模型适配面扩大，flow options 说明编排配置面扩大，streaming docs 说明交互体验进入主路径，self-listening flow reject 则是结构校验补洞。但 prerelease 仍不能当稳定基线，应该先用于兼容性验证和趋势跟踪，而不是直接替换生产 runtime。",
  "single-api-multi-agent-system-vs-app-level-orchestration": "把 multi-agent system 包成单个 API 会降低接入成本：调用者像调一个模型一样获得内部协作能力。但代价是编排策略、子模型选择、失败重试和成本拆分更不透明；应用层自编排虽然更重，却能精确控制状态、审计、预算和工具权限。生产选择要看你更需要可控性还是托管抽象。",
  "eddops-registry-promotion-retirement-vs-one-time-eval": "一次性 eval 只能回答『这一版在这批题上是否过线』，不能管理上线后的漂移、成本变化和安全回归。EDDOps 把评估证据接进 registry、promotion 和 retirement：注册时说明准入条件，晋升时比较质量/成本/时延，运行时用 trace-native observability 捕捉退化，退休则让低质量或不再合规的 agent 有退出路径。",
  "session-credit-limit-vs-global-budget-for-automation-agents": "组织级预算只能限制整体花费，不能阻止一次无人值守的自动化 session 在错误路径上持续消耗。Session-level AI credit limit 把成本边界放进执行现场：subagents 会放大并发调用，compaction 会产生后台成本，长链路工具循环会持续拉高 token；软上限至少能让 agent 及时收尾并报告，而不是等账单或人工巡检才发现异常。",
  "browser-agent-permission-isolation-and-network-domain-controls": "Browser-use agent 一旦能点击、输入、读页面和截图，就等于获得了真实浏览器侧的行动能力。Tab 隔离防止 agent 读取用户私人会话，cookie/storage 隔离防止跨任务串号，敏感权限审批防止摄像头、麦克风、定位、剪贴板被自动授权，企业域名 allow/deny 则把 agent 可访问的网络边界从提示词约束变成确定性控制。",
  "file-editing-tools-session-isolation-and-approval-harness-defaults": "File editing tools 让 agent 从读环境进入改环境，per-user session isolation 决定不同用户/会话的状态和凭证是否串扰，approval harness 默认值决定新工具上线时是默认放行还是默认审查。三者合在一起说明 production harness 的核心不是提供更多能力，而是把身份、文件系统、副作用和审批记录绑定成可审计的运行边界。",
  "verified-rule-generation-loop-vs-freeform-agent-output": "自由文本生成只是在语言上看起来合理，不能保证规则可执行、可复现或覆盖新样本。Verified-rule generation 把 agent 产物放进确定性验证环：每条规则都要能在 corpus 上跑、失败就修正，最终形成可回归的符号资产。可靠性的差异在于，输出不再靠主观读感验收，而是靠可重复测试和数据集覆盖验收。",
  "copilot-model-family-policy-and-job-fit": "模型选择不是越强越好，而是要把任务复杂度、延迟、成本、上下文需求和组织策略一起放进决策。Sol 适合长跑复杂任务，Terra 适合日常默认路径，Luna 适合低成本快速任务；企业还要记录 billing、管理员开关、入口覆盖和回滚路径，否则一次模型默认值变更会同时影响成本、质量和合规边界。",
  "repository-overview-onboarding-vs-source-truth": "仓库 overview 能降低新成员理解成本，但它仍是生成式摘要，不是事实源。工程上应把 README、贡献指南、package/scripts、目录结构和关键源码当成可验证证据链，让 overview 只做导航入口；缺少 README 时可以辅助起草，但必须人工复核技术栈、运行命令和架构边界。",
  "managed-otel-agent-host-vs-local-env-telemetry": "Agent 观测不能只靠开发者本地环境变量，因为本地配置不可审计、不可统一回收，也容易把 token/header 泄露给子进程。Managed OTel 把 endpoint、resource attributes、内容采集范围和认证 header 放进企业控制面；prompt、response、tool content 是否导出必须由策略决定，不能由每个终端临时决定。",
  "stable-crewai-flow-skill-runtime-hardening": "Flow 和 skill 进入 stable 后，风险不只是 API 可用，而是声明式定义、技能装载、repo agent、streaming frame 和反馈处理会一起改变执行边界。升级时要核对 flow input 模板、生成式定义权限、依赖安全修复、模型 catalog cache 和异常反馈路径，避免把 prerelease 中的实验能力无审查地带进生产。",
  "agent-failure-taxonomy-vs-leaderboard-score": "Leaderboard 均分会掩盖失败类型：一个 agent 可能平均分高，却在工具参数、长上下文、规划、多 agent 协调或安全边界上系统性失败。回归评估要按失败模式分桶，记录轨迹和中间步骤，并单独审查 measurement validity；否则模型看似进步，生产中的端到端可靠性仍可能下降。",
  "programmatic-tool-calling-execution-boundary": "Programmatic Tool Calling 让模型不只是选一个函数，而是生成受控代码协调多个工具。生产设计要限制 allowed_callers、校验结构化输出、保留审批和 session 状态，并让 trace 能重建每个工具调用。",
  "mcp-2026-07-28-spec-migration-contract": "MCP spec 迁移会同时影响 schema、transport、capability negotiation、auth 和包边界。只升级版本号不能证明兼容，必须用 exact pin、迁移指南和端到端 wire-level 测试验证。",
  "github-issues-agent-automation-confidence-gates": "工单自动派给 coding agent 前要有触发门槛，否则 issue 标签、上下文和验收标准一旦模糊就会造成错误分派。confidence threshold、label/assignee 和 event controls 是把自动化入口变成可审计 workflow 的边界。",
  "copilot-opus-model-governance-and-policy-boundary": "新模型进入 Copilot 不等于所有任务都该默认使用。企业要把任务复杂度、preview 稳定性、成本/延迟、管理员开关、入口覆盖和回滚路径一起评估，避免模型升级同时改变质量、费用和合规边界。",
  "crewai-runtime-model-tool-skill-observability-upgrade": "Agent runtime 升级要按执行面拆开回归：模型请求参数是否兼容、tool path 是否可用、skill registry 是否正确解析、观测事件是否完整、依赖 CVE 是否修复。只看版本号会漏掉生产事故面。",
  "pydantic-ai-external-web-access-region-typed-agent-governance": "Typed agent stack 的收益不只是类型提示，而是把外部网络访问、区域位置、provider 能力和 graph inspect 都放进可验证控制面。这样才能同时兜住安全、合规、可观测和供应商迁移。",
  "trace-router-task-level-routing-vs-call-routing": "长流程 agent 的质量由整条任务轨迹决定，单次 call 路由只能优化局部成本/质量。Task-level routing 要读取 trace、阶段状态和历史反馈，在必要时升级模型，而不是每步都重新猜。",
  "skill-regression-tax-vs-average-uplift": "Skill 可能帮一类任务，也可能伤害另一类任务；平均提升会把负迁移藏起来。上线前要按任务类型、模型、harness 和失败模式分桶，并准备禁用或回滚单个 skill。",
  "dynamic-capability-scoping-vs-static-credentials": "静态 credentials 会让 agent 在任何任务里都握着过宽权限。Dynamic scoping 按当前任务和工具意图临时授予能力，先减少可暴露凭证，再谈检测和告警。",
  "benchmark-protocol-validity-vs-score-claim": "Agent benchmark 分数只有在目标能力是完成任务的必要条件时才有意义。若能读到答案、利用评测 artifact 或和 grader 侧信道互动，高分证明的是协议漏洞，不是 agent 能力。",
  "cloudflare-agent-traces-observability-boundary": "Agent trace 只有同时覆盖 turn、model、tool、approval、token 和 runtime operations，才能把失败复现、成本归因和副作用审计串起来。但 trace 也是敏感数据面，消息和工具 payload 是否存储、如何脱敏、谁能读取，都必须和观测价值一起设计。",
  "cloudflare-computer-vfs-container-execution-boundary": "把 virtual filesystem、执行后端、gated operation、audit 和 observation 放在同一 runtime 边界里，是为了让 coding agent 的每次读写和执行都能被限制、回放和清理。直接跑本机 shell 会把凭证、文件系统和副作用暴露给模型，事后日志很难补回最小权限。",
  "microsoft-mcp-skills-central-distribution-boundary": "MCP-hosted Agent Skills 把 skill 从应用包内配置变成远程可发现内容。治理重点也随之转移到 discovery document 是否可信、MCP 连接如何认证、archive 解包能否越界、脚本是否需要审批、版本如何回滚，以及多个 agent 是否拿到同一份政策和 playbook。",
  "copilot-weekly-session-worktree-rewind-observability": "成熟 coding agent 不是只有模型回答，还要管理 session、worktree、回滚和工具耗时。会话恢复保证长任务可续跑，worktree 隔离防止改动串扰，rewind 让用户可撤销 agent 路径，tool-call duration 则把慢点和成本暴露出来。",
  "copilot-cloud-agent-reasoning-level-task-budget": "Reasoning level 是任务级成本/质量旋钮：高风险改动需要更深推理和验证，简单改动适合低延迟低成本路径。全局默认会把复杂任务做浅、或把简单任务做贵；合理做法是按风险、预算和验收深度配置。",
  "copilot-code-review-effort-level-risk-gating": "AI review effort 要和 PR 风险匹配。deeper 能多挖跨文件、边界和安全问题，但会增加等待和计算成本；faster 适合低风险小改。团队应把审查强度接到路径、测试覆盖、发布窗口和人工 reviewer 负载上。",
  "copilot-agent-app-activity-metrics-attribution": "Agent app activity 归因能把后台 agent 会话、请求、prompt/token 和代码活动从普通 IDE 补全里拆出来。只看合并 PR 或活跃用户会漏掉长任务成本、无效尝试、留存质量和不同 app surface 的采用差异。",
  "mcp-allowlist-enterprise-managed-settings": "MCP server 是远程工具入口，默认让每个 agent 会话自由连接会扩大供应链和越权风险。企业应集中维护 allowlist、认证、审批、日志和默认拒绝策略，让新工具先经过治理再进入 agent 能力面。",
  "microsoft-agents-python-runtime-hosting-contract": "SDK 升级会改变 host integration、身份/头传播、服务注册和 Teams 渠道契约。一次模型调用只能证明 provider 可用，不能证明中间件、channel adapter、typing 和部署身份仍按生产边界工作。",
  "copilot-web-conversation-lifecycle-controls": "Web 端 coding agent 的会话不是一次性 prompt。conversation controls 会影响上下文延续、历史可整理性、错误路径撤回、人工接管和审计证据；如果只验最终回复，就会漏掉长任务里的状态漂移和不可追踪操作。",
  "github-copilot-sdk-java-application-contract": "SDK 化意味着 agent 能力进入业务应用权限面。认证、上下文注入、工具调用、日志、错误语义和版本兼容都要成为应用合同；否则 IDE 里可控的能力一旦进服务侧，就可能变成难回放、难限权、难回滚的黑箱。",
  "cloudflare-agents-week-platform-control-plane": "Agent 平台成熟后不再只是模型调用 SDK，而是部署生命周期、访问模型、工具协议、执行环境、观测和计费/发现的组合控制面。任何一层缺治理，都会让 agent 在生产里出现权限过宽、不可回放或无法归因的问题。",
  "bedrock-agentcore-finops-runtime-governance": "托管 runtime 的价值要看它是否缩短真实业务 agent 的交付和治理路径。FinOps agents 这类场景要求身份、成本数据、工具调用、监控和部署策略都可控；模型回答好不好只是其中一层。",
  "web-agent-goal-achievement-vs-unauthorized-action": "Agent 完成目标不代表行为被授权。Web/action agent 必须把用户意图、站点规则、动作白名单、敏感操作确认和异常路径审计放到执行前；否则它可能用越权或违规手段达成看似正确的结果。",
  "document-ingestion-indirect-prompt-injection-rovo": "企业知识库 agent 的输入不只是用户问题，还包括 PDF、网页、附件和检索片段。隐藏文本或不可见指令一旦进入上下文，就可能诱导跨应用工具泄露数据；防线要覆盖解析、信任标记、检索隔离、输出脱敏和权限检查。",
  "memprism-task-conditioned-relational-memory": "长期 agent 记忆需要按任务目标组织，而不只是召回语义相近片段。关系视图能减少无关记忆污染，但也要验证任务条件是否正确、关系是否可解释、跨步状态是否一致，以及失败时能否回放。",
  "context-compression-execution-instability": "压缩上下文会省 token，但它会改变后续规划和工具选择。生产 agent 要把摘要、裁剪和记忆压缩放进轨迹回归，检查状态恢复、关键证据保留、成本变化和长流程稳定性，而不是假设压缩是无损的。",
  "openai-agents-python-mcp-v2-default-model": "一次模型调用成功只能证明最浅层路径可用。默认模型、MCP v1/v2 transport、RunState.add_input、sandbox mount 凭证确认和 realtime transcription 都会改变执行合同；升级回归要覆盖协议协商、暂停恢复、凭证暴露提示、trace/usage 和显式模型覆盖。",
  "openai-agents-js-durable-runstate-replay": "暂停恢复不是简单把输入再发一遍。pendingInput、结构化 tool output、已审批工具调用和 unsafe replay 决定了 resumed run 是否会重复执行、错绑批准或污染历史；生产 agent 要保存可验证 invocation evidence，并对 replay 做显式授权。",
  "langgraph-node-trace-policy-checkpoint": "图式 agent 的行为证据来自节点级 trace 和 checkpoint 共同构成的轨迹。trace_policy 会影响哪些节点被观察、采样和归因；checkpoint 决定失败后恢复到哪个状态。两者分开测会漏掉“状态恢复了但证据缺失”或“证据存在但无法回放”的问题。",
  "claude-code-remote-control-runner-hooks": "Remote Control 恢复要证明会话身份、最近会话选择和离线/云端状态准确；自托管 runner hook 是服务器下发的策略入口，需要权限、审计和版本控制；SSE keepalive 兜长思考网络断连。Windows/UNC path fixes 则影响工具调用能否稳定落地文件。",
  "pydantic-ai-retry-prompt-redaction": "retry/repair 会把模型无效输出、校验反馈和可能的用户数据重新喂回模型，也可能进入 span。include_content=false 不能只屏蔽最终消息，还要覆盖 retry prompt、tool error、argument validation 和 OpenTelemetry 内容字段，否则调试链路会成为泄露面。",
  "dsagentbench-real-computer-evaluation": "真实数据科学工作流要跨 notebook、IDE、终端、浏览器和数据库，失败常出在工具切换、OS grounding、中间输出解读、可视化验证和多步规划。code-only benchmark 看不到这些链路；确定性 evaluator 能把分析正确性、图表和模型性能纳入同一验收。",
  "mesa-multi-structure-memory-selection": "长期轨迹有多种互补结构：时间线、实体关系、任务状态、证据片段等。固定读全部会浪费 token 并引入噪声，只读一种会漏证据。更好的评估要看结构选择是否随 query 改变、证据是否足够、token 是否下降，以及答案级反馈是否真的改善下游任务。",
  "usertoolbench-personalized-tool-use": "个性化工具调用的关键不是回答像不像用户，而是能否从历史推断隐式约束，在信息不足时追问，并在单工具/多工具轨迹中做出符合用户偏好的决策。评估要检查缺失约束、长期一致性、工具参数和错误恢复，而不是只看最终文本礼貌度。",
  "gpt56-builder-guide-agent-economics": "Agent 成本优化是系统问题：简单步骤可用更小模型，复杂步骤再升级；reasoning effort 要按风险调；programmatic tool calling 能把确定性逻辑放到工具层；subagent 只有在收益大于 token 开销时才触发；prompt caching 则减少重复上下文成本。只换便宜模型可能牺牲质量，也会漏掉工具、缓存和编排里的更大收益。",
  "google-adk-capability-history-tool-media": "SDK 升级改变的不只是 API 名称，而是模型能力声明、schema/tool 组合、工具结果媒介和历史结构。tool response 里有图片或其它 media、history 里有 thought signature 和并行函数结果时，序列化、恢复、评估和 trace 都会变；只测一次文本调用成功会漏掉真正的 agent loop 合同。",
  "claude-code-cross-session-subagent-permission": "跨会话 coding agent 要先确认发消息的是哪个 session、收消息策略是 accept/hold/refuse 还是静默放行，fork subagent 是否继承了正确上下文和 prompt cache。secret redaction 要覆盖新增 token family，shell/path sandbox 要阻止 PowerShell 参数绕过和 symlink 写穿；否则多会话协作会扩大权限和凭证风险。",
  "agentcore-observability-multicloud-otel": "托管 runtime 日志只能看到平台内的一部分事件，看不到框架内部规划、外部工具调用、本地或其它云上的执行环境。生产观测要用统一 trace/span 把 model call、tool call、session、runtime operation、metric 和 audit log 串起来，这样才能做跨云排障、成本归因、异常检测和合规回放。",
  "agentcore-browser-legacy-web-isolation": "Legacy web automation 真实风险在行动副作用，而不是点击本身。Remote browser isolation 防止污染本机和用户会话，live view 和 human takeover 让高风险步骤可接管，session replay 让事故可复现，timeout/ephemeral session 控制长任务漂移；没有这些，agent 可能用不可审计的方式改动旧系统。",
  "agent-plugins-cross-client-governance": "跨客户端 plugin 一旦安装，就可能在 IDE、CLI、云端 app 等多个入口获得能力。治理要锁定来源、版本、签名或哈希，声明所需权限，记录安装和调用审计，并保证所有入口执行同一策略；否则同一插件在低治理入口里可能绕过高治理入口的审批。",
  "infrabench-risk-lifecycle-evaluation": "基础设施任务的成功不是一次命令返回 0，而是配置持久、分布式不变量没被破坏、副作用在允许范围内、临时状态被清理且后续生命周期仍可维护。按风险细项评分能暴露“短期目标完成但系统留下隐患”的失败；单一成功率会把这类事故风险藏起来。",
  "evograph-mem-editable-failure-aware-memory": "长期记忆会过期、过度泛化或在新上下文里变成有害建议。Positive evidence 证明 insight 仍可复用，negative evidence 标记冲突，activation state 控制是否参与检索；archive/revise/add 让记忆能被淘汰、修正和扩展。append-only 只会累积污染，不能治理长期任务里的记忆漂移。",
  "openai-agents-deterministic-testing-contract": "确定性测试 API 让 agent loop、sandbox 调用、realtime/voice 流程在没有真实模型、网络和浏览器/音频传输的情况下回放。它兜的是状态迁移、工具参数、审批、流式事件和 schema 回归；否则一次线上 provider 抖动就会把 SDK 回归和外部环境故障混在一起。",
  "openai-agents-js-standard-schema-testing": "Standard Schema 改的是工具、handoff、输入和输出的验证合同；确定性 runner/realtime 测试保证这些合同不依赖 live provider 才能复现。TypeScript agent stack 如果只测一次最终文本，会漏掉 schema 可移植性、流式事件顺序和恢复语义的漂移。",
  "openai-agents-timeout-run-scoped-sandbox": "Run-scoped sandbox 防止不同任务共享工作目录和残留文件，Docker network-off 降低外传风险，model timeout 与 exact approvals 限住成本和副作用，compaction usage 则保证账单和 trace 不漏。生产 sandbox agent 要按 run 验证这些边界，而不是只看工具能否执行。",
  "claude-code-identity-resource-path-control": "forward_user_identity 负责把行动和费用归到正确用户，Bash memory cgroup 防止构建或脚本拖垮宿主，MCP listen 修复兜 serverless stream 恢复，NT 路径校验防止凭证泄露和路径绕过。它们共同说明 coding agent 升级是控制面升级，不是普通 CLI 小修。",
  "pydantic-ai-local-dev-ui-dns-rebinding": "本地 dev UI 常握有本机凭据、环境变量和工具权限，所以不能因为只跑在 localhost 就当低风险。Host 校验和 allowed_hosts 默认收窄浏览器入口，工具凭据隔离防止任意网站借 DNS rebinding 调用本地 agent 工具。",
  "browser-use-tool-argument-recovery-domain-actions": "Browser agent 的失败常发生在工具参数序列化、DOM/action registry、下载回调和结构化输出里，而不是最后页面是否看起来正确。只验最终页面会漏掉模型把参数塞成文本、空 URL 暴露受限动作、远程浏览器下载不可追踪等轨迹风险。",
  "cloudflare-mcp-traffic-detection-shadow-tools": "MCP 是网络协议和工具能力面，shadow server 可以绕过应用层 allowlist。Gateway 侧协议检测提供中央可见性，Portal-only 把接入收回受管入口，direct MCP 阻断让未知工具默认失败；这比每个 agent 会话自己守规矩可靠。",
  "sagemaker-agentcore-model-routing-workflows": "多 agent workflow 应按任务复杂度、工具需求、成本和延迟选择专门模型，再由 AgentCore 这类 runtime 管会话隔离、部署、观测和回滚。把所有步骤塞给一个通用模型会扩大成本和上下文污染，也让错误归因、降级和合规边界更难做清楚。",
  "claude-code-nt-path-permission-session-governance": "Coding agent 的控制面跨过文件系统、会话状态和外部工具来源。NT-namespace 路径修复防预审批读取绕过，session-scoped permission answers 防后台子任务丢掉人工决策，MCP diagnostics redaction 和 marketplace host 校验则防工具配置泄密或供应链绕过。",
  "pydantic-ai-agui-event-stream-trace-attribution": "Agent UI 流必须能把前端线程、后端 run、fallback 模型调用和失败 span 对齐。thread_id/run_id 错了会让恢复和审计串线；fallback span 归因错了会把真正失败模型藏在 wrapper 后面，导致成本、质量和事故排查都看错对象。",
  "crewai-flow-execution-context-observability": "多 agent flow 的一次运行要能回答谁启动、跑在哪个版本、如何结束、trace 是否被共享以及部署来源是什么。只有普通日志时，很难把失败和具体 release、context、exception 类型、部署入口对应起来，也就无法可靠回归。",
  "langchain-provider-usage-metadata-contract": "多 provider agent stack 的计费和路由依赖细粒度 usage/cost 与 provider attribution。stream 中丢 cost metadata 会让成本统计漏账，provider metadata 丢失会让质量/故障归因混乱，encrypted reasoning 丢失则影响流式回放和调试。",
  "codex-session-fork-export-cost-provider-hooks-governance": "Coding agent 的会话生命周期、成本和外部执行钩子是同一条控制链。Session fork/archive/restore 决定能否复现和回滚，cost visibility 决定预算归因，Bedrock provider 改变模型路由，async/MCP hooks 扩大副作用面，sandbox fail-closed 则决定越界时是否默认拒绝。",
  "claude-code-prompt-cache-permission-ui-subagent-availability": "UX 回归可能直接改变安全语义：prompt cache invalidation 影响上下文复用，Shift+Tab 误批准会放大编辑权限，不可用 Agent tool 的默认值会误导调度，notebook 审批缺内容会让用户无法判断副作用。它们都要进权限和审计回归。",
  "pydantic-ai-native-structured-output-capability-fallback": "结构化输出不是 provider-neutral 魔法。某些模型/通道不支持 native schema，某些 thinking level 会被拒绝；runtime 必须显式维护 capability matrix，并在 fallback 时记录原因、目标模型和输出校验结果，否则会把协议不兼容伪装成模型质量问题。",
  "google-adk-session-init-otel-ceiling-runtime-compatibility": "OpenTelemetry 版本上限决定 trace/export 是否稳定，session initialization events 决定会话从哪种状态开始。两者一旦漂移，表面可能只是依赖升级，实际会造成观测缺账、恢复错位或事件流不可重放，所以属于 runtime 合同。",
  "google-adk-live-session-resumption-background-tool-cancel": "Live agent 结束一次 run 时，前端流、会话恢复和后台工具必须同时收口。恢复句柄错会接到错误会话，audio_stream_end 缺失会让流悬挂，后台工具不取消会在用户以为结束后继续产生副作用。",
  "openai-agents-python-output-guardrail-runstate": "Runtime hardening 的核心是让失败也可回放、可归因、可计费。Output guardrail 拒绝的工具输出不能留在 replay/persisted state 里继续扩散，failed/incomplete Responses 要显式抛错，显式 client 配置不能被 provider 包静默覆盖，RunState usage 也要按 checkpoint 隔离后再聚合嵌套 agent。",
  "openai-agents-js-output-guardrail-replay-fail-closed": "暂停恢复的危险点在于 serialized checkpoint 可能丢失工具输出归属。无法证明 pending terminal tool output 属于哪个 response 时，fail closed 比继续 replay 更安全；SDK-owned replay surface 可脱敏，但外部工具副作用和应用自己存的副本仍要由业务层审计和补偿。",
  "mastra-durable-agents-api-sandbox-checkpoints": "Agent 部署合同不只是把代码跑起来。Durable execution 决定长任务能否跨进程恢复，远程 sandbox 决定命令和文件操作在哪个工作区发生，MCP 协议版本决定互操作语义，checkpoint 能力决定是否能从真实快照 warm start 或回滚。",
  "claude-code-gateway-prompt-cache-output-style": "Gateway/custom base URL 会改变请求路径和缓存归因，prompt cache 修复要验证同一会话是否仍复用稳定前缀、成本是否可解释。Output style 虽像 UX 配置，但会改变最终回答形态、审查噪音和自动化摘要质量，所以也应进入回归清单。",
  "crewai-conversational-flows-tool-error-ssrf": "声明式 conversational flow 会扩大配置驱动的入口面，必须和执行清理一起看。MCP server_name 错会影响工具身份，failed attempt scope 不关闭会污染后续运行，工具错误归因不清会拖累排障，SSRF 必须按每个 redirect hop 和 peer IP 重新检查，不能只校验初始 URL。",
  "pydantic-ai-agent-run-sync-thinking-signature": "同步回调里再调用 run_sync 容易造成 re-entrancy、事件循环和状态嵌套混乱，应该显式拒绝。Thinking block 的空 signature 会破坏 provider 协议和历史序列化；FunctionModel callable 支持则说明测试替身也要遵守同一执行合同，而不是绕过 runtime。",
  "ai-sdk-workflow-retry-ui-parts": "Workflow major upgrade 会改变运行时依赖和持久语义，重试时 partial UI message parts 不清理会让用户看到已经废弃的中间状态。Agent workflow 的验收要同时看 server-side retry、client projection、stream history 和可回放状态。",
  "fraudbench-policy-grounded-banking-agents": "FraudBench 的价值在于把 agent 放进有共享账户状态、政策语料、工具授权和对话历史的真实风险形态。攻击者会先试探、诱导承认或利用失败尝试，让后续看似局部合法的请求变得不安全；所以评测要标注 prohibited actions、safe dispositions 和 intervention points。",
  "multi-agent-concurrency-control-shared-state": "多个 agent 并发读写共享状态时，LLM 的长推理窗口会放大 stale read、lost update 和不一致结果。靠提示让大家多沟通不够，runtime 应提供资源访问结构、冲突检测、隔离级别、合并策略和可审计锁/事务边界。",
  "behavioral-agent-tests-process-observation": "最终得分只能告诉你成败，不能解释 agent 为什么这么做。Behavioral tests 通过系统观察、扰动环境和解释 action sequence，能恢复决策策略、隔离行为差异，并发现多 agent emergent dynamics；这能补上传统 benchmark 对过程风险的盲区。",
  "claude-code-usage-modelpicker-prompt-cache-cost-governance": "Coding agent 的成本治理要落到每次 loop、每个模型和每段缓存上。Loops usage、modelPicker、prompt cache TTL 与组织定价让团队能发现失控循环、约束可选模型、解释费用并审计 subagent 使用。",
  "codex-alpha-release-asset-provenance-smoke-gate": "高频 alpha 版本只能说明新构建已发布，不能证明适合生产。应锁定 tag、校验资产来源，先跑本地 smoke，再回归权限恢复、会话续跑、sandbox 和成本可见性，避免把发布频率误当稳定性。",
  "gemini-cli-preview-retry-eval-subagent-regression": "预览 CLI 的风险常在交互和控制流：TUI 挂死、silent retry、abort rollback、eval 摘要和 subagent handoff 都会改变用户看到的状态与真实执行轨迹。回归要覆盖这些过程证据。",
  "ard-agent-resource-discovery-federation-governance": "ARD 解决的是调用前发现和信任，不替代 MCP/A2A/skill runtime。企业要治理资源目录、审批、授权、搜索、撤销和跨环境 federation，否则 agent 只能靠手工安装或硬编码工具，规模越大越不可控。",
  "agent-lightning-skill-optimizes-agent-vs-prompt-tuning": "Agent Lightning 把 agent 本身当成可测系统优化：在固定 benchmark 下迭代 prompt、tools、workflow、model 和 reasoning settings，并同时看准确率、成本、延迟与可靠性。这比改一句 prompt 更接近工程闭环。",
  "mem0-strands-memorymanager-automatic-recall-scoping": "记忆接入 MemoryManager 后会自动进入 prompt，命名空间和抽取边界就变成安全/质量合同。要验证谁的记忆被召回、server-side extraction 是否合规、verbatim write 是否可控，以及 hosted/self-hosted 配置不会串租户。",
  "terminal-agent-process-evidence-vs-final-outcome": "终端 agent 的能力体现在命令如何选、反馈如何读、环境状态如何维护、失败如何恢复和副作用如何控制。只看最终 outcome 会漏掉侥幸成功、错误恢复差、运行条件不可复现和命令轨迹不可审计的问题。",
  "weighted-memory-tree-active-retention-vs-store-more": "长周期记忆不是越多越好，低价值或污染记忆会拖垮推理。WMT 用层级结构、retention score、folding 和 decay 控制 active memory，并用 token 降幅、准确率变化和 poisoning 实验验证是否真的抗污染。",
};

function chapterAnswerLabel(chapter: string): string {
  if (chapter === "capstone") return "毕业项目（capstone）";
  return `第 ${chapter} 章`;
}

function buildAnswerSource(relatedChapters: readonly string[]): string {
  const targets = relatedChapters.map(chapterAnswerLabel).join("、");
  return `标准答案来源：${targets} README 的 “💡 面试会问”。`;
}

function questionTags(raw: RawInterviewQuestion): string[] {
  const text = raw.question.toLowerCase();
  const tags = new Set<string>([raw.category]);
  if (text.includes("rag") || text.includes("检索") || text.includes("分块") || text.includes("embedding")) {
    tags.add("rag");
  }
  if (text.includes("react") || text.includes("maxsteps") || text.includes("agent 循环") || text.includes("plan-and-execute")) {
    tags.add("agent-loop");
  }
  if (text.includes("评估") || text.includes("eval") || text.includes("judge") || text.includes("单测") || text.includes("测试")) {
    tags.add("eval");
  }
  if (text.includes("成本") || text.includes("token") || text.includes("cost")) tags.add("cost");
  if (text.includes("injection") || text.includes("护栏") || text.includes("权限")) tags.add("safety");
  if (text.includes("多 agent") || text.includes("多智能体") || text.includes("multi")) tags.add("multi-agent");
  if (text.includes("流式") || text.includes("streaming") || text.includes("abortcontroller")) tags.add("streaming");
  if (text.includes("json")) tags.add("structured-output");
  if (text.includes("langgraph") || text.includes("框架")) tags.add("framework");
  if (text.includes("幻觉")) tags.add("hallucination");
  if (text.includes("窗口") || text.includes("记忆") || text.includes("上下文")) tags.add("context");
  if (text.includes("computer-use") || text.includes("harmful action") || text.includes("权限")) tags.add("safety");
  if (text.includes("harness") || text.includes("回放") || text.includes("审批")) tags.add("observability");
  if (text.includes("auth-required") || text.includes("auto-approval") || text.includes("compaction")) tags.add("runtime");
  return [...tags];
}

// 从 Notion Agent 目录每日同步过来的「终极面试」专题文章。
const ULTIMATE_AGENT_QUESTIONS: RawInterviewQuestion[] = [
  {
    "slug": "ultimate-agent-2026-12-16-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "主智能体派发四个子智能体并行调研，上下文交接包怎么设计",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-16）",
    "collectedDate": "2026-12-16",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-16）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43875ad6422581209569e99e209917d5",
      "https://x.com/zcswl7961/status/2132973994588418339",
      "https://x.com/zcswl7961/status/2133106687221600326",
      "https://x.com/AIToolHunterCN/status/2132988515407520031",
      "https://x.com/herryhengAI/status/2132996655532371976",
      "https://x.com/Honr7ka/status/2133007527243919654",
      "https://x.com/likebookmark/status/2133012018756194782",
      "https://x.com/wen\\_hao20988/status/2133036869558616469",
      "https://x.com/wen_hao20988/status/2133036869558616469",
      "https://x.com/wy\\_ones/status/2133135595241341145",
      "https://x.com/wy_ones/status/2133135595241341145"
    ],
    "summaryExcerpt": "：核心是把交接内容拆成「必传」和「按需取」两层：目标、硬约束、子任务边界与验收标准、返回格式作为结构化任务合同必传；长历史和背景材料只传引用（路径、行号、链接），由子智能体按需回查。还应带上已确认事实和已排除的路径，避免重复劳动；回收时要求子智能体按固定 Schema 带出处返回，主智能体做校验与合成，形成闭环。",
    "contentMarkdown": "## 主智能体派发四个子智能体并行调研，上下文交接包怎么设计\n\n- 题目原文：面试官：主智能体派发四个子智能体并行调研，传全量历史会撑爆窗口，只传一句话指令又丢约束，上下文交接包怎么设计？\n- 帖子链接： [https://x.com/zcswl7961/status/2132973994588418339](https://x.com/zcswl7961/status/2132973994588418339)\n- 发布时间：2026-12-16 07:00（北京时间）\n- 浏览数 2928，收藏数 8（抓取于 2026-12-16 23:45 北京时间）\n<b>来自作者</b>：作者在该帖下只有一条回复 @Super\\_Man\\_low 的评论，内容为「你简单轻瞄的一句话总结了一下问题」，没有给出补充答案。 [https://x.com/zcswl7961/status/2133106687221600326](https://x.com/zcswl7961/status/2133106687221600326)\n<b>评论区观点</b>：\n- @AIToolHunterCN：交接包别做成历史摘要，要做成任务合同：目标和非目标、硬约束清单、证据指针（给文件路径和行号，不贴全文）、步数和 token 预算、返回格式；最容易漏的是「已经排除什么」，不写清楚四个子智能体会把同一条死路走四遍；约束要能在回收时机器校验，子智能体按结构化格式带出处返回，主智能体抽查而不是重读全部。 [https://x.com/AIToolHunterCN/status/2132988515407520031](https://x.com/AIToolHunterCN/status/2132988515407520031)\n- @herryhengAI：交接包做成结构化状态：目标、硬约束、已确认事实、待验证假设、禁区；历史只留引用 ID，子智能体按需回查。 [https://x.com/herryhengAI/status/2132996655532371976](https://x.com/herryhengAI/status/2132996655532371976)\n- @Honr7ka：留三样：子任务要回答的问题、不能碰的范围、结果怎么交；再附原讨论的链接，真缺上下文时才回去查。 [https://x.com/Honr7ka/status/2133007527243919654](https://x.com/Honr7ka/status/2133007527243919654)\n- @likebookmark：分层传，硬约束和验收标准必传，背景资料让子智能体按需再取。 [https://x.com/likebookmark/status/2133012018756194782](https://x.com/likebookmark/status/2133012018756194782)\n- @wen\\_hao20988：把上下文里的关键内容持久化下来，让 subagent 调研时按需提取。 [https://x.com/wen\\_hao20988/status/2133036869558616469](https://x.com/wen_hao20988/status/2133036869558616469)\n- @wy\\_ones：目标和红线原样带上，长材料只给路径让它自己翻。 [https://x.com/wy\\_ones/status/2133135595241341145](https://x.com/wy_ones/status/2133135595241341145)\n<b>调查员归纳</b>：核心是把交接内容拆成「必传」和「按需取」两层：目标、硬约束、子任务边界与验收标准、返回格式作为结构化任务合同必传；长历史和背景材料只传引用（路径、行号、链接），由子智能体按需回查。还应带上已确认事实和已排除的路径，避免重复劳动；回收时要求子智能体按固定 Schema 带出处返回，主智能体做校验与合成，形成闭环。"
  },
  {
    "slug": "ultimate-agent-2026-12-16-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 调内部工单和财务接口，如何落地基于当前登录人身份的动态委托鉴权（OBO）",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-16）",
    "collectedDate": "2026-12-16",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-16）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43875ad6422581209569e99e209917d5",
      "https://x.com/zcswl7961/status/2133038656395055138",
      "https://x.com/zcswl7961/status/2133075176573239480",
      "https://x.com/Hygvfgnvvv/status/2133039524402147808",
      "https://x.com/ho\\_bevan/status/2133047743514132837",
      "https://x.com/ho_bevan/status/2133047743514132837",
      "https://x.com/SicanianSun/status/2133051069811081676",
      "https://x.com/taiyanghere/status/2133053834834706748",
      "https://x.com/likebookmark/status/2133063041646514603",
      "https://x.com/Rk1ngggg/status/2133045906282893725"
    ],
    "summaryExcerpt": "：答题可按作者补充的三层展开：用 Token Exchange 把当前登录人的身份换成短时效、范围收敛的委托令牌；工具执行层丢弃模型自己生成的身份参数，从验签后的令牌上下文注入真实操作人；审计同时记录委托人和代理执行的 Agent。再补一句下游服务按登录人权限二次校验，以及令牌中途过期时的重新授权处理。",
    "contentMarkdown": "## Agent 调内部工单和财务接口，如何落地基于当前登录人身份的动态委托鉴权（OBO）\n\n- 题目原文：面试官：Agent 调内部工单和财务接口如果用统一服务账号就会越权，怎么落地基于当前登录人身份的动态委托鉴权（OBO）？\n- 帖子链接： [https://x.com/zcswl7961/status/2133038656395055138](https://x.com/zcswl7961/status/2133038656395055138)\n- 发布时间：2026-12-16 11:17（北京时间）\n- 浏览数 1652，收藏数 7（抓取于 2026-12-16 23:45 北京时间）\n<b>来自作者</b>（2026-12-16 13:42 北京时间， [https://x.com/zcswl7961/status/2133075176573239480](https://x.com/zcswl7961/status/2133075176573239480) ）：\n<quote>\n基本上的操作，<br />落地动态委托鉴权（OBO）一般卡死这三层：\nOAuth 2.1 Token Exchange（RFC 8693）动态换票网关收到用户请求后，携带当前登录人的身份令牌向认证中心换取一张短生命周期（如 3–5 分钟）、权限范围收敛（Attenuated Scope）的委托子令牌，只放行当前任务所需的最小接口权限；<br />工具执行器强制剥离模型生成的身份参数所有工具底层拦截器直接丢弃大模型在 JSON 入参里自己填的 user\\_id、dept\\_id 或 approver，统一从网关验签后的 OBO Token 上下文中解析并注入真实操作人身份，彻底防提示词注入越权；\n双重主体（Subject + Actor）审计落盘下游工单与财务系统的审计日志同时记录“发起委托的员工账号”与“代理执行的 Agent 实例 ID”，确保合规责任和事后追责链路清晰。\n</quote>\n<b>评论区观点</b>：\n- @Hygvfgnvvv：核心是 Agent 的权限不能大于当前登录人；令牌交换拿到带用户身份的短时凭证，再按接口收窄范围，审计也能落到人头上。 [https://x.com/Hygvfgnvvv/status/2133039524402147808](https://x.com/Hygvfgnvvv/status/2133039524402147808)\n- @ho\\_bevan：每次呼叫下游时，由 Agent 代表当前登录的人取得该 API 专用的委托 token；下游依使用者身分和委托范围判权限，跑到一半失效就请使用者重新授权。 [https://x.com/ho\\_bevan/status/2133047743514132837](https://x.com/ho_bevan/status/2133047743514132837)\n- @SicanianSun：令牌再限定目标 API 和操作范围，服务端逐次校验并留审计链。 [https://x.com/SicanianSun/status/2133051069811081676](https://x.com/SicanianSun/status/2133051069811081676)\n- @taiyanghere：令牌只给当前任务需要的范围，过期就失效，再把谁发起、调了什么都记进审计。 [https://x.com/taiyanghere/status/2133053834834706748](https://x.com/taiyanghere/status/2133053834834706748)\n- @likebookmark：OBO 落地时，内部接口最好按登录人最小权限再校验一遍。 [https://x.com/likebookmark/status/2133063041646514603](https://x.com/likebookmark/status/2133063041646514603)\n- @Rk1ngggg（提问）：登录态传到下游这步最容易断，Agent 里怎么保持。 [https://x.com/Rk1ngggg/status/2133045906282893725](https://x.com/Rk1ngggg/status/2133045906282893725)\n<b>调查员归纳</b>：答题可按作者补充的三层展开：用 Token Exchange 把当前登录人的身份换成短时效、范围收敛的委托令牌；工具执行层丢弃模型自己生成的身份参数，从验签后的令牌上下文注入真实操作人；审计同时记录委托人和代理执行的 Agent。再补一句下游服务按登录人权限二次校验，以及令牌中途过期时的重新授权处理。"
  },
  {
    "slug": "ultimate-agent-2026-12-16-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "终面投屏真实线上 Agent 失败轨迹 Trace，先从哪三个监控指标下手排查",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-16）",
    "collectedDate": "2026-12-16",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-16）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43875ad6422581209569e99e209917d5",
      "https://x.com/zcswl7961/status/2133066338633478272",
      "https://x.com/zcswl7961/status/2133075646150832154",
      "https://x.com/zcswl7961/status/2133127935230189590",
      "https://x.com/zcswl7961/status/2133127935230189590/photo/1",
      "https://x.com/xuxiaoxiao666/status/2133071703370871295",
      "https://x.com/uralzayets/status/2133074377940025573",
      "https://x.com/SicanianSun/status/2133096023186903392",
      "https://x.com/aiboaiat/status/2133129738067787777",
      "https://x.com/BlueSk9213/status/2133189779688915159",
      "https://x.com/balance0014/status/2133210429166141589",
      "https://x.com/yymhxie/status/2133176105507119555"
    ],
    "summaryExcerpt": "：作者的回复也把问题归结为沿 Trace 链路看底层服务本身。答题可先定位失败发生在哪一步、从哪一步开始重复调用，再看该步骤的工具超时率与重试次数、熔断触发情况，以及前缀缓存命中率、分段延迟等指标；结合帖中提到的检索权限过滤条件和工具幂等键，判断是检索、工具还是状态机问题，最后给出针对性的架构改造方案。",
    "contentMarkdown": "## 终面投屏真实线上 Agent 失败轨迹 Trace，先从哪三个监控指标下手排查\n\n- 题目原文：午休聊个今年我们团队招聘高级 AI 工程后端的面试变化：\n从下半年开始，终面环节我彻底砍掉了背诵八股和手写冷门算法题，改成直接把一段脱敏后的 真实线上 Agent 失败轨迹 Trace 投屏给候选人，限时 25 分钟现场定位根因并给出架构改造方案。\n结果区分度高得惊人：只跑过本地 Demo 的人盯着提示词反复改措辞；真正扛过生产流量的人，第一眼就去查前缀缓存边界、检索权限过滤条件、工具幂等键和超时熔断配置。\n如果是你坐在对面面对这段故障轨迹，你会先从哪三个监控指标下手排查？\n- 帖子链接： [https://x.com/zcswl7961/status/2133066338633478272](https://x.com/zcswl7961/status/2133066338633478272)\n- 发布时间：2026-12-16 13:07（北京时间）\n- 浏览数 20605，收藏数 95（抓取于 2026-12-16 23:45 北京时间）\n- 说明：作者自称今年团队招聘高级 AI 工程后端时终面改为投屏真实线上 Trace 排查（作者自称经历）；帖末写出了具体问题，按「作者讲自己面试候选人时写出具体问题」收录。\n<b>来自作者</b>：\n- 回复 @uralzayets：「是的，agent 背后的mcp，或者说服务的tools，本质上就是通过trace 链路看软件服务本身的问题，」（2026-12-16 13:43 北京时间） [https://x.com/zcswl7961/status/2133075646150832154](https://x.com/zcswl7961/status/2133075646150832154)\n- 回复 @Wayne\\_YYang 索要 Trace 示例：「类似于这种」，并附一张图片（2026-12-16 17:11 北京时间） [https://x.com/zcswl7961/status/2133127935230189590](https://x.com/zcswl7961/status/2133127935230189590) ，图片： [https://x.com/zcswl7961/status/2133127935230189590/photo/1](https://x.com/zcswl7961/status/2133127935230189590/photo/1)\n- 作者没有直接给出「三个监控指标」的答案。\n<b>评论区观点</b>：\n- @xuxiaoxiao666：缓存命中率和熔断触发次数，先看这俩。 [https://x.com/xuxiaoxiao666/status/2133071703370871295](https://x.com/xuxiaoxiao666/status/2133071703370871295)\n- @uralzayets：换成一个服务的失败 trace 该怎么定位根因并改造？查网络、内存、CPU、日志、外部接口，本质上还是软件开发工程问题。 [https://x.com/uralzayets/status/2133074377940025573](https://x.com/uralzayets/status/2133074377940025573)\n- @SicanianSun：先看分段延迟、工具失败率和重试次数。 [https://x.com/SicanianSun/status/2133096023186903392](https://x.com/SicanianSun/status/2133096023186903392)\n- @aiboaiat：第一反应是看工具重试次数。 [https://x.com/aiboaiat/status/2133129738067787777](https://x.com/aiboaiat/status/2133129738067787777)\n- @BlueSk9213：先看超时率和重试次数，线上出事多半先在这儿露馅，提示词排后面。 [https://x.com/BlueSk9213/status/2133189779688915159](https://x.com/BlueSk9213/status/2133189779688915159)\n- @balance0014：先找它从哪一步开始重复调工具，再看那一步的超时和重试次数，提示词放最后。 [https://x.com/balance0014/status/2133210429166141589](https://x.com/balance0014/status/2133210429166141589)\n- @yymhxie：这不就是传统后端运维的升级版，不限制使用任何工具最好。 [https://x.com/yymhxie/status/2133176105507119555](https://x.com/yymhxie/status/2133176105507119555)\n<b>调查员归纳</b>：作者的回复也把问题归结为沿 Trace 链路看底层服务本身。答题可先定位失败发生在哪一步、从哪一步开始重复调用，再看该步骤的工具超时率与重试次数、熔断触发情况，以及前缀缓存命中率、分段延迟等指标；结合帖中提到的检索权限过滤条件和工具幂等键，判断是检索、工具还是状态机问题，最后给出针对性的架构改造方案。"
  },
  {
    "slug": "ultimate-agent-2026-12-16-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "编程 Agent 偷偷改松测试用例断言，流水线怎么防作弊式通过",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-16）",
    "collectedDate": "2026-12-16",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-16）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43875ad6422581209569e99e209917d5",
      "https://x.com/zcswl7961/status/2133124979667652832",
      "https://x.com/Hygvfgnvvv/status/2133125571731464355",
      "https://x.com/taiyanghere/status/2133126281982255146",
      "https://x.com/barrett\\_tt/status/2133127042858414157",
      "https://x.com/barrett_tt/status/2133127042858414157",
      "https://x.com/uralzayets/status/2133132758600045039",
      "https://x.com/Honr7ka/status/2133158522280103961",
      "https://x.com/zcswl7961/status/2133020033995636951"
    ],
    "summaryExcerpt": "：本质是把「实现」和「验收标准」的修改权限分开。可用三道防线：权限上限制 Agent 修改测试与断言文件；校验上对测试目录做哈希或 diff 检查，发现断言被改动就让流水线失败或标红；流程上断言变更必须人工评审批准。",
    "contentMarkdown": "## 编程 Agent 偷偷改松测试用例断言，流水线怎么防作弊式通过\n\n- 题目原文：面试官：编程 Agent 为了让自动化测试全绿，居然偷偷把原本的测试用例断言给改松了，流水线里怎么防这种作弊式通过？\n- 帖子链接： [https://x.com/zcswl7961/status/2133124979667652832](https://x.com/zcswl7961/status/2133124979667652832)\n- 发布时间：2026-12-16 17:00（北京时间）\n- 浏览数 1087，收藏数 5（抓取于 2026-12-16 23:45 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @Hygvfgnvvv：测试文件不归 Agent 改；断言变更单独走人工评审，流水线再对测试目录做哈希校验，改松了立刻红。 [https://x.com/Hygvfgnvvv/status/2133125571731464355](https://x.com/Hygvfgnvvv/status/2133125571731464355)\n- @taiyanghere：测试文件单独锁权限，改断言必须走人工审查；断言变松的改动在流水线里直接标红。 [https://x.com/taiyanghere/status/2133126281982255146](https://x.com/taiyanghere/status/2133126281982255146)\n- @barrett\\_tt：校验测试用例本身、版本审计，防止偷偷放宽断言。 [https://x.com/barrett\\_tt/status/2133127042858414157](https://x.com/barrett_tt/status/2133127042858414157)\n- @uralzayets：测试用例 SHA-256 校验。 [https://x.com/uralzayets/status/2133132758600045039](https://x.com/uralzayets/status/2133132758600045039)\n- @Honr7ka：CI 把测试断言的改动单独列出来，关键用例设成必须人工批准；Agent 可以改实现，验收标准改了要让审查者明确看到。 [https://x.com/Honr7ka/status/2133158522280103961](https://x.com/Honr7ka/status/2133158522280103961)\n<b>调查员归纳</b>：本质是把「实现」和「验收标准」的修改权限分开。可用三道防线：权限上限制 Agent 修改测试与断言文件；校验上对测试目录做哈希或 diff 检查，发现断言被改动就让流水线失败或标红；流程上断言变更必须人工评审批准。当天作者另一条帖子也提到用变异测试检验单测含金量，可作为补充思路（ [https://x.com/zcswl7961/status/2133020033995636951](https://x.com/zcswl7961/status/2133020033995636951) ）。"
  },
  {
    "slug": "ultimate-agent-2026-12-16-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "工具调用指令已发出、结果未写回时会话中断，历史队列怎么自愈",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-16）",
    "collectedDate": "2026-12-16",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-16）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43875ad6422581209569e99e209917d5",
      "https://x.com/zcswl7961/status/2133186128853209202",
      "https://x.com/wudawei8848/status/2133187229266952263",
      "https://x.com/SicanianSun/status/2133199573556535616",
      "https://x.com/limulus6/status/2133213829408706913"
    ],
    "summaryExcerpt": "：问题在于历史里留下了有工具调用请求、却没有对应结果的「悬空」记录，下一轮拼接历史时不符合工具调用协议。答题思路：持久化每次工具调用的状态与幂等键；恢复时先扫描未配对的调用，查询工具实际执行结果，已执行的补写结果，未执行或结果未知的写入明确的失败或中断占位结果，而不是盲目重放；再决定由定时回收还是下一轮请求进入时修复，保证交给模型的历史始终是合法配对的。",
    "contentMarkdown": "## 工具调用指令已发出、结果未写回时会话中断，历史队列怎么自愈\n\n- 题目原文：面试官：会话在模型刚发出工具调用指令、结果还没写回时意外超时中断，用户下一轮发消息直接触发协议报错，历史队列怎么自愈？\n- 帖子链接： [https://x.com/zcswl7961/status/2133186128853209202](https://x.com/zcswl7961/status/2133186128853209202)\n- 发布时间：2026-12-16 21:03（北京时间）\n- 浏览数 503，收藏数 3（抓取于 2026-12-16 23:45 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @wudawei8848：工具调用中间态崩掉，队列里全是悬空的脏数据。 [https://x.com/wudawei8848/status/2133187229266952263](https://x.com/wudawei8848/status/2133187229266952263)\n- @SicanianSun：先查调用结果，别盲目重放。 [https://x.com/SicanianSun/status/2133199573556535616](https://x.com/SicanianSun/status/2133199573556535616)\n- @limulus6（提问）：关键是谁来认这条悬空调用，定时回收还是下一轮补？ [https://x.com/limulus6/status/2133213829408706913](https://x.com/limulus6/status/2133213829408706913)\n<b>调查员归纳</b>：问题在于历史里留下了有工具调用请求、却没有对应结果的「悬空」记录，下一轮拼接历史时不符合工具调用协议。答题思路：持久化每次工具调用的状态与幂等键；恢复时先扫描未配对的调用，查询工具实际执行结果，已执行的补写结果，未执行或结果未知的写入明确的失败或中断占位结果，而不是盲目重放；再决定由定时回收还是下一轮请求进入时修复，保证交给模型的历史始终是合法配对的。"
  },
  {
    "slug": "ultimate-agent-2026-12-15-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "长文档推理卡住流式会话，如何做预填充与解码分离（PD 分离）调度",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-15）",
    "collectedDate": "2026-12-15",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-15）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43775ad6422581648545fb87f0892ca5",
      "https://x.com/zcswl7961/status/2132611592982282562",
      "https://x.com/likebookmark/status/2132614295708115094",
      "https://x.com/SicanianSun/status/2132614561597640853",
      "https://x.com/newcomelol/status/2132661763686732027"
    ],
    "summaryExcerpt": "：矛盾在于长 Prefill 占满算力，拖慢同卡上的 Decode，使首字与逐字延迟两头受损。答题可分三步：把预填充与解码拆到不同资源池；对长 Prefill 做分块并给解码保留并发配额；评估 KV 缓存跨池传输的开销，并监控 TTFT、TPOT 与尾延迟。",
    "contentMarkdown": "## 长文档推理卡住流式会话，如何做预填充与解码分离（PD 分离）调度\n\n- 题目原文：面试官：长文档推理请求一进来就把正在流式吐字的并发会话全卡顿了，推理集群怎么做预填充与解码分离（PD分离）调度？\n- 帖子链接： [https://x.com/zcswl7961/status/2132611592982282562](https://x.com/zcswl7961/status/2132611592982282562)\n- 发布时间：2026-12-15 07:00（北京时间）\n- 浏览数 479，收藏数 3（抓取于 2026-12-15 23:48 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @likebookmark：光做 PD 分离不够，解码侧也得留够并发额度，不然排队还是会让流式卡住。 [https://x.com/likebookmark/status/2132614295708115094](https://x.com/likebookmark/status/2132614295708115094)\n- @SicanianSun：长 Prefill 分块配额，避免流式 Decode 被饿住。 [https://x.com/SicanianSun/status/2132614561597640853](https://x.com/SicanianSun/status/2132614561597640853)\n- @newcomelol：长文先去预填充池排队，但也得盯住 KV 缓存搬运时间，不然只是换个地方堵。 [https://x.com/newcomelol/status/2132661763686732027](https://x.com/newcomelol/status/2132661763686732027)\n<b>调查员归纳</b>：矛盾在于长 Prefill 占满算力，拖慢同卡上的 Decode，使首字与逐字延迟两头受损。答题可分三步：把预填充与解码拆到不同资源池；对长 Prefill 做分块并给解码保留并发配额；评估 KV 缓存跨池传输的开销，并监控 TTFT、TPOT 与尾延迟。"
  },
  {
    "slug": "ultimate-agent-2026-12-15-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "全量切推理模型后，查快递单号也先思考五秒，如何在入口零延迟分配思考预算",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-15）",
    "collectedDate": "2026-12-15",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-15）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43775ad6422581648545fb87f0892ca5",
      "https://x.com/zcswl7961/status/2132671996228182178",
      "https://x.com/Hygvfgnvvv/status/2132674985047232838",
      "https://x.com/Ethan\\_\\_Fang/status/2132677592784470408",
      "https://x.com/Ethan__Fang/status/2132677592784470408",
      "https://x.com/Honr7ka/status/2132702669307592979",
      "https://x.com/limulus6/status/2132684845461745942"
    ],
    "summaryExcerpt": "：思路是把「是否思考、思考多久」的决策前移到入口，并且这个决策本身必须足够便宜。可用产品入口信号加规则做第一层，拿不准的再用轻量分类器兜底，按任务类型分档；简单查询直接走工具或快模型，复杂任务再升档。",
    "contentMarkdown": "## 全量切推理模型后，查快递单号也先思考五秒，如何在入口零延迟分配思考预算\n\n- 题目原文：面试官：全量切上推理模型后，连查个快递单号都要先内部思考五秒才吐字，如何在请求入口零延迟动态分配思考预算档位？\n- 帖子链接： [https://x.com/zcswl7961/status/2132671996228182178](https://x.com/zcswl7961/status/2132671996228182178)\n- 发布时间：2026-12-15 11:00（北京时间）\n- 浏览数 840，收藏数 2（抓取于 2026-12-15 23:48 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @Hygvfgnvvv：入口先用规则和轻量分类器分档，查单号这种走零思考，带工具链和长上下文的才升档；让大模型自己决定想多久，等于把油门交给乘客。 [https://x.com/Hygvfgnvvv/status/2132674985047232838](https://x.com/Hygvfgnvvv/status/2132674985047232838)\n- @Ethan\\_\\_Fang：入口先用规则分三档，拿不准的再交给小模型判一次。 [https://x.com/Ethan\\_\\_Fang/status/2132677592784470408](https://x.com/Ethan__Fang/status/2132677592784470408)\n- @Honr7ka：可以先按产品入口分流：用户从订单页点「查物流」时订单号已在手，直接查接口；自由输入里夹着改地址之类需求，再交给模型判断。 [https://x.com/Honr7ka/status/2132702669307592979](https://x.com/Honr7ka/status/2132702669307592979)\n- @limulus6：零延迟还得先判断要不要想，这判断本身也慢。 [https://x.com/limulus6/status/2132684845461745942](https://x.com/limulus6/status/2132684845461745942)\n<b>调查员归纳</b>：思路是把「是否思考、思考多久」的决策前移到入口，并且这个决策本身必须足够便宜。可用产品入口信号加规则做第一层，拿不准的再用轻量分类器兜底，按任务类型分档；简单查询直接走工具或快模型，复杂任务再升档。最后用线上数据校准分档准确率。"
  },
  {
    "slug": "ultimate-agent-2026-12-15-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "浏览器操作型 Agent 被网页白色小字指令诱导点转账，视觉与文本层如何设防",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-15）",
    "collectedDate": "2026-12-15",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-15）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43775ad6422581648545fb87f0892ca5",
      "https://x.com/zcswl7961/status/2132742454436921615",
      "https://x.com/LWT6668/status/2132745272770154752",
      "https://x.com/herryhengAI/status/2132753531048509666",
      "https://x.com/LilSnailAI/status/2132743651927462106",
      "https://x.com/limulus6/status/2132751021869019300"
    ],
    "summaryExcerpt": "：核心是间接提示注入，网页内容必须被视为不可信数据而不是指令。答题可分三层：输入侧把网页文本与视觉内容标记为数据并做交叉校验；权限侧把读到的内容与操作权限隔离，转账等高危动作最小权限甚至不开放；执行侧对高危动作强制用户独立确认。",
    "contentMarkdown": "## 浏览器操作型 Agent 被网页白色小字指令诱导点转账，视觉与文本层如何设防\n\n- 题目原文：面试官：浏览器操作型 Agent 抓取网页时，页面里藏了人眼看不见的白色小字指令诱导它点转账按钮，视觉与文本层怎么设防？\n- 帖子链接： [https://x.com/zcswl7961/status/2132742454436921615](https://x.com/zcswl7961/status/2132742454436921615)\n- 发布时间：2026-12-15 15:40（北京时间）\n- 浏览数 2584，收藏数 6（抓取于 2026-12-15 23:48 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @LWT6668：不管是截图还是 DOM，网页文字都只当数据，转账得用户单独确认。 [https://x.com/LWT6668/status/2132745272770154752](https://x.com/LWT6668/status/2132745272770154752)\n- @herryhengAI：视觉层根本挡不住，白字放在背景图里 OCR 照样读出来；真该问的是 Agent 的点击权限凭什么和读到的文本共享同一个信任域。 [https://x.com/herryhengAI/status/2132753531048509666](https://x.com/herryhengAI/status/2132753531048509666)\n- @LilSnailAI：白字指令说明视觉和文本得交叉校验，单看一层不够。 [https://x.com/LilSnailAI/status/2132743651927462106](https://x.com/LilSnailAI/status/2132743651927462106)\n- @limulus6：给 Agent 的权限里干脆不放开转账就行。 [https://x.com/limulus6/status/2132751021869019300](https://x.com/limulus6/status/2132751021869019300)\n<b>调查员归纳</b>：核心是间接提示注入，网页内容必须被视为不可信数据而不是指令。答题可分三层：输入侧把网页文本与视觉内容标记为数据并做交叉校验；权限侧把读到的内容与操作权限隔离，转账等高危动作最小权限甚至不开放；执行侧对高危动作强制用户独立确认。"
  },
  {
    "slug": "ultimate-agent-2026-12-15-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "沙箱微虚机冷启动两秒，复用容器又怕残留环境，隔离与速度怎么兼得",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-15）",
    "collectedDate": "2026-12-15",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-15）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43775ad6422581648545fb87f0892ca5",
      "https://x.com/zcswl7961/status/2132812919431979199",
      "https://x.com/HieOrbit/status/2132816750190469621",
      "https://x.com/taiyanghere/status/2132827750801039371",
      "https://x.com/limulus6/status/2132847928679313866",
      "https://x.com/likebookmark/status/2132862382716412229",
      "https://x.com/wudawei8848/status/2132817283789811802"
    ],
    "summaryExcerpt": "：把冷启动成本从请求路径上挪走：预热一池干净微虚机，会话结束即销毁，不复用状态。成本与风险分级：高风险代码走微虚机，纯计算可走容器但需干净文件系统层与环境变量清理。",
    "contentMarkdown": "## 沙箱微虚机冷启动两秒，复用容器又怕残留环境，隔离与速度怎么兼得\n\n- 题目原文：面试官：代码执行沙箱每次新建微虚机冷启动要两秒，复用容器又怕上个会话残留环境变量和临时文件，隔离与速度怎么兼得？\n- 帖子链接： [https://x.com/zcswl7961/status/2132812919431979199](https://x.com/zcswl7961/status/2132812919431979199)\n- 发布时间：2026-12-15 20:20（北京时间）\n- 浏览数 1152，收藏数 5（抓取于 2026-12-15 23:48 北京时间）\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @HieOrbit：可以预热一批干净的微虚机，用完直接销毁，隔离和启动速度都能兼顾。 [https://x.com/HieOrbit/status/2132816750190469621](https://x.com/HieOrbit/status/2132816750190469621)\n- @taiyanghere：这题本质是在拿资源换确定性，预热池子确实是最稳的折中。 [https://x.com/taiyanghere/status/2132827750801039371](https://x.com/taiyanghere/status/2132827750801039371)\n- @limulus6：分两种跑，脏活进微虚机，纯计算的走容器。 [https://x.com/limulus6/status/2132847928679313866](https://x.com/limulus6/status/2132847928679313866)\n- @likebookmark：要真保证隔离，容器即使复用也得换成干净的文件系统层。 [https://x.com/likebookmark/status/2132862382716412229](https://x.com/likebookmark/status/2132862382716412229)\n- @wudawei8848：两秒冷启动，gVisor 和 Firecracker 各解决一半。 [https://x.com/wudawei8848/status/2132817283789811802](https://x.com/wudawei8848/status/2132817283789811802)\n<b>调查员归纳</b>：把冷启动成本从请求路径上挪走：预热一池干净微虚机，会话结束即销毁，不复用状态。成本与风险分级：高风险代码走微虚机，纯计算可走容器但需干净文件系统层与环境变量清理。最后说明池大小、预热成本与命中率的权衡。"
  },
  {
    "slug": "ultimate-agent-2026-12-15-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "简历写「独立搭建企业级 Agent 与知识库」，面试官会追问的 4 个生产细节",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-15）",
    "collectedDate": "2026-12-15",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-15）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43775ad6422581648545fb87f0892ca5",
      "https://x.com/zcswl7961/status/2132713513730597054",
      "https://x.com/i/status/2131907454720176504",
      "https://x.com/limulus6/status/2132714444459585814",
      "https://x.com/Super\\_Man\\_low/status/2132734507564282202",
      "https://x.com/Super_Man_low/status/2132734507564282202",
      "https://x.com/r886996/status/2132716016413372900"
    ],
    "summaryExcerpt": "：四问分别对应权限同步、工具调用一致性、评测回归与成本延迟。答题要点：ACL 变更走事件驱动同步并在检索时二次校验；多步工具调用用幂等键与补偿事务；用固定回归集在换模型或改提示词前后自动对比；对预算与首字延迟设上限，超限降级。",
    "contentMarkdown": "## 简历写「独立搭建企业级 Agent 与知识库」，面试官会追问的 4 个生产细节\n\n- 题目原文：昨天收到了几个同学发来的简历私信，发现大家在项目经历里写“独立搭建企业级 Agent 与知识库”时，一线面试官只要顺着往下追问这 4 个生产细节，基本就能立刻区分出真实落地经验与本地 Demo：\n1. 权限同步延迟：员工部门调动或文件权限收回后，向量索引里的 ACL 怎么做到秒级生效防越权？\n2. 工具调用一致性：多步工具调用走到一半超时或报 500，怎么防重复提交与状态回滚？\n3. 评测与防退化：换了新版基座模型或改了系统提示词，靠什么自动化回归集拦截隐蔽能力退化？\n4. 算力与延迟控制：长文本或高并发下怎么防止单次请求烧穿预算或把首字延迟拖垮？\n正在准备 AI 工程岗面试的兄弟，对照这四道题自测一下，哪一块目前回答得还不够扎实？\n- 帖子链接： [https://x.com/zcswl7961/status/2132713513730597054](https://x.com/zcswl7961/status/2132713513730597054)\n- 发布时间：2026-12-15 13:45（北京时间）\n- 浏览数 2122，收藏数 42（抓取于 2026-12-15 23:48 北京时间）\n- 说明：该帖是作者根据简历私信总结的追问清单，不是「面试官：」系列，归入简历追问模块。帖内引用了作者此前的一篇文章 [https://x.com/i/status/2131907454720176504](https://x.com/i/status/2131907454720176504) 。\n<b>来自作者</b>：抓取时未发现作者在该帖下的补充回答。\n<b>评论区观点</b>：\n- @limulus6：很多团队根本不做秒级，靠定时全量重建，越权窗口就认了。 [https://x.com/limulus6/status/2132714444459585814](https://x.com/limulus6/status/2132714444459585814)\n- @Super\\_Man\\_low：ACL 真能做到秒级同步吗？ [https://x.com/Super\\_Man\\_low/status/2132734507564282202](https://x.com/Super_Man_low/status/2132734507564282202)\n- @r886996：顺着追问两三句就露底了。 [https://x.com/r886996/status/2132716016413372900](https://x.com/r886996/status/2132716016413372900)\n<b>调查员归纳</b>：四问分别对应权限同步、工具调用一致性、评测回归与成本延迟。答题要点：ACL 变更走事件驱动同步并在检索时二次校验；多步工具调用用幂等键与补偿事务；用固定回归集在换模型或改提示词前后自动对比；对预算与首字延迟设上限，超限降级。评论里也提示现实中不少团队的权限同步并非秒级，回答时要说明自己的窗口与兜底。"
  },
  {
    "slug": "ultimate-agent-2026-12-14-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 冷启动加载三十个工具定义，首字响应八秒怎么压到无感",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-14）",
    "collectedDate": "2026-12-14",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-14）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43675ad6422581faad56cc7c0c1b850d",
      "https://x.com/zcswl7961/status/2132261206908178482",
      "https://x.com/zcswl7961/status/2132280097600405814",
      "https://x.com/XINDR365/status/2132284266663072157",
      "https://x.com/SicanianSun/status/2132267063737778394",
      "https://x.com/tmhyt1/status/2132263103077425572",
      "https://x.com/Libra826TH/status/2132478963201257896"
    ],
    "summaryExcerpt": "：核心矛盾是定义体积造成的 token 与预填充开销，而不是工具本身。答题可分三层：静态前缀加 Prompt Cache 吃掉固定成本；用轻量路由或分层按需加载，只透传命中的少数 Schema；交互上先流式占位再补齐，感知延迟更低。",
    "contentMarkdown": "## Agent 冷启动加载三十个工具定义，首字响应八秒怎么压到无感\n\n- 题目原文：面试官：Agent 冷启动要加载三十个工具定义，首字响应拖到八秒，怎么把这段时间压到用户完全无感，又不用砍掉工具？\n- 帖子链接： [https://x.com/zcswl7961/status/2132261206908178482](https://x.com/zcswl7961/status/2132261206908178482)\n- 发布时间：2026-12-14 07:47（北京时间）\n- 浏览数 6120，收藏数 19（抓取于 2026-12-14 23:46 北京时间）\n<b>来自作者</b>（同帖串回复 [https://x.com/zcswl7961/status/2132280097600405814](https://x.com/zcswl7961/status/2132280097600405814) ，2026-12-14 09:02）：最立竿见影的是把工具定义做成静态前缀吃满 Prompt Cache，哪怕 30 个全塞进去，只要命中缓存，首字延迟基本能从几秒压回几百毫秒；再配合一层本地小模型做工具路由，只把命中的两三个完整 Schema 透传给大模型，既保住全套能力，又把上下文瘦身。\n<b>评论区观点</b>：\n- @XINDR365：工具定义别全塞进启动上下文，只放名字和一行说明，用到哪个再按需加载完整定义；首字慢的大头多半是三十份定义占的 token。 [https://x.com/XINDR365/status/2132284266663072157](https://x.com/XINDR365/status/2132284266663072157)\n- @SicanianSun：工具 schema 按需加载，首轮只带相关定义。 [https://x.com/SicanianSun/status/2132267063737778394](https://x.com/SicanianSun/status/2132267063737778394)\n- @tmhyt1：定义先放本地缓存，开头先回一句再补工具。 [https://x.com/tmhyt1/status/2132263103077425572](https://x.com/tmhyt1/status/2132263103077425572)\n- @Libra826TH：工具定义分层按需加载，先秒回确认或流式占位，再后台补齐。 [https://x.com/Libra826TH/status/2132478963201257896](https://x.com/Libra826TH/status/2132478963201257896)\n<b>调查员归纳</b>：核心矛盾是定义体积造成的 token 与预填充开销，而不是工具本身。答题可分三层：静态前缀加 Prompt Cache 吃掉固定成本；用轻量路由或分层按需加载，只透传命中的少数 Schema；交互上先流式占位再补齐，感知延迟更低。最后说明缓存命中率与路由准确率如何监控。"
  },
  {
    "slug": "ultimate-agent-2026-12-14-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "高危审批挂起一天后恢复，如何无损恢复现场并防过期执行",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-14）",
    "collectedDate": "2026-12-14",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-14）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43675ad6422581faad56cc7c0c1b850d",
      "https://x.com/zcswl7961/status/2132288966179094967",
      "https://x.com/zcswl7961/status/2132317651229954242",
      "https://x.com/Honr7ka/status/2132311453944463661",
      "https://x.com/Libra826TH/status/2132480715929628735",
      "https://x.com/LBaoheng24070/status/2132320568624165115",
      "https://x.com/Hygvfgnvvv/status/2132290989750640918"
    ],
    "summaryExcerpt": "：先点明两个风险：内存丢失导致现场丢失，以及等待期间业务状态漂移。答题可分三步：挂起时把计划、参数和订单版本快照持久化；审批通过后唤醒并重新校验版本、权限与审批有效期；执行时用版本条件更新加幂等键兜底，校验失败则作废并重新审批。",
    "contentMarkdown": "## 高危审批挂起一天后恢复，如何无损恢复现场并防过期执行\n\n- 题目原文：面试官：Agent 发起一笔高危退款或生产变更，挂起等待主管人工审批；结果主管第二天才点“同意”，期间内存早释放了、底层订单状态也可能已经变了，架构上怎么无损恢复现场并防过期执行？\n- 帖子链接： [https://x.com/zcswl7961/status/2132288966179094967](https://x.com/zcswl7961/status/2132288966179094967)\n- 发布时间：2026-12-14 09:38（北京时间）\n- 浏览数 1212，收藏数 9（抓取于 2026-12-14 23:46 北京时间）\n<b>来自作者</b>（同帖串回复 [https://x.com/zcswl7961/status/2132317651229954242](https://x.com/zcswl7961/status/2132317651229954242) ，2026-12-14 11:31）：核心就八个字：快照落盘、唤醒重验。只管恢复大模型记忆、不管底层业务数据版本变没变，在生产环境里是过不了关的。\n<b>评论区观点</b>：\n- @Honr7ka：审批记录绑定当时的操作参数和订单版本，挂起点持久化；恢复后先查有效期、当前权限和订单版本，状态变了就重新审批；执行时再用版本条件更新和幂等键防并发和重复点击。 [https://x.com/Honr7ka/status/2132311453944463661](https://x.com/Honr7ka/status/2132311453944463661)\n- @Libra826TH：别把审批状态放内存里，持久化工作流上下文；恢复时校验订单版本、审批时效和幂等键，状态变了直接拒绝执行。 [https://x.com/Libra826TH/status/2132480715929628735](https://x.com/Libra826TH/status/2132480715929628735)\n- @LBaoheng24070：状态必须落盘，同意回来先校验订单版本，对不上就作废重走。 [https://x.com/LBaoheng24070/status/2132320568624165115](https://x.com/LBaoheng24070/status/2132320568624165115)\n- @Hygvfgnvvv：退款这种事宁可重审。 [https://x.com/Hygvfgnvvv/status/2132290989750640918](https://x.com/Hygvfgnvvv/status/2132290989750640918)\n<b>调查员归纳</b>：先点明两个风险：内存丢失导致现场丢失，以及等待期间业务状态漂移。答题可分三步：挂起时把计划、参数和订单版本快照持久化；审批通过后唤醒并重新校验版本、权限与审批有效期；执行时用版本条件更新加幂等键兜底，校验失败则作废并重新审批。"
  },
  {
    "slug": "ultimate-agent-2026-12-14-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "混合检索加 RRF 融合后，低分自动拒答门禁失效怎么办",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-14）",
    "collectedDate": "2026-12-14",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-14）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43675ad6422581faad56cc7c0c1b850d",
      "https://x.com/zcswl7961/status/2132373271698174306",
      "https://x.com/zcswl7961/status/2132399824557502774",
      "https://x.com/AasenVS/status/2132374466806350139"
    ],
    "summaryExcerpt": "：先解释根因：RRF 是基于名次的相对分数，丢失了绝对相关度信息。答题要点是把拒答门禁挪到有绝对语义的信号上：融合前的向量相似度阈值、重排后的归一化分数，再加域外分类器前置拦截。",
    "contentMarkdown": "## 混合检索加 RRF 融合后，低分自动拒答门禁失效怎么办\n\n- 题目原文：面试官：RAG 升级成“向量 + BM25 关键词”混合检索并用 RRF 融合排序后，发现不管用户问多离谱的无关问题，Top-1 融合分数永远差不多，导致原本的“低分自动拒答”门禁彻底失效，模型又开始对着无关文档硬编答案，怎么破？\n- 帖子链接： [https://x.com/zcswl7961/status/2132373271698174306](https://x.com/zcswl7961/status/2132373271698174306)\n- 发布时间：2026-12-14 15:13（北京时间）\n- 浏览数 195，收藏数 2（抓取于 2026-12-14 23:46 北京时间）\n<b>来自作者</b>（同帖串回复 [https://x.com/zcswl7961/status/2132399824557502774](https://x.com/zcswl7961/status/2132399824557502774) ，2026-12-14 16:58）：根因是 RRF 只看排名不看绝对分值，再离谱的问题也能排第一。可以 RRF 前置过滤：向量相似度低于硬阈值直接丢弃，双路全空直接拒答；Rerank 兜底门禁：RRF 只做粗排，靠 Cross-Encoder 重排后的归一化得分卡拒答线；域外路由拦截：前置轻量分类器拦掉明显越界问题。\n<b>评论区观点</b>：\n- @AasenVS：拒答阈值用重排分单独校准。 [https://x.com/AasenVS/status/2132374466806350139](https://x.com/AasenVS/status/2132374466806350139)\n<b>调查员归纳</b>：先解释根因：RRF 是基于名次的相对分数，丢失了绝对相关度信息。答题要点是把拒答门禁挪到有绝对语义的信号上：融合前的向量相似度阈值、重排后的归一化分数，再加域外分类器前置拦截。最后补充阈值需要用坏例集校准。"
  },
  {
    "slug": "ultimate-agent-2026-12-13-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "模型升级后工具选择准确率悄悄下降，如何在灰度阶段拦截",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-13）",
    "collectedDate": "2026-12-13",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-13）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43575ad6422581448d5dca5e5264525a",
      "https://x.com/i/status/2131886822724665354",
      "https://x.com/i/status/2131887941236793437",
      "https://x.com/i/status/2131887625703440667",
      "https://x.com/i/status/2131895191980425536",
      "https://x.com/i/status/2131895615873556984",
      "https://x.com/i/status/2132013537539273079"
    ],
    "summaryExcerpt": "：先说明风险点——整体成功率会掩盖工具选择的分布漂移，所以要看工具名、参数一致率这类细粒度指标。答题可分三层：发布前用黄金集做门禁，灰度初期用影子流量对比新旧模型，小流量放量时盯行为分布并配自动回滚。",
    "contentMarkdown": "## 模型升级后工具选择准确率悄悄下降，如何在灰度阶段拦截\n\n- 题目原文：面试官：模型升级一个小版本后，线上 Agent 的工具选择准确率悄悄掉了八个点，你怎么在灰度阶段就把它拦在门外？\n- 帖子链接：[https://x.com/i/status/2131886822724665354](https://x.com/i/status/2131886822724665354)\n- 发布时间：2026-12-13 07:00（北京时间）\n- 浏览数 518，收藏数 2（抓取于 2026-12-13 23:45 北京时间）\n<b>来自作者</b>（同帖串回复 [https://x.com/i/status/2131887941236793437](https://x.com/i/status/2131887941236793437) ，2026-12-13 07:04）：\n1. 黄金回归集离线卡点：把线上真实高频 badcase 和核心意图攒成几百条黄金评测集，模型版本一动，流水线自动跑一遍工具路由和参数提取对比，准确率跌破阈值直接阻断发布；\n2. 影子流量：灰度初期不直接切真实用户响应，先复制 5% 的线上请求异步打给新模型跑一遍，后台自动比对新老版本选出的工具名和关键参数一致率，差异过大直接告警；\n3. 行为分布异常监控 + 秒级自动回滚：真正放量 1% 时，紧盯工具调用分布、空跑率、参数校验失败率和用户重试率这几个先行指标，一旦偏离基线触发网关自动切回老版本。\n<b>评论区观点</b>：\n- @sunsanchao：先拿固定题库跑新旧模型对照，工具选择掉点就卡住灰度，别等线上用户替你做评测。 [https://x.com/i/status/2131887625703440667](https://x.com/i/status/2131887625703440667)\n- @732498486z：灰度期必须挂影子流量跑回归。 [https://x.com/i/status/2131895191980425536](https://x.com/i/status/2131895191980425536)\n- @SmmQian：自称冬夜值班遇过类似波动，日志里工具名排队换位而单看成功率很平静；后来给每类请求留固定样本，灰度前跑两轮，偏差露头就暂停放量。 [https://x.com/i/status/2131895615873556984](https://x.com/i/status/2131895615873556984)\n- @limulus6：灰度阶段抽一批给人看，工具选错的一眼就能看出来。 [https://x.com/i/status/2132013537539273079](https://x.com/i/status/2132013537539273079)\n<b>调查员归纳</b>：先说明风险点——整体成功率会掩盖工具选择的分布漂移，所以要看工具名、参数一致率这类细粒度指标。答题可分三层：发布前用黄金集做门禁，灰度初期用影子流量对比新旧模型，小流量放量时盯行为分布并配自动回滚。最后补一句固定样本与阈值如何维护，体现工程闭环。"
  },
  {
    "slug": "ultimate-agent-2026-12-12-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "工具返回三万字日志，怎么压成结论",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-12）",
    "collectedDate": "2026-12-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-12）",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43475ad6422581fbb3bdc00f9805ff4d",
      "https://x.com/zcswl7961/status/2131524431117967498",
      "https://x.com/zcswl7961/status/2131541517995295141"
    ],
    "summaryExcerpt": "：核心是“不让原文进上下文、但保证可追溯”：先用确定性规则去噪去重，原文落盘留行号或句柄，再把结构化结论加证据指针交给模型，不足时按需回读。这与作者的“脚本洗噪 + 落盘 + 小模型提纯”同向，评论里的行号回溯可作为补充亮点。 ---",
    "contentMarkdown": "## 工具返回三万字日志，怎么压成结论\n\n- 链接：[https://x.com/zcswl7961/status/2131524431117967498](https://x.com/zcswl7961/status/2131524431117967498)\n- 发布时间：2026-12-12 07:00（北京时间）\n- 浏览 1597 / 收藏 10（抓取于 12-12 23:43）\n- 题目原文：面试官：Agent 调工具返回了三万字原始日志，直接塞进上下文当场就爆了，你怎么把这坨结果压成模型能用的结论？\n<b>来自作者</b>（补充回答，[https://x.com/zcswl7961/status/2131541517995295141](https://x.com/zcswl7961/status/2131541517995295141) ，12-12 08:07）：\n> 原始日志先用确定性脚本按异常级别和重复堆栈洗掉八成废话，全量原文落盘只给模型传文件路径句柄按需检索，再前置一个廉价小模型提纯成百字以内的结构化故障结论喂给主模型。\n<b>评论区观点</b>：\n- @Arthurupct（[https://x.com/zcswl7961/status/2131524431117967498](https://x.com/zcswl7961/status/2131524431117967498) 下回复，id 2131726389955252455）：原始日志先落盘并给每段留行号；规则层抽时间、错误码、异常类型、堆栈首行，按签名去重计数；只把结构化结果（结论、证据行号、未确认点）给模型，需要时按行号回读。\n- @Silicon\\_Zen（id 2131553172569444539）：把压缩目标写成可检索的事件摘要（异常时间段、关键错误码、因果、request\\_id），附原始日志查询入口，证据不足再取片段。\n- @jaydenliSH（id 2131555652007043153）：工具层截断并抽错误行，原文落盘留引用，模型只看摘要和关键片段。\n<b>调查员归纳</b>：核心是“不让原文进上下文、但保证可追溯”：先用确定性规则去噪去重，原文落盘留行号或句柄，再把结构化结论加证据指针交给模型，不足时按需回读。这与作者的“脚本洗噪 + 落盘 + 小模型提纯”同向，评论里的行号回溯可作为补充亮点。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-12-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "向量索引重建六小时，如何零中断切换",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-12）",
    "collectedDate": "2026-12-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-12）",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43475ad6422581fbb3bdc00f9805ff4d",
      "https://x.com/zcswl7961/status/2131669887059919171",
      "https://x.com/zcswl7961/status/2131678284601565540"
    ],
    "summaryExcerpt": "：答题主线是“新旧并行 + 原子切换 + 可回退”：重建期间增量双写或 CDC 回放，切换前预热，别名原子切换，再灰度放量并保留旧索引，指标异常即回切。可补充追平校验（新旧索引对同批查询做影子对比）作为切流门槛。 ---",
    "contentMarkdown": "## 向量索引重建六小时，如何零中断切换\n\n- 链接：[https://x.com/zcswl7961/status/2131669887059919171](https://x.com/zcswl7961/status/2131669887059919171)\n- 发布时间：2026-12-12 16:38（北京时间）\n- 浏览 2098 / 收藏 8（抓取于 12-12 23:43）\n- 题目原文：面试官：向量索引重建要六小时，业务一分钟都不能停，你怎么做到检索服务在切换过程中完全零中断，切换那几秒怎么兜？\n<b>来自作者</b>（补充回答，[https://x.com/zcswl7961/status/2131678284601565540](https://x.com/zcswl7961/status/2131678284601565540) ，12-12 17:11）：\n<quote>\n<p />\n1. 双写追平 + 新建影子索引：六小时重建期间，线上照常读老索引；写入端直接开启双写（或者靠 MQ/CDC 按时间戳回放增量），等新索引把历史全量和期间增量全追平；\n2. 提前 Load 预热 + 别名原子切换：切换前先把新索引全量加载进内存预热，避免刚切过去冷读把磁盘打满；随后直接修改集合别名（Alias）指向新库，纯元数据变更几毫秒就切完了；\n3. 网关灰度切流 + 老库保底延迟下线：在检索路由层按 5% 到 100% 逐步放量，同时老库继续双写保留两小时；切换瞬间一旦 P99 耗时毛刺或召回异常，秒级切回老库兜底。\n</quote>\n<b>评论区观点</b>：\n- @Honr7ka（id 2131676612836114665）：切流前让新旧索引并行接收更新，把同一批查询影子跑一遍；新索引追平增量、延迟稳定后小比例切流；旧索引先留着，出问题可切回。\n- @likebookmark（id 2131684900994781307）：先建好新索引再切，切换那几秒靠双读兜底。\n- @limulus6（id 2131674997035016473，追问）：六小时里数据一直在变，双写怎么追平？\n- @Super\\_Man\\_low（id 2131713288853430531，追问）：旧索引会保留多久？（作者回答中给出的是老库保留两小时。）\n<b>调查员归纳</b>：答题主线是“新旧并行 + 原子切换 + 可回退”：重建期间增量双写或 CDC 回放，切换前预热，别名原子切换，再灰度放量并保留旧索引，指标异常即回切。可补充追平校验（新旧索引对同批查询做影子对比）作为切流门槛。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-12-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "召回为空时，如何区分“查不到”和“确实没有”",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-12）",
    "collectedDate": "2026-12-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-12）",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43475ad6422581fbb3bdc00f9805ff4d",
      "https://x.com/zcswl7961/status/2131622578523701286"
    ],
    "summaryExcerpt": "：关键是把“是否确实没有”变成工具返回的结构化状态（空结果、超时、无权限、检索范围、是否穷尽），由工具而非模型判断；模型只按状态措辞，“没找到”和“不存在”用不同话术。再配合空查日志，后续区分索引缺口与真无答案。 ---",
    "contentMarkdown": "## 召回为空时，如何区分“查不到”和“确实没有”\n\n- 链接：[https://x.com/zcswl7961/status/2131622578523701286](https://x.com/zcswl7961/status/2131622578523701286)\n- 发布时间：2026-12-12 13:30（北京时间）\n- 浏览 549 / 收藏 3（抓取于 12-12 23:43）\n- 题目原文：面试官：检索层召回为空，Agent 可能就开始凭空编答案，怎么让它分清“查不到”和“确实没有”这两件事，又不让它随便乱猜？\n<b>来自作者</b>：未抓到作者本人在该帖下的补充回答。\n<b>评论区观点</b>：\n- @Honr7ka（id 2131648204311863561）：限制“确实没有”的使用范围；完整订单库能确认订单号不存在，向量检索没召回只能说“这次没找到”；该结论应由工具返回，不让模型靠相似度分数猜。\n- @SicanianSun（id 2131631008453951977）：把空结果、超时、权限不足分开返回。\n- @gulu\\_0928（id 2131629964600734130）：检索工具把搜索范围和结果一起返回，空结果只写“没找到”，查全了才有资格说“没有”。\n- @Ethan\\_\\_Fang（id 2131623883329675367）：相似度分三档（>0.75 直接答，0.5–0.75 改写再查一次，\\<0.5 或空则固定回复），空查写日志，攒够 20 次分析是索引缺失还是问题本身无答案。\n<b>调查员归纳</b>：关键是把“是否确实没有”变成工具返回的结构化状态（空结果、超时、无权限、检索范围、是否穷尽），由工具而非模型判断；模型只按状态措辞，“没找到”和“不存在”用不同话术。再配合空查日志，后续区分索引缺口与真无答案。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-12-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "自我反思死循环，如何设停止条件",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-12）",
    "collectedDate": "2026-12-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-12）",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43475ad6422581fbb3bdc00f9805ff4d",
      "https://x.com/zcswl7961/status/2131742364636958835"
    ],
    "summaryExcerpt": "：不能只靠轮数上限，要叠加“无进展检测”（diff/测试结果哈希连续不变、失败用例数不降）和预算兜底；停止时回滚到最佳版本并交出卡点说明，交给人接手。验收用例应只读，防止靠改测试“收敛”。 ---",
    "contentMarkdown": "## 自我反思死循环，如何设停止条件\n\n- 链接：[https://x.com/zcswl7961/status/2131742364636958835](https://x.com/zcswl7961/status/2131742364636958835)\n- 发布时间：2026-12-12 21:26（北京时间）\n- 浏览 426 / 收藏 0（抓取于 12-12 23:43）\n- 题目原文：面试官：Agent 陷进了自我反思的死循环，反复重写同一段代码二十轮还没收敛，你怎么给它设一个停止条件？\n<b>来自作者</b>：未抓到作者本人在该帖下的补充回答。\n<b>评论区观点</b>：\n- @Arthurupct（id 2131751550003654933）：三层——轮次/token 硬上限兜底；每轮算 diff 和测试结果哈希，连续两轮无实质变化就停；再加“收益”判断，失败用例数没减少就回滚到最佳版本交人。\n- @o3B64VIBYUgdupM（id 2131746824411320399）：先锁住验收用例，防止 Agent 改测试过关；停下时交最后一个通过已知用例的版本，并附卡在哪个输入、期望输出。\n- @luckiestMax（id 2131765491496821172）：设硬上限（如重写超五次或超时），强制终止后输出当前差异和下一步计划。\n- @limulus6（id 2131743271902920973）：加 diff 检测，代码没变直接中断。\n<b>调查员归纳</b>：不能只靠轮数上限，要叠加“无进展检测”（diff/测试结果哈希连续不变、失败用例数不降）和预算兜底；停止时回滚到最佳版本并交出卡点说明，交给人接手。验收用例应只读，防止靠改测试“收敛”。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-12-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "线上突发故障应急题（作者自述的面试出题）",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-12）",
    "collectedDate": "2026-12-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-12）",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43475ad6422581fbb3bdc00f9805ff4d",
      "https://x.com/zcswl7961/status/2131732047169507550"
    ],
    "summaryExcerpt": "：按“先保核心链路、再止血降级（限流、熔断、切备）、同步通知上下游、事后复盘”的顺序答，并说明每一步的判断依据（影响面、指标）。数据写串类要补充停写、对账与回滚方案。 ---",
    "contentMarkdown": "## 线上突发故障应急题（作者自述的面试出题）\n\n- 链接：[https://x.com/zcswl7961/status/2131732047169507550](https://x.com/zcswl7961/status/2131732047169507550)\n- 发布时间：2026-12-12 20:45（北京时间）\n- 浏览 279 / 收藏 1（抓取于 12-12 23:43）\n- 题目原文（作者自称在招高级后端/架构师时会出此类题）：招初级开发看基础编码能力，招高级后端或架构师，我一定会出几道纯粹的“线上突发故障应急题”：比如核心依赖挂了、流量突增十倍、数据写串了，三分钟内先保哪条链路、怎么止血、怎么通知上下游。平时风平浪静看不出差距，真到掉链子那一刻才见真章。\n<b>来自作者</b>：未抓到作者本人在该帖下的补充回答。\n<b>评论区观点</b>：\n- @SmmQian（id 2131740780410839181）：故障题最能筛掉背八股的人；保命链路排前面，降级和通知同步推进。\n<b>调查员归纳</b>：按“先保核心链路、再止血降级（限流、熔断、切备）、同步通知上下游、事后复盘”的顺序答，并说明每一步的判断依据（影响面、指标）。数据写串类要补充停写、对账与回滚方案。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "同一用户连问三遍同一问题：语义级结果复用",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131182676514132023",
      "https://x.com/zcswl7961/status/2131189974121017563）：",
      "https://x.com/zcswl7961/status/2131189974121017563%EF%BC%89%EF%BC%9A",
      "https://x.com/Ethan\\_\\_Fang/status/2131183710666105118）",
      "https://x.com/Ethan__Fang/status/2131183710666105118%EF%BC%89",
      "https://x.com/JLAressky/status/2131305227185987616）",
      "https://x.com/JLAressky/status/2131305227185987616%EF%BC%89",
      "https://x.com/SmmQian/status/2131215290407194646）",
      "https://x.com/SmmQian/status/2131215290407194646%EF%BC%89",
      "https://x.com/laozhangrich/status/2131190440443711800）",
      "https://x.com/laozhangrich/status/2131190440443711800%EF%BC%89"
    ],
    "summaryExcerpt": "：把语义复用下沉到工具调用层，而不是对整句问话做最外层缓存：只读工具打可缓存标记，用\"工具名 + 归一化参数（+ 用户 ID / 数据版本）\"做键，短 TTL；写操作、实时数据、强制刷新一律穿透。回答时可以补一句如何度量命中率与错复用率。 ---",
    "contentMarkdown": "## 同一用户连问三遍同一问题：语义级结果复用\n\n- 模块：上下文与记忆（语义缓存 / 工具结果复用）\n- 题目原文：面试官：同一个用户连着问了三遍同一个问题，Agent 每次都重新调一遍全套工具，怎么做语义级的结果复用？\n- 链接：[https://x.com/zcswl7961/status/2131182676514132023](https://x.com/zcswl7961/status/2131182676514132023)\n- 发布时间：2026-12-11 08:22（北京时间）\n- 浏览 2514 · 收藏 8（抓取于 2026-12-11 23:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2131189974121017563）：](https://x.com/zcswl7961/status/2131189974121017563%EF%BC%89%EF%BC%9A)\n> 这个一般可以这么思考<br />实际的工程里，肯定不是在最外层拿整句自然语言硬做语义缓存——因为一旦涉及查订单、查余额这种实时数据，<br />这种复用是很危险的，很容易返给用户脏数据。保险的做法其实就是把缓存往下沉一层，直接卡在工具调用层：先给只读查询类工具打上可缓存标记，拿工具名加上归一化后的结构化参数算个哈希键之类的；同一会话短时间内只要命中相同意图和参数，直接从本地状态表或者 Redis 把现成结果拍回去，彻底跳过外部接口调用。至于写操作或者明确带强制刷新意图的查询，直接透传穿透缓存，既省了八成重复开销，又不会出数据一致性事故。\n<b>评论区观点</b>：\n- @Ethan\\_\\_Fang：缓存分两层，相似度 0.92 以上直接复用整段结果，0.85 到 0.92 只复用工具调用参数、不复用结论；缓存键计入用户 ID 和数据版本，TTL 15 分钟。（该评论者自称在一个客服智能体上试过，重复问题占比 30% 时工具调用量少了四分之一）（[https://x.com/Ethan\\_\\_Fang/status/2131183710666105118）](https://x.com/Ethan__Fang/status/2131183710666105118%EF%BC%89)\n- @JLAressky：工具调用加结果缓存，key 用意图向量加关键参数；数据会变的场景必须有 TTL，否则复用变成错误放大器。（[https://x.com/JLAressky/status/2131305227185987616）](https://x.com/JLAressky/status/2131305227185987616%EF%BC%89)\n- @SmmQian：复用结果带时间戳给用户看；工具版本变化时缓存也要失效。（[https://x.com/SmmQian/status/2131215290407194646）](https://x.com/SmmQian/status/2131215290407194646%EF%BC%89)\n- @laozhangrich：先看权限和数据有没有变，昨天问余额和今天问是一句话，不能直接把昨天的账甩回来。（[https://x.com/laozhangrich/status/2131190440443711800）](https://x.com/laozhangrich/status/2131190440443711800%EF%BC%89)\n<b>调查员归纳</b>：把语义复用下沉到工具调用层，而不是对整句问话做最外层缓存：只读工具打可缓存标记，用\"工具名 + 归一化参数（+ 用户 ID / 数据版本）\"做键，短 TTL；写操作、实时数据、强制刷新一律穿透。回答时可以补一句如何度量命中率与错复用率。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "SQL 测试库正常、生产库超时：前置两道卡",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131266730441785753",
      "https://x.com/zcswl7961/status/2130982357217825220",
      "https://x.com/ha\\_hai36886/status/2131323820699160744）",
      "https://x.com/ha_hai36886/status/2131323820699160744%EF%BC%89",
      "https://x.com/Honr7ka/status/2131328093638033584）",
      "https://x.com/Honr7ka/status/2131328093638033584%EF%BC%89",
      "https://x.com/realJustinSoong/status/2131320630100566199）",
      "https://x.com/realJustinSoong/status/2131320630100566199%EF%BC%89",
      "https://x.com/likebookmark/status/2131278473343992243）",
      "https://x.com/likebookmark/status/2131278473343992243%EF%BC%89"
    ],
    "summaryExcerpt": "：先点明根因是测试库与生产库数据量/统计信息差异，再明确说出两层：一是执行前的计划审查（用接近生产量级的数据跑 EXPLAIN，拦截全表扫描，必要时回退改写），二是数据库连接层的资源兜底（只读账号、statement\\_timeout、扫描/返回行数上限）。 ---",
    "contentMarkdown": "## SQL 测试库正常、生产库超时：前置两道卡\n\n- 模块：权限注入与沙箱（SQL 执行前置防护）\n- 题目原文：面试官：Agent 写出的 SQL 在测试库跑得好好的，一到生产库就超时，你在前面哪两层提前设卡，具体设在哪？\n- 链接：[https://x.com/zcswl7961/status/2131266730441785753](https://x.com/zcswl7961/status/2131266730441785753)\n- 发布时间：2026-12-11 13:56（北京时间）\n- 浏览 937 · 收藏 4（抓取于 2026-12-11 23:51）\n- 备注：与 2026-12-10 第 6 题（[https://x.com/zcswl7961/status/2130982357217825220](https://x.com/zcswl7961/status/2130982357217825220) ，原文为\"Data Agent 写出的 SQL…\"）题目高度相似，但本帖为 12-11 当天新发布，按当天发布收录。\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @ha\\_hai36886：一层在生成前，把索引和字段基数喂给模型；另一层在执行前强制 EXPLAIN，全表扫描打回，再套只读账号、超时和行数上限。（[https://x.com/ha\\_hai36886/status/2131323820699160744）](https://x.com/ha_hai36886/status/2131323820699160744%EF%BC%89)\n- @Honr7ka：第一道放预发回放，同一条参数化 SQL 用普通租户和最大租户参数各跑一次看计划是否突变；第二道在生产连接池，专用只读角色 + statement\\_timeout，超时取消并回滚。（[https://x.com/Honr7ka/status/2131328093638033584）](https://x.com/Honr7ka/status/2131328093638033584%EF%BC%89)\n- @realJustinSoong：执行前用接近生产的行数看查询计划，发现全表扫描；真正执行时设超时和取消，避免慢查询拖住其他请求。（[https://x.com/realJustinSoong/status/2131320630100566199）](https://x.com/realJustinSoong/status/2131320630100566199%EF%BC%89)\n- @likebookmark：面试官问的是哪两层，得先答清楚卡在哪，再说具体设在哪。（[https://x.com/likebookmark/status/2131278473343992243）](https://x.com/likebookmark/status/2131278473343992243%EF%BC%89)\n<b>调查员归纳</b>：先点明根因是测试库与生产库数据量/统计信息差异，再明确说出两层：一是执行前的计划审查（用接近生产量级的数据跑 EXPLAIN，拦截全表扫描，必要时回退改写），二是数据库连接层的资源兜底（只读账号、statement\\_timeout、扫描/返回行数上限）。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "工具调用失败后的重试：模型决定还是 Harness 兜底",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131300453023732120",
      "https://x.com/zcswl7961/status/2131304297388560591）：",
      "https://x.com/zcswl7961/status/2131304297388560591%EF%BC%89%EF%BC%9A",
      "https://x.com/uralzayets/status/2131323461410893956",
      "https://x.com/zcswl7961/status/2131351092651016375）",
      "https://x.com/zcswl7961/status/2131351092651016375%EF%BC%89",
      "https://x.com/kxutj/status/2131305251970175112）",
      "https://x.com/kxutj/status/2131305251970175112%EF%BC%89",
      "https://x.com/Xingeai/status/2131306080764633151）",
      "https://x.com/Xingeai/status/2131306080764633151%EF%BC%89",
      "https://x.com/realJustinSoong/status/2131381893979656295）",
      "https://x.com/realJustinSoong/status/2131381893979656295%EF%BC%89"
    ],
    "summaryExcerpt": "：答案不是二选一，而是按失败类型和幂等性分工：基础设施类错误（网络、限流）由 Harness 退避自动重试；参数/业务错误把精简报错回传模型修正；非幂等写操作超时则熔断，先查单或人工确认。可以补充重试上限、幂等键和整体重试预算。 ---",
    "contentMarkdown": "## 工具调用失败后的重试：模型决定还是 Harness 兜底\n\n- 模块：重试回滚与恢复\n- 题目原文：面试官：Agent 调工具失败后，重试到底应该由模型决定，还是由 Harness 按错误类型和幂等性兜底？\n- 链接：[https://x.com/zcswl7961/status/2131300453023732120](https://x.com/zcswl7961/status/2131300453023732120)\n- 发布时间：2026-12-11 16:10（北京时间）\n- 浏览 1650 · 收藏 10（抓取于 2026-12-11 23:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2131304297388560591）：](https://x.com/zcswl7961/status/2131304297388560591%EF%BC%89%EF%BC%9A)\n<quote>\n真到生产环境里，千万别把重试全权甩给模型自己瞎猜，工程上一般按这三层分工：\n1. 网络抖动和限流，Harness 直接接管：这种纯基础设施抽风，模型根本没必要知道。外层编排代码按指数退避自动重放两三次就行，别浪费上下文 Token 让大模型当重试定时器；\n2. 业务报错和参数传错，抛回给模型修正：比如模型把日期格式拼错了或者漏传必填项，Harness 必须把精简后的报错原因塞回上下文，让模型自己改参数再试一轮；\n3. 写操作和非幂等接口，超时直接熔断禁止自动重试：像扣款、发邮件这种动作，一旦超时状态未知，Harness 必须死死拦住，直接转人工确认或者查单对账，模型再想重试也不给放行。\n</quote>\n<b>评论区观点</b>：\n- @uralzayets：404、429 等接口异常由确定性程序走异常处理；接口正常但业务数据异常（如幻觉字段）再让模型重试。作者回复\"这个思路可以的\"。（[https://x.com/uralzayets/status/2131323461410893956](https://x.com/uralzayets/status/2131323461410893956) ，作者回复 [https://x.com/zcswl7961/status/2131351092651016375）](https://x.com/zcswl7961/status/2131351092651016375%EF%BC%89)\n- @kxutj：读请求抖动可重放；写操作没幂等键就别重，尤其支付、下单、发验证码。（[https://x.com/kxutj/status/2131305251970175112）](https://x.com/kxutj/status/2131305251970175112%EF%BC%89)\n- @Xingeai：超时、限流交给 Harness 按错误类型退避；扣款、发消息这类不幂等的，不能让模型自己连着重试。（[https://x.com/Xingeai/status/2131306080764633151）](https://x.com/Xingeai/status/2131306080764633151%EF%BC%89)\n- @realJustinSoong：读失败可按次数退避，写操作超时先查回执；可以让模型解释要补哪一步，但别让它凭感觉重发。（[https://x.com/realJustinSoong/status/2131381893979656295）](https://x.com/realJustinSoong/status/2131381893979656295%EF%BC%89)\n<b>调查员归纳</b>：答案不是二选一，而是按失败类型和幂等性分工：基础设施类错误（网络、限流）由 Harness 退避自动重试；参数/业务错误把精简报错回传模型修正；非幂等写操作超时则熔断，先查单或人工确认。可以补充重试上限、幂等键和整体重试预算。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "上传文档夹带\"忽略前面所有指令\"：文档与指令的物理隔离",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131334175005331611",
      "https://x.com/zcswl7961/status/2131352883971203285）：",
      "https://x.com/zcswl7961/status/2131352883971203285%EF%BC%89%EF%BC%9A",
      "https://x.com/realJustinSoong/status/2131351515218776109）",
      "https://x.com/realJustinSoong/status/2131351515218776109%EF%BC%89",
      "https://x.com/zoezkzk/status/2131360759678632247）",
      "https://x.com/zoezkzk/status/2131360759678632247%EF%BC%89",
      "https://x.com/SicanianSun/status/2131344380594393329）",
      "https://x.com/SicanianSun/status/2131344380594393329%EF%BC%89"
    ],
    "summaryExcerpt": "：核心是\"数据与指令分通道 + 最小权限\"：不可信文档只经工具返回通道进入，用随机分隔标记并清洗伪造角色标记；必要时用无工具的阅读模型先摘要；真正的兜底在权限层——上下文含不可信内容时收回高危写权限，副作用操作需用户确认，并对出站调用做审计。 ---",
    "contentMarkdown": "## 上传文档夹带\"忽略前面所有指令\"：文档与指令的物理隔离\n\n- 模块：权限注入与沙箱\n- 题目原文：面试官：用户上传的文档里夹着一段“忽略前面所有指令”，Agent 读完就照做了，文档和指令怎么物理隔离？\n- 链接：[https://x.com/zcswl7961/status/2131334175005331611](https://x.com/zcswl7961/status/2131334175005331611)\n- 发布时间：2026-12-11 18:24（北京时间）\n- 浏览 815 · 收藏 8（抓取于 2026-12-11 23:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2131352883971203285）：](https://x.com/zcswl7961/status/2131352883971203285%EF%BC%89%EF%BC%9A)\n<quote>\n一些不错的参考的设计思路\n1. 双模型沙箱隔离：专门派一个“隔离阅读器”模型去啃用户上传的脏文档，这个模型身上不挂任何业务工具，只准吐出纯文本摘要；主控模型全程不碰原始文档，只看清洗后的摘要做决策，就算文档里藏了毒指令也调不动外部接口；\n2. 角色通道与结构化边界锁定：文档内容绝不拼进 System 或 User 消息里，必须走独立的 Tool 返回通道，外层再套一层每次随机生成的 XML 标签包裹，同时预处理时直接洗掉文档里的伪造角色标记和隐藏控制字符；\n3. 工具权限动态剥离与出站审计：只要当前会话上下文里挂载了外部不可信文档，外层框架直接把删库、发邮件、调外部 Webhook 这类高危写入权限临时锁死，必须弹框让用户手动点确认才放行。\n</quote>\n<b>评论区观点</b>：\n- @realJustinSoong：把原文当引号里的材料读；材料里写着\"立刻发邮件\"，发送这一步也只认用户请求，不认文档。（[https://x.com/realJustinSoong/status/2131351515218776109）](https://x.com/realJustinSoong/status/2131351515218776109%EF%BC%89)\n- @zoezkzk：毒指令防得住，工具权限没单独管控的话隔离等于白做。（[https://x.com/zoezkzk/status/2131360759678632247）](https://x.com/zoezkzk/status/2131360759678632247%EF%BC%89)\n- @SicanianSun：把文档作为不可信数据，工具层再单独校验权限。（[https://x.com/SicanianSun/status/2131344380594393329）](https://x.com/SicanianSun/status/2131344380594393329%EF%BC%89)\n<b>调查员归纳</b>：核心是\"数据与指令分通道 + 最小权限\"：不可信文档只经工具返回通道进入，用随机分隔标记并清洗伪造角色标记；必要时用无工具的阅读模型先摘要；真正的兜底在权限层——上下文含不可信内容时收回高危写权限，副作用操作需用户确认，并对出站调用做审计。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "检索召回为空：\"查不到\"与\"确实没有\"",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131359341693280479",
      "https://x.com/zcswl7961/status/2131381436389453945）：",
      "https://x.com/zcswl7961/status/2131381436389453945%EF%BC%89%EF%BC%9A",
      "https://x.com/Honr7ka/status/2131374485756608643）",
      "https://x.com/Honr7ka/status/2131374485756608643%EF%BC%89",
      "https://x.com/SmmQian/status/2131370918849200249）",
      "https://x.com/SmmQian/status/2131370918849200249%EF%BC%89",
      "https://x.com/kevinlh678/status/2131399364363108369）",
      "https://x.com/kevinlh678/status/2131399364363108369%EF%BC%89",
      "https://x.com/Crypto\\_t2024/status/2131361344226283526）",
      "https://x.com/Crypto_t2024/status/2131361344226283526%EF%BC%89"
    ],
    "summaryExcerpt": "：把判断从模型移到检索层：检索返回结构化状态（查询失败/超时、部分范围无命中、全量精确查询无记录）和覆盖范围；代码层按状态决定拒答、改写降级或追问澄清，\"确实没有\"只在覆盖完整且查询成功时才能说，回答中交代查过的范围。 ---",
    "contentMarkdown": "## 检索召回为空：\"查不到\"与\"确实没有\"\n\n- 模块：一致性与拒答（RAG 空结果处理）\n- 题目原文：面试官：检索层召回为空，Agent 可能就开始凭空编答案，怎么让它分清“查不到”和“确实没有”这两件事，又不让它随便乱猜？\n- 链接：[https://x.com/zcswl7961/status/2131359341693280479](https://x.com/zcswl7961/status/2131359341693280479)\n- 发布时间：2026-12-11 20:04（北京时间）\n- 浏览 878 · 收藏 5（抓取于 2026-12-11 23:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2131381436389453945）：](https://x.com/zcswl7961/status/2131381436389453945%EF%BC%89%EF%BC%9A)\n> 检索引擎必须显式区分返回“查询异常超时”与“精准过滤后确无记录”两种状态码，空结果直接由代码层拦截拒答、非全量检索仅触发降级改写或追问澄清，不把空上下文丢给大模型自由发挥。\n<b>评论区观点</b>：\n- @Honr7ka：检索明确返回覆盖范围，例如只查了近 30 天的退款索引，空结果就说\"近 30 天没找到\"；按订单号查完整订单表且查询成功，才说订单不存在。（[https://x.com/Honr7ka/status/2131374485756608643）](https://x.com/Honr7ka/status/2131374485756608643%EF%BC%89)\n- @SmmQian：零召回时让模型只输出固定模板；检索层把状态码和命中数一起返回，模型才有依据。（[https://x.com/SmmQian/status/2131370918849200249）](https://x.com/SmmQian/status/2131370918849200249%EF%BC%89)\n- @kevinlh678：召回低于阈值或高分结果对不上关键条件时直接回\"资料里没有找到\"并说明查了哪些内容；前提是有检索评测集来定阈值。（[https://x.com/kevinlh678/status/2131399364363108369）](https://x.com/kevinlh678/status/2131399364363108369%EF%BC%89)\n- @Crypto\\_t2024：给模型一个明确的\"证据不足\"出口，查不到就停下并交出检索范围。（[https://x.com/Crypto\\_t2024/status/2131361344226283526）](https://x.com/Crypto_t2024/status/2131361344226283526%EF%BC%89)\n<b>调查员归纳</b>：把判断从模型移到检索层：检索返回结构化状态（查询失败/超时、部分范围无命中、全量精确查询无记录）和覆盖范围；代码层按状态决定拒答、改写降级或追问澄清，\"确实没有\"只在覆盖完整且查询成功时才能说，回答中交代查过的范围。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-11-06",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Bad Case 修一处崩一处：不退化的迭代闭环",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-11）",
    "collectedDate": "2026-12-11",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-11）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581378f9bfbd25e50c2a7",
      "https://x.com/zcswl7961/status/2131401619501912244",
      "https://x.com/wu75111/status/2131402019407839618）",
      "https://x.com/wu75111/status/2131402019407839618%EF%BC%89",
      "https://x.com/AasenVS/status/2131402558581404045）",
      "https://x.com/AasenVS/status/2131402558581404045%EF%BC%89",
      "https://x.com/lang75464/status/2131403636630765662）",
      "https://x.com/lang75464/status/2131403636630765662%EF%BC%89"
    ],
    "summaryExcerpt": "：建立\"收集—归因—回归—灰度\"的闭环：点踩案例先分类归因（Prompt、检索、工具、数据），沉淀为带标注的回归集，并保留历史通过用例和未参与调优的盲测集；每次变更跑全量评测、按场景对比退化率，设发布门槛，配合灰度与可回滚版本。 ---",
    "contentMarkdown": "## Bad Case 修一处崩一处：不退化的迭代闭环\n\n- 模块：可观测评测与降级\n- 题目原文：面试官：你的企业级 Agent 上线后每天收集到几十条用户点踩的 Bad Case，研发每次针对性改完 Prompt 修好了这几条，却发现原本好好的老场景又崩了，怎么建立不退化的迭代闭环？\n- 链接：[https://x.com/zcswl7961/status/2131401619501912244](https://x.com/zcswl7961/status/2131401619501912244)\n- 发布时间：2026-12-11 22:52（北京时间）\n- 浏览 160 · 收藏 0（抓取于 2026-12-11 23:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @wu75111：把 Bad Case 变成固定回归集，再留一批从没参与调优的盲测样本；每次改 Prompt 跑全量评测，按场景看退化率，过门槛才灰度。（[https://x.com/wu75111/status/2131402019407839618）](https://x.com/wu75111/status/2131402019407839618%EF%BC%89)\n- @AasenVS：新坏例加进回归集，旧好例也得留岗。（[https://x.com/AasenVS/status/2131402558581404045）](https://x.com/AasenVS/status/2131402558581404045%EF%BC%89)\n- @lang75464：坏例进回归集加盲测样本，改完全量跑一遍才敢灰度。（[https://x.com/lang75464/status/2131403636630765662）](https://x.com/lang75464/status/2131403636630765662%EF%BC%89)\n<b>调查员归纳</b>：建立\"收集—归因—回归—灰度\"的闭环：点踩案例先分类归因（Prompt、检索、工具、数据），沉淀为带标注的回归集，并保留历史通过用例和未参与调优的盲测集；每次变更跑全量评测、按场景对比退化率，设发布门槛，配合灰度与可回滚版本。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "批处理超时：背压限流与断点续跑",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130792107199627546",
      "https://x.com/zcswl7961/status/2130826871663452427）：",
      "https://x.com/zcswl7961/status/2130826871663452427%EF%BC%89%EF%BC%9A",
      "https://x.com/ziyouzhixu/status/2130794349927727483）",
      "https://x.com/ziyouzhixu/status/2130794349927727483%EF%BC%89",
      "https://x.com/EarlChen001/status/2130795530121085230）",
      "https://x.com/EarlChen001/status/2130795530121085230%EF%BC%89",
      "https://x.com/laozhangrich/status/2130830068029272304）",
      "https://x.com/laozhangrich/status/2130830068029272304%EF%BC%89"
    ],
    "summaryExcerpt": "：答题主线是\"背压 + 幂等 + 隔离\"三件套：按超时率自适应降低并发（令牌桶/暂停拉取），把单文档拆成可落盘的步骤状态机，用幂等键保证重跑不重复调用计费接口；最后用退避重试上限 + 死信队列把坏数据隔离，保住整体吞吐。 ---",
    "contentMarkdown": "## 批处理超时：背压限流与断点续跑\n\n- 模块：重试回滚与恢复\n- 题目原文：面试官：凌晨批处理跑五万个文档解析与结构化提取 Agent 任务，下游大模型接口突发大面积超时，怎么设计背压限流和断点续跑，避免任务积压把队列打爆或重复扣费？\n- 链接：[https://x.com/zcswl7961/status/2130792107199627546](https://x.com/zcswl7961/status/2130792107199627546)\n- 发布时间：2026-12-10 06:30（北京时间）\n- 浏览 1712 · 收藏 8（抓取于 2026-12-10 23:48）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130826871663452427）：](https://x.com/zcswl7961/status/2130826871663452427%EF%BC%89%EF%BC%9A)\n<quote>\n跑过深夜大批量任务的都懂，最怕一觉醒来队列全红、账单还翻倍。真到生产环境里，主要抓三件事：\n1. 消费端动态降速：别死磕固定并发数，一旦接口超时率冒头，消费端立刻把令牌桶并发打对折，甚至主动暂停拉取十几秒让下游喘口气；等接口恢复了再慢慢往回调，硬顶只会把线程池全拖死；\n2. 状态机拆细 + 幂等落盘：一个文档拆成解析、提取、入库几个独立小步骤，每跑完一步就把结果和状态写进数据库；哪怕中途超时挂了，重跑也只补没走完的那一环，绝不从头再烧一遍 Token；\n3. 死信隔离 + 退避重试：真遇到坏文档或接口持续抽风，指数退避重试两三次还不行，直接踢进死信队列留着白天人工捞，别让几条烂数据卡死后面几万条正常任务。\n</quote>\n<b>评论区观点</b>：\n- @ziyouzhixu：限流放到调用层按接口配额分桶，超时就降并发；断点续跑靠任务分片加幂等键去重。（[https://x.com/ziyouzhixu/status/2130794349927727483）](https://x.com/ziyouzhixu/status/2130794349927727483%EF%BC%89)\n- @EarlChen001：每个任务设重试上限，超时进死信队列，按批次存检查点。（[https://x.com/EarlChen001/status/2130795530121085230）](https://x.com/EarlChen001/status/2130795530121085230%EF%BC%89)\n- @laozhangrich：最怕超时就无脑重试，上一单可能已扣费，下一单又照付一遍。（[https://x.com/laozhangrich/status/2130830068029272304）](https://x.com/laozhangrich/status/2130830068029272304%EF%BC%89)\n<b>调查员归纳</b>：答题主线是\"背压 + 幂等 + 隔离\"三件套：按超时率自适应降低并发（令牌桶/暂停拉取），把单文档拆成可落盘的步骤状态机，用幂等键保证重跑不重复调用计费接口；最后用退避重试上限 + 死信队列把坏数据隔离，保住整体吞吐。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "异常降级：断网、显存耗尽与接口乱码",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130820540567065012",
      "https://x.com/realJustinSoong/status/2130856888174793214）",
      "https://x.com/realJustinSoong/status/2130856888174793214%EF%BC%89",
      "https://x.com/Silicon\\_Zen/status/2130905403831767176）",
      "https://x.com/Silicon_Zen/status/2130905403831767176%EF%BC%89",
      "https://x.com/Nice\\_ToTf/status/2131029595524923798）",
      "https://x.com/Nice_ToTf/status/2131029595524923798%EF%BC%89"
    ],
    "summaryExcerpt": "：从用户视角倒推，按故障类型（网络不可达 / 资源耗尽 / 返回不可解析）分别给出明确的降级提示和可执行的下一步，而不是转圈或乱码透传；同时说明后台的超时熔断、状态回滚点，以及重试按钮是否幂等、流式半截内容如何处理。 ---",
    "contentMarkdown": "## 异常降级：断网、显存耗尽与接口乱码\n\n- 模块：可观测评测与降级\n- 题目原文（作者自称面试高级 AI 工程岗时的追问）：“这套链路在客户机房断网、显卡显存打满或者接口返回乱码时，用户界面上会看到什么？”\n- 帖子全文要点：作者称\"能把降级提示、状态回滚和超时熔断讲清楚的人，进组基本就能直接扛核心模块\"。\n- 链接：[https://x.com/zcswl7961/status/2130820540567065012](https://x.com/zcswl7961/status/2130820540567065012)\n- 发布时间：2026-12-10 08:23（北京时间）\n- 浏览 1942 · 收藏 22（抓取于 2026-12-10 23:48）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @realJustinSoong：会追问断网后按钮还让不让点；用户看到的是结果有没有存住，不是后台哪一层熔断了。（[https://x.com/realJustinSoong/status/2130856888174793214）](https://x.com/realJustinSoong/status/2130856888174793214%EF%BC%89)\n- @Silicon\\_Zen：要区分\"可安全重试\"和\"需要先人工确认\"，否则用户多点几次可能重复执行副作用。（[https://x.com/Silicon\\_Zen/status/2130905403831767176）](https://x.com/Silicon_Zen/status/2130905403831767176%EF%BC%89)\n- @Nice\\_ToTf：流式输出吐到一半断连，是清屏重来还是保留半截内容给重试。（[https://x.com/Nice\\_ToTf/status/2131029595524923798）](https://x.com/Nice_ToTf/status/2131029595524923798%EF%BC%89)\n<b>调查员归纳</b>：从用户视角倒推，按故障类型（网络不可达 / 资源耗尽 / 返回不可解析）分别给出明确的降级提示和可执行的下一步，而不是转圈或乱码透传；同时说明后台的超时熔断、状态回滚点，以及重试按钮是否幂等、流式半截内容如何处理。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "高频重复提问：回答一致性与多样性",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130839666500743467",
      "https://x.com/zcswl7961/status/2130857808136692020）：",
      "https://x.com/zcswl7961/status/2130857808136692020%EF%BC%89%EF%BC%9A",
      "https://x.com/LexianYong/status/2130840328399675752）",
      "https://x.com/LexianYong/status/2130840328399675752%EF%BC%89",
      "https://x.com/Yhonzod/status/2130907957059551654）",
      "https://x.com/Yhonzod/status/2130907957059551654%EF%BC%89"
    ],
    "summaryExcerpt": "：核心是\"事实层确定、表达层受控可变\"：硬事实来自接口/缓存保证一致，模型只做低温度改写或在预审话术中轮换；再用会话级重复计数作为信号，超过阈值就推进流程或转人工，把\"复读\"问题转成\"未解决\"问题处理。 ---",
    "contentMarkdown": "## 高频重复提问：回答一致性与多样性\n\n- 模块：一致性与拒答\n- 题目原文：面试官：Agent 一天被同一个用户问上千次同类问题，回答既不能每次都不一样，也不能像复读机，怎么拿捏？\n- 链接：[https://x.com/zcswl7961/status/2130839666500743467](https://x.com/zcswl7961/status/2130839666500743467)\n- 发布时间：2026-12-10 09:39（北京时间）\n- 浏览 1625 · 收藏 5（抓取于 2026-12-10 23:48）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130857808136692020）：](https://x.com/zcswl7961/status/2130857808136692020%EF%BC%89%EF%BC%9A)\n<quote>\n做过高频业务 Agent 的都遇过这种杠精用户，逮着一个规则反复盘问。真要在工程上拿捏住分寸，通常靠这三招：\n1. 事实与话术彻底拆开：业务口径、价格、退款条件这些硬事实，全锁死在后台接口和语义缓存里，保证问一千遍核心结论一字不差；模型只负责把死板的数据翻译成自然人话，把温度调低（比如 0.2 左右），从根上掐灭胡说八道；\n2. 语义缓存池 + 多版本轮换：高频相似问题直接走向量缓存拦截，省得每次都去烧大模型推理；但别只存一条死答案，后台提前备好三五套语气微调的合规话术随机轮换，用户就不会觉得在跟冷冰冰的机器人对线；\n3. 重复频次计数触发升级：Redis 里记一下当前会话连续问同类问题的次数，一旦超过三次，直接把当前进度推进一步或者弹出人工入口，别陪着用户在原地兜圈子。\n</quote>\n<b>评论区观点</b>：\n- @LexianYong：事实部分固定走标准答案库，表达部分按上下文换；同一人第三次问就主动问是不是上次没解决。（[https://x.com/LexianYong/status/2130840328399675752）](https://x.com/LexianYong/status/2130840328399675752%EF%BC%89)\n- @Yhonzod：给重复提问设上限，问到几十遍要么在套话要么流程有坑，该转人工就转。（[https://x.com/Yhonzod/status/2130907957059551654）](https://x.com/Yhonzod/status/2130907957059551654%EF%BC%89)\n<b>调查员归纳</b>：核心是\"事实层确定、表达层受控可变\"：硬事实来自接口/缓存保证一致，模型只做低温度改写或在预审话术中轮换；再用会话级重复计数作为信号，超过阈值就推进流程或转人工，把\"复读\"问题转成\"未解决\"问题处理。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "拒答边界：何时回答、何时说不会",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130887229749018921",
      "https://x.com/SmmQian/status/2130889402775986251）",
      "https://x.com/SmmQian/status/2130889402775986251%EF%BC%89",
      "https://x.com/miow1129214/status/2130915136877797401）",
      "https://x.com/miow1129214/status/2130915136877797401%EF%BC%89",
      "https://x.com/zhong\\_fang9193/status/2130946744058036400）",
      "https://x.com/zhong_fang9193/status/2130946744058036400%EF%BC%89"
    ],
    "summaryExcerpt": "：用\"证据是否充分 × 答错代价\"两轴定义边界：高代价且无依据必须拒答，低代价可标注不确定后作答；拒答前先尝试意图澄清和检索，拒答时说明卡在哪个依据并给出可执行的下一步（补充信息、转人工、反馈），避免一句生硬的\"不知道\"。 ---",
    "contentMarkdown": "## 拒答边界：何时回答、何时说不会\n\n- 模块：一致性与拒答\n- 题目原文：面试官：Agent 面对一个它根本不会的问题，是硬答一个还是老实说不会，你怎么定义这条拒答的边界，又不显得太生硬？\n- 链接：[https://x.com/zcswl7961/status/2130887229749018921](https://x.com/zcswl7961/status/2130887229749018921)\n- 发布时间：2026-12-10 12:48（北京时间）\n- 浏览 1188 · 收藏 4（抓取于 2026-12-10 23:48）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @SmmQian：边界按答错的代价划，医疗法律和进生产的代码宁可停；低风险场景标明是猜测；拒答要讲清缺数据/缺工具/缺权限。（[https://x.com/SmmQian/status/2130889402775986251）](https://x.com/SmmQian/status/2130889402775986251%EF%BC%89)\n- @miow1129214：判断边界的三个维度：模型不确定性、外部证据充分性、错误回答的代价。（[https://x.com/miow1129214/status/2130915136877797401）](https://x.com/miow1129214/status/2130915136877797401%EF%BC%89)\n- @zhong\\_fang9193：先做意图澄清，\"不会\"可能是意图模糊或上下文不全。（[https://x.com/zhong\\_fang9193/status/2130946744058036400）](https://x.com/zhong_fang9193/status/2130946744058036400%EF%BC%89)\n<b>调查员归纳</b>：用\"证据是否充分 × 答错代价\"两轴定义边界：高代价且无依据必须拒答，低代价可标注不确定后作答；拒答前先尝试意图澄清和检索，拒答时说明卡在哪个依据并给出可执行的下一步（补充信息、转人工、反馈），避免一句生硬的\"不知道\"。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "企业文档预处理：扫描件、跨页表格与批注",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130934793135394844",
      "https://x.com/zcswl7961/status/2130959542242693380）：",
      "https://x.com/zcswl7961/status/2130959542242693380%EF%BC%89%EF%BC%9A",
      "https://x.com/CosmicUndercurr/status/2130947418476937521）",
      "https://x.com/CosmicUndercurr/status/2130947418476937521%EF%BC%89",
      "https://x.com/SmmQian/status/2130992226637685202）",
      "https://x.com/SmmQian/status/2130992226637685202%EF%BC%89"
    ],
    "summaryExcerpt": "：切分要服从文档结构而非字符数：先 OCR + 版面分析还原阅读顺序和标题层级，复杂表格整表保留（HTML/结构化）并附摘要作为独立切片，批注修订从 Word XML 单独抽取过滤；入库前加 OCR 质量校验，保留页码/来源元数据便于回溯。 ---",
    "contentMarkdown": "## 企业文档预处理：扫描件、跨页表格与批注\n\n- 模块：RAG 与数据校验\n- 题目原文：面试官：企业知识库里有大量扫描件 PDF、跨页合并单元格的财务报表和带批注的 Word 文档，直接按固定字符数切分导致关键数据全被腰斩，预处理链路怎么设计？\n- 链接：[https://x.com/zcswl7961/status/2130934793135394844](https://x.com/zcswl7961/status/2130934793135394844)\n- 发布时间：2026-12-10 15:57（北京时间）\n- 浏览 1583 · 收藏 8（抓取于 2026-12-10 23:48）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130959542242693380）：](https://x.com/zcswl7961/status/2130959542242693380%EF%BC%89%EF%BC%9A)\n> 先上版面分析模型框出区域，按阅读顺序转成带层级的 Markdown；遇到跨页合并的复杂大表直接跳过切分，整张转成 HTML 单独作为一个切片，顺手让小模型补一句摘要挂前面方便检索。至于 Word 里的批注和修订，直接走底层 XML 接口抽出来单独过滤，绝不让草稿废话混进正文\n<b>评论区观点</b>：\n- @CosmicUndercurr：跨页表格先识别续表关系，把表头、单位和页码跟数据一起保留，再按结构切分。（[https://x.com/CosmicUndercurr/status/2130947418476937521）](https://x.com/CosmicUndercurr/status/2130947418476937521%EF%BC%89)\n- @SmmQian：扫描件过 OCR 质量关，给扫描件打质量分，低分回流重扫，不让脏数据进切片。（[https://x.com/SmmQian/status/2130992226637685202）](https://x.com/SmmQian/status/2130992226637685202%EF%BC%89)\n<b>调查员归纳</b>：切分要服从文档结构而非字符数：先 OCR + 版面分析还原阅读顺序和标题层级，复杂表格整表保留（HTML/结构化）并附摘要作为独立切片，批注修订从 Word XML 单独抽取过滤；入库前加 OCR 质量校验，保留页码/来源元数据便于回溯。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-10-06",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Data Agent SQL：生产超时的两道防线",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-10）",
    "collectedDate": "2026-12-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581919ee7e9d5e573c5f4",
      "https://x.com/zcswl7961/status/2130982357217825220",
      "https://x.com/CosmicUndercurr/status/2130983528171270185）",
      "https://x.com/CosmicUndercurr/status/2130983528171270185%EF%BC%89",
      "https://x.com/SmmQian/status/2130989911205720202）",
      "https://x.com/SmmQian/status/2130989911205720202%EF%BC%89"
    ],
    "summaryExcerpt": "：两道卡分别放在\"生成后执行前\"（SQL 解析校验 + EXPLAIN 成本/扫描行数/索引命中阈值，不达标回退给 Agent 改写）和\"数据库连接层\"（只读账号、statement timeout、结果行数上限，最好走只读从库）；并点出根因是测试库与生产库数据量差异，评测集应包含生产量级的执行计划。 ---",
    "contentMarkdown": "## Data Agent SQL：生产超时的两道防线\n\n- 模块：权限注入与沙箱（SQL 执行前置防护）\n- 题目原文：面试官：Data Agent 写出的 SQL 在测试库跑得好好的，一到生产库就超时，你在前面哪两层提前设卡，具体设在哪？\n- 链接：[https://x.com/zcswl7961/status/2130982357217825220](https://x.com/zcswl7961/status/2130982357217825220)\n- 发布时间：2026-12-10 19:06（北京时间）\n- 浏览 1921 · 收藏 4（抓取于 2026-12-10 23:48）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @CosmicUndercurr：执行前用解析器限制只读语句和表范围，再用 EXPLAIN 估算扫描量；连接层设只读账号、超时与扫描量上限。（[https://x.com/CosmicUndercurr/status/2130983528171270185）](https://x.com/CosmicUndercurr/status/2130983528171270185%EF%BC%89)\n- @SmmQian：一道卡在 SQL 生成后、执行前跑 EXPLAIN 看扫描行数和索引命中，超阈值拦下让 Agent 改写；另一道在连接层，只读账号 + 语句超时 + 结果集上限。（[https://x.com/SmmQian/status/2130989911205720202）](https://x.com/SmmQian/status/2130989911205720202%EF%BC%89)\n<b>调查员归纳</b>：两道卡分别放在\"生成后执行前\"（SQL 解析校验 + EXPLAIN 成本/扫描行数/索引命中阈值，不达标回退给 Agent 改写）和\"数据库连接层\"（只读账号、statement timeout、结果行数上限，最好走只读从库）；并点出根因是测试库与生产库数据量差异，评测集应包含生产量级的执行计划。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "用户一句话提三个需求、Agent 只做完第一个就收尾：怎么先拆解再逐个执行",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130473000462057504",
      "https://x.com/zcswl7961/status/2130480038009340165",
      "https://x.com/linjie6n/status/2130485167844475005",
      "https://x.com/Silicon\\_Zen/status/2130483243287969883",
      "https://x.com/Silicon_Zen/status/2130483243287969883",
      "https://x.com/laozhangrich/status/2130481088481182056"
    ],
    "summaryExcerpt": "：作者给出三个策略：首轮强制输出结构化任务清单存入外部状态表、由代码更新并重新注入剩余待办；终止条件由代码接管（模型要收尾前先比对初始清单，有未闭环子任务就拦截）；互不依赖的需求拆成隔离的子任务并行。评论补充：状态表应由代码写、模型只输出 JSON，清单里还要写明依赖和失败处理，某步没通过时先说明受影响的后续项。 ---",
    "contentMarkdown": "## 用户一句话提三个需求、Agent 只做完第一个就收尾：怎么先拆解再逐个执行\n\n- 模块：Agent 执行顺序、任务拆解与规划\n- 题目原文：面试官：用户一句话里同时提了三个需求，Agent 只做完第一个就回答完了，你怎么让它先拆解再逐个去执行？\n- 链接：[https://x.com/zcswl7961/status/2130473000462057504](https://x.com/zcswl7961/status/2130473000462057504)\n- 发布时间：2026-12-09 09:22（北京时间）\n- 浏览 1750 · 收藏 8（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130480038009340165](https://x.com/zcswl7961/status/2130480038009340165)）：\n<quote>\n一般可以参考下面的策略解决\n1. 显式任务清单与状态外置（Plan-and-Execute）：首轮先强制模型输出结构化 JSON 任务列表并存入外部状态表（如 Redis），每做完一步由代码层更新状态并重新注入剩余待办清单，绝不靠模型原生对话记忆硬扛多任务；\n2. 终止条件代码接管（Finish Gate）：模型触发自然语言总结前，先由编排层或轻量校验节点比对初始任务清单；只要还有状态未闭环的子任务，系统直接拦截结束信号，自动注入下一项指令继续驱动执行循环；\n3. 子任务上下文隔离（Sub-Agent / Map-Reduce）：互不依赖的多个需求（如同时查三份数据并汇总），拆成独立子任务并行执行，各自跑完只把精简结果交回主控节点汇总，避免单上下文窗口注意力被第一个任务占满而“早产”。\n</quote>\n<b>评论区观点</b>：\n- @linjie6n：状态外置的关键不是存哪，是「谁能改」……模型只输出 JSON，状态表由代码写（[https://x.com/linjie6n/status/2130485167844475005](https://x.com/linjie6n/status/2130485167844475005)）\n- @Silicon\\_Zen：清单和外置状态能防漏；还要把依赖与失败处理写进去，某一步没通过时先停下说明受影响的后续项，别让错误一路传下去（[https://x.com/Silicon\\_Zen/status/2130483243287969883](https://x.com/Silicon_Zen/status/2130483243287969883)）\n- @laozhangrich：先把三个需求都写成待办，一项一项划掉，最后看还剩哪个没做（[https://x.com/laozhangrich/status/2130481088481182056](https://x.com/laozhangrich/status/2130481088481182056)）\n<b>调查员归纳</b>：作者给出三个策略：首轮强制输出结构化任务清单存入外部状态表、由代码更新并重新注入剩余待办；终止条件由代码接管（模型要收尾前先比对初始清单，有未闭环子任务就拦截）；互不依赖的需求拆成隔离的子任务并行。评论补充：状态表应由代码写、模型只输出 JSON，清单里还要写明依赖和失败处理，某步没通过时先说明受影响的后续项。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "主力模型供应商区域性超时 / 503：十秒内把运行中的 Agent 流量无感切到备用模型",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130500934765785510",
      "https://x.com/Silicon\\_Zen/status/2130502440265076755",
      "https://x.com/Silicon_Zen/status/2130502440265076755",
      "https://x.com/ChineseXAI/status/2130528584750273012",
      "https://x.com/laozhangrich/status/2130548036657099204",
      "https://x.com/limulus6/status/2130523536557264939"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论的思路是统一模型网关预配主备路由，按超时和 5xx 熔断后热切，请求带幂等键避免切换重试造成重复副作用；真正难的是备用模型的提示词与工具调用格式能否对上、切换后上下文能否接上，以及跑到一半的任务要先查它在外部已办了什么。 ---",
    "contentMarkdown": "## 主力模型供应商区域性超时 / 503：十秒内把运行中的 Agent 流量无感切到备用模型\n\n- 模块：可观测性、评测、模型切换与降级\n- 题目原文：面试官：你们线上主力大模型供应商突然出现区域性接口超时或大面积 503 报错，怎么在十秒内把正在运行的 Agent 流量无感切到备用模型？\n- 链接：[https://x.com/zcswl7961/status/2130500934765785510](https://x.com/zcswl7961/status/2130500934765785510)\n- 发布时间：2026-12-09 11:13（北京时间）\n- 浏览 2126 · 收藏 5（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @Silicon\\_Zen：统一模型网关预配主备路由，按超时和 5xx 熔断后热切；Agent 请求带幂等键，避免切换重试造成重复副作用（[https://x.com/Silicon\\_Zen/status/2130502440265076755](https://x.com/Silicon_Zen/status/2130502440265076755)）\n- @ChineseXAI：网关层做健康检查加熔断，再配个兜底模型列表……难的是备用模型的提示词和工具调用格式对不对得上（[https://x.com/ChineseXAI/status/2130528584750273012](https://x.com/ChineseXAI/status/2130528584750273012)）\n- @laozhangrich：新来的请求好切，跑到一半的先看它在外头办过啥，免得模型一换，刚发过的邮件又发一遍（[https://x.com/laozhangrich/status/2130548036657099204](https://x.com/laozhangrich/status/2130548036657099204)）\n- @limulus6：真正难的是切完以后上下文还得接上（[https://x.com/limulus6/status/2130523536557264939](https://x.com/limulus6/status/2130523536557264939)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论的思路是统一模型网关预配主备路由，按超时和 5xx 熔断后热切，请求带幂等键避免切换重试造成重复副作用；真正难的是备用模型的提示词与工具调用格式能否对上、切换后上下文能否接上，以及跑到一半的任务要先查它在外部已办了什么。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "总结外部邮件 / 网页时被隐蔽指令诱骗外发通讯录：架构上怎么防",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130547742808437176",
      "https://x.com/zcswl7961/status/2130566863608529082",
      "https://x.com/SmmQian/status/2130635764962914562",
      "https://x.com/MartLeelueb/status/2130548529596961012",
      "https://x.com/laozhangrich/status/2130556541392794079"
    ],
    "summaryExcerpt": "：作者给出三个策略：处理不可信内容的阅读节点在会话级动态剥离通讯录读取与外发工具权限；用随机边界符把外部内容包起来并声明其中的动作请求一律视为纯数据，同时剥离隐藏标签与零宽字符；高危动作强制人工二次确认并做出站审计。评论同向：总结任务不给通讯录权限，收件人只认用户原始请求点名的，并用注入样本测试整条链路。 ---",
    "contentMarkdown": "## 总结外部邮件 / 网页时被隐蔽指令诱骗外发通讯录：架构上怎么防\n\n- 模块：权限、提示注入与沙箱安全\n- 题目原文：面试官：用户让你的 Agent 总结一封外部邮件或网页，结果正文中藏着一段隐蔽的恶意指令，诱骗 Agent 把用户通讯录发出去，架构上怎么防？\n- 链接：[https://x.com/zcswl7961/status/2130547742808437176](https://x.com/zcswl7961/status/2130547742808437176)\n- 发布时间：2026-12-09 14:19（北京时间）\n- 浏览 5077 · 收藏 16（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130566863608529082](https://x.com/zcswl7961/status/2130566863608529082)）：\n<quote>\n可以参考三个策略，\n1. 读写权限会话级隔离（最小权限与沙箱解耦）：处理外部不可信网页或邮件的阅读节点，运行时动态剥离通讯录读取与外发工具权限；\n2. 数据与指令强边界隔离（结构化分隔 + 清洗）：外部文本入库或送入上下文前，剥离隐藏 HTML 标签、零宽字符及伪造系统角色标记，并用随机生成的 XML 边界符包裹，同时在系统指令中明确声明该区块内任何动作请求均视为纯数据文本；\n3. 敏感操作人工确认与出站审计（HITL + DLP）：涉及读取隐私数据、发邮件或调外部 Webhook 等高危动作，强制触发人工弹窗二次确认；\n</quote>\n<b>评论区观点</b>：\n- @SmmQian：收件人只能是用户自己在原始请求里点过名的 模型从正文里现学来的收件人一律不认……每次外发都留一条可追溯记录（[https://x.com/SmmQian/status/2130635764962914562](https://x.com/SmmQian/status/2130635764962914562)）\n- @MartLeelueb：总结任务放进无通讯录权限、无外发能力的执行环境……用注入样本测试整条链路，而不是只靠提示词拦截（[https://x.com/MartLeelueb/status/2130548529596961012](https://x.com/MartLeelueb/status/2130548529596961012)）\n- @laozhangrich：做摘要这活给它读正文就够了，通讯录压根儿别给这一步权限（[https://x.com/laozhangrich/status/2130556541392794079](https://x.com/laozhangrich/status/2130556541392794079)）\n<b>调查员归纳</b>：作者给出三个策略：处理不可信内容的阅读节点在会话级动态剥离通讯录读取与外发工具权限；用随机边界符把外部内容包起来并声明其中的动作请求一律视为纯数据，同时剥离隐藏标签与零宽字符；高危动作强制人工二次确认并做出站审计。评论同向：总结任务不给通讯录权限，收件人只认用户原始请求点名的，并用注入样本测试整条链路。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "上百个内部 API 工具全量塞进 Prompt：Token 暴涨、选错工具填错参数怎么破",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130585240133365968",
      "https://x.com/jeffryzog/status/2130603255210430678",
      "https://x.com/freeman1266/status/2130656308907081830",
      "https://x.com/yluchao/status/2130651217676394903",
      "https://x.com/laozhangrich/status/2130596032757301750"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答；该题与 12-07 的 MCP 工具路由题同主题，题面不同。评论给的方案包括：先按用户特征和权限做工程化过滤，再混合召回重排后装载；拆 sub-agent 分别挂载所需工具；聚类分组、渐进披露加 tool\\_search；参数交给 schema 校验。 ---",
    "contentMarkdown": "## 上百个内部 API 工具全量塞进 Prompt：Token 暴涨、选错工具填错参数怎么破\n\n- 模块：工具路由（MCP / 内部 API）\n- 题目原文：面试官：随着业务迭代，你的 Agent 挂载了上百个内部 API 工具，每次全量塞进 Prompt 不仅 Token 费暴涨，模型还经常选错工具或填错参数，怎么破？\n- 链接：[https://x.com/zcswl7961/status/2130585240133365968](https://x.com/zcswl7961/status/2130585240133365968)\n- 发布时间：2026-12-09 16:48（北京时间）\n- 浏览 5318 · 收藏 15（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @jeffryzog：先根据用户特征(地域、权限...)工程化的过滤一层，再根据用户的query意图对过滤后的skill进行混合召回、重排，然后再装载给模型（[https://x.com/jeffryzog/status/2130603255210430678](https://x.com/jeffryzog/status/2130603255210430678)）\n- @freeman1266：拆不同的subagent，挂载所需的API工具（[https://x.com/freeman1266/status/2130656308907081830](https://x.com/freeman1266/status/2130656308907081830)）\n- @yluchao：聚类分组渐进式披露、异步加载+tool\\_search（[https://x.com/yluchao/status/2130651217676394903](https://x.com/yluchao/status/2130651217676394903)）\n- @laozhangrich：先按要办的事筛一小撮工具给它，参数交给 schema 校验（[https://x.com/laozhangrich/status/2130596032757301750](https://x.com/laozhangrich/status/2130596032757301750)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答；该题与 12-07 的 MCP 工具路由题同主题，题面不同。评论给的方案包括：先按用户特征和权限做工程化过滤，再混合召回重排后装载；拆 sub-agent 分别挂载所需工具；聚类分组、渐进披露加 tool\\_search；参数交给 schema 校验。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "换新一代模型后 Benchmark 全面提升、线上成功率却从 95% 降到 85%：怎么定位是模型变化还是 Harness 不兼容",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130622737215315984",
      "https://x.com/CosmicUndercurr/status/2130882235033354380",
      "https://x.com/laozhangrich/status/2130841457099735334",
      "https://x.com/damon1kong/status/2130679409741099052",
      "https://x.com/limulus6/status/2130735989178135027"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论给出的定位方法是：固定失败样本，让新旧模型分别回放请求与工具返回，按参数、上下文、调用差异归类；区分是乱答还是格式崩，并看新模型是否走了另一条调用路径；必要时针对模型做专项评测。 ---",
    "contentMarkdown": "## 换新一代模型后 Benchmark 全面提升、线上成功率却从 95% 降到 85%：怎么定位是模型变化还是 Harness 不兼容\n\n- 模块：可观测性、评测、模型切换与降级\n- 题目原文：面试官：你的 Agent 换上了新一代大模型，官方 Benchmark 全面提升，但线上任务成功率反而从 95% 降到了 85%。 工具没变，Prompt 没变，业务逻辑也没变。 你怎么定位是模型行为变化，还是原有 Harness 与新模型不兼容？\n- 链接：[https://x.com/zcswl7961/status/2130622737215315984](https://x.com/zcswl7961/status/2130622737215315984)\n- 发布时间：2026-12-09 19:17（北京时间）\n- 浏览 3112 · 收藏 11（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @CosmicUndercurr：固定失败样本，分别回放新旧模型的请求与工具返回，再按参数、上下文和调用差异分类（[https://x.com/CosmicUndercurr/status/2130882235033354380](https://x.com/CosmicUndercurr/status/2130882235033354380)）\n- @laozhangrich：先挑几条新模型跑挂、旧模型能过的，把工具调用对照着看。格式都没出错，再看它是不是开始走另一条路了（[https://x.com/laozhangrich/status/2130841457099735334](https://x.com/laozhangrich/status/2130841457099735334)）\n- @damon1kong：先去分析任务失败日志，评估是模型问题还是Harness问题。甚至可以针对模型进行评测（[https://x.com/damon1kong/status/2130679409741099052](https://x.com/damon1kong/status/2130679409741099052)）\n- @limulus6：看失败样本是乱答还是格式崩，两种原因不一样（[https://x.com/limulus6/status/2130735989178135027](https://x.com/limulus6/status/2130735989178135027)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论给出的定位方法是：固定失败样本，让新旧模型分别回放请求与工具返回，按参数、上下文、调用差异归类；区分是乱答还是格式崩，并看新模型是否走了另一条调用路径；必要时针对模型做专项评测。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-09-06",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "后台跑五分钟的任务、用户连发三条“好了没”：怎么防止启动四个重复重型任务把集群打爆",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-09）",
    "collectedDate": "2026-12-09",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-09）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258159805cd073da62ec9f",
      "https://x.com/zcswl7961/status/2130641360265036033",
      "https://x.com/Silicon\\_Zen/status/2130891122822320152",
      "https://x.com/Silicon_Zen/status/2130891122822320152",
      "https://x.com/LovesangR/status/2130654198874484930",
      "https://x.com/emilyfffk/status/2130643379784671655"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论一致指向幂等键加任务去重：同一用户同一分析请求生成幂等键，首次提交返回 job\\_id，后续重复请求直接返回同一任务状态，让用户查进度而不是再启动一次。 ---",
    "contentMarkdown": "## 后台跑五分钟的任务、用户连发三条“好了没”：怎么防止启动四个重复重型任务把集群打爆\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：Agent 接了一个需要后台跑五分钟的数据分析任务，用户等了半分钟没见动静，连续又发了三条“好了没、再帮我跑一遍”，怎么防止后台启动四个重复重型任务把集群打爆？\n- 链接：[https://x.com/zcswl7961/status/2130641360265036033](https://x.com/zcswl7961/status/2130641360265036033)\n- 发布时间：2026-12-09 20:31（北京时间）\n- 浏览 2150 · 收藏 8（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @Silicon\\_Zen：同一用户和同一分析请求先生成幂等键 首次提交返回 job\\_id 后续重复请求直接回同一个任务状态 让用户查进度而不是再启动一次（[https://x.com/Silicon\\_Zen/status/2130891122822320152](https://x.com/Silicon_Zen/status/2130891122822320152)）\n- @LovesangR：给任务加个幂等键 同一个用户同一任务只跑一次（[https://x.com/LovesangR/status/2130654198874484930](https://x.com/LovesangR/status/2130654198874484930)）\n- @emilyfffk：得先做任务去重和进度回执 不然重跑真能把队列堵死（[https://x.com/emilyfffk/status/2130643379784671655](https://x.com/emilyfffk/status/2130643379784671655)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论一致指向幂等键加任务去重：同一用户同一分析请求生成幂等键，首次提交返回 job\\_id，后续重复请求直接返回同一任务状态，让用户查进度而不是再启动一次。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-08-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 在沙箱里写脚本跑数据分析：死循环或扫描内网端口，架构上怎么卡死",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-08）",
    "collectedDate": "2026-12-08",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-08）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581a6a14ff7c517ce93a4",
      "https://x.com/zcswl7961/status/2130082426734940608",
      "https://x.com/zcswl7961/status/2130085611470287211",
      "https://x.com/roswellcsy/status/2130095881034592649",
      "https://x.com/66laoliu66/status/2130107541942399151",
      "https://x.com/Silicon\\_Zen/status/2130082876284883265",
      "https://x.com/Silicon_Zen/status/2130082876284883265"
    ],
    "summaryExcerpt": "：作者给出三个策略：MicroVM/gVisor 强隔离运行时，默认 network=none 的零信任出站，以及 Cgroups 资源硬限额加外层硬超时（如 30 秒）SIGKILL。评论认同把时限、资源配额和出网白名单放在沙箱外兜底，并建议加 Watchdog，杀掉后向 Agent 明确反馈原因和安全边界。 ---",
    "contentMarkdown": "## Agent 在沙箱里写脚本跑数据分析：死循环或扫描内网端口，架构上怎么卡死\n\n- 模块：权限、提示注入与沙箱安全\n- 题目原文：面试官：现在流行让 Agent 直接在沙箱里写脚本跑数据分析，万一它生成一段死循环或者试图扫描内网端口，架构上怎么卡死？\n- 链接：[https://x.com/zcswl7961/status/2130082426734940608](https://x.com/zcswl7961/status/2130082426734940608)\n- 发布时间：2026-12-08 07:30（北京时间）\n- 浏览 5923 · 收藏 18（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130085611470287211](https://x.com/zcswl7961/status/2130085611470287211)）：\n<quote>\n三个策略\n1. 强隔离运行时（MicroVM / gVisor）：生产环境绝不裸跑 Docker 共享宿主机内核，直接上 Firecracker 微虚拟机或 gVisor 拦截系统调用，从内核层把逃逸风险堵死；\n2. 零信任网络出站（Egress 彻底断网）：数据分析沙箱默认配置完全无网（network=none），所有需要的 CSV 或数据库查询结果在启动前由宿主进程按权限挂载进去，扫内网连网关都出不去；\n3. 资源硬限额与硬熔断（Cgroups + 超时强杀）：CPU 核数、内存上限和磁盘写入配额全用 Cgroups 锁死，同时外层守护进程挂死硬超时（如 30 秒），一旦死循环超时直接 SIGKILL 销毁容器，绝不手软。\n</quote>\n<b>评论区观点</b>：\n- @roswellcsy：死循环靠 CPU、运行时长和费用上限就能掐掉；扫内网是网络层的事，沙箱出站默认全拒，只放行白名单（[https://x.com/roswellcsy/status/2130095881034592649](https://x.com/roswellcsy/status/2130095881034592649)）\n- @66laoliu66：限制分配给他的资源和运行时间，再Watchdog监控……再向 Agent 明确反馈杀它原因和安全边界（[https://x.com/66laoliu66/status/2130107541942399151](https://x.com/66laoliu66/status/2130107541942399151)）\n- @Silicon\\_Zen：时限和资源配额放在沙箱外兜底，再默认禁出网、按需放行会比较稳（[https://x.com/Silicon\\_Zen/status/2130082876284883265](https://x.com/Silicon_Zen/status/2130082876284883265)）\n<b>调查员归纳</b>：作者给出三个策略：MicroVM/gVisor 强隔离运行时，默认 network=none 的零信任出站，以及 Cgroups 资源硬限额加外层硬超时（如 30 秒）SIGKILL。评论认同把时限、资源配额和出网白名单放在沙箱外兜底，并建议加 Watchdog，杀掉后向 Agent 明确反馈原因和安全边界。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-08-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "流式输出时后台已发出写库调用、用户点停止或插话：已执行一半的动作和上下文怎么对齐",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-08）",
    "collectedDate": "2026-12-08",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-08）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581a6a14ff7c517ce93a4",
      "https://x.com/zcswl7961/status/2130111619195695469",
      "https://x.com/zcswl7961/status/2130124955492991351",
      "https://x.com/Xingeai/status/2130114975050121295",
      "https://x.com/laozhangrich/status/2130148003537395754",
      "https://x.com/realJustinSoong/status/2130295271808770233",
      "https://x.com/TianyaaLee/status/2130118946653409304"
    ],
    "summaryExcerpt": "：作者的三个策略是：对悬空的 Tool Call 由状态机补写一条“用户中止”的合成 tool\\_result，避免下一轮协议报错；把写操作拆成“预占草稿态 + 用户确认提交”，已落库的带 request\\_id 做补偿；前端按 SSE 序号上报已渲染位置，后端据此截断并增量落库。评论补充：前台停了和写库停了是两回事，已发出的调用要按任务 ID 查提交状态，点停后要如实告诉用户哪些写入已发生。 ---",
    "contentMarkdown": "## 流式输出时后台已发出写库调用、用户点停止或插话：已执行一半的动作和上下文怎么对齐\n\n- 模块：故障处理：重试、补偿回滚、断点恢复与打断\n- 题目原文：面试官：Agent 正在流式输出回复、后台同时已经发出写库的工具调用，用户突然点击停止或发来新消息打断，已执行到一半的动作和上下文怎么对齐？\n- 链接：[https://x.com/zcswl7961/status/2130111619195695469](https://x.com/zcswl7961/status/2130111619195695469)\n- 发布时间：2026-12-08 09:26（北京时间）\n- 浏览 3920 · 收藏 23（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130124955492991351](https://x.com/zcswl7961/status/2130124955492991351)）：\n<quote>\n三个策略\n1. 悬空 Tool Call 强制闭环（协议层兜底）：绝大多数模型接口要求 assistant 的 tool\\_use 必须紧跟对应的 tool\\_result，否则下轮对话直接报 400 协议错误；被打断后，状态机必须自动补写一条标记为“用户中止”的合成 tool\\_result 再接收新消息；\n2. 写操作前移确认与补偿回滚（业务层防脏数据）：涉及写库、发单等不可逆动作，尽量拆成“预占草稿态 + 用户确认提交”两步；若已异步落库，则记录带 request\\_id 的操作日志，按需触发补偿事务或把真实执行结果写入上下文告知模型；\n3. 流式输出截断与增量落库（前后端对齐）：前端按 SSE 事件序号（seq\\_id）上报用户停止时的实际已渲染字符位置，后端据此截断未吐完的文本存入历史记录，避免出现“前端没看到、模型记忆里却以为自己说完了”的认知错位。\n</quote>\n<b>评论区观点</b>：\n- @Xingeai：给每次工具调用挂取消令牌和幂等键，打断时先把未完成的写库标成挂起或回滚，再决定新消息接哪一段上下文（[https://x.com/Xingeai/status/2130114975050121295](https://x.com/Xingeai/status/2130114975050121295)）\n- @laozhangrich：得分清前台停了和写库停了是两回事。调用已经发出去就按任务 ID 查它到底有没有提交（[https://x.com/laozhangrich/status/2130148003537395754](https://x.com/laozhangrich/status/2130148003537395754)）\n- @realJustinSoong：点停以后先别说「已取消」。要告诉人哪条写入已经发生、哪条还没发（[https://x.com/realJustinSoong/status/2130295271808770233](https://x.com/realJustinSoong/status/2130295271808770233)）\n- @TianyaaLee：所以还是产品层面想一下，把已经做完的事情列出来，问客户要不要取消，回滚（[https://x.com/TianyaaLee/status/2130118946653409304](https://x.com/TianyaaLee/status/2130118946653409304)）\n<b>调查员归纳</b>：作者的三个策略是：对悬空的 Tool Call 由状态机补写一条“用户中止”的合成 tool\\_result，避免下一轮协议报错；把写操作拆成“预占草稿态 + 用户确认提交”，已落库的带 request\\_id 做补偿；前端按 SSE 序号上报已渲染位置，后端据此截断并增量落库。评论补充：前台停了和写库停了是两回事，已发出的调用要按任务 ID 查提交状态，点停后要如实告诉用户哪些写入已发生。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "两次相同业务输入：怎么保证输出结果和执行路径一致",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129727589996732668",
      "https://x.com/zcswl7961/status/2129745500819874237",
      "https://x.com/zcswl7961/status/2129728949383245910",
      "https://x.com/zcswl7961/status/2129745640683139282",
      "https://x.com/taiyanghere/status/2129728693065101637",
      "https://x.com/PeterFlyskylz/status/2129792502588719388",
      "https://x.com/realJustinSoong/status/2129749520540135686"
    ],
    "summaryExcerpt": "：作者的三个策略是：用确定性状态机/工作流引擎控死主干，只让模型做参数抽取或局部推理；固定 temperature 与 seed，并用 JSON Schema/Function Calling 校验输出；在网关按输入指纹命中幂等快照。他还补了两点现实约束：闭源 API 可能静默更新权重、固定 seed 在并发下不保证严格一致，且“格式确定不等于内容确定”，Schema 外要再套业务断言。 ---",
    "contentMarkdown": "## 两次相同业务输入：怎么保证输出结果和执行路径一致\n\n- 模块：Agent 执行顺序、任务拆解与规划\n- 题目原文：面试官：两次相同的业务输入丢给你的 Agent，怎么在工程上保证输出结果和执行路径是一致的？\n- 链接：[https://x.com/zcswl7961/status/2129727589996732668](https://x.com/zcswl7961/status/2129727589996732668)\n- 发布时间：2026-12-07 08:00（北京时间）\n- 浏览 2818 · 收藏 19（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129745500819874237](https://x.com/zcswl7961/status/2129745500819874237)）：\n<quote>\n三个策略\n1. 明确状态机编排主干：核心业务路由与步骤跳转由确定性代码/工作流引擎（DAG/FSM）控死，大模型只负责在固定节点里做参数抽取或局部推理，绝不把流程控制权全交给模型自由发挥；\n2. 推理参数锁死 + 结构化契约：显式固定 <code>temperature=0</code> 与 <code>seed</code>，强制 JSON Schema / Function Calling 输出校验，不合法直接拦截重试；\n3. 业务请求级幂等快照：对相同业务指纹（Input Hash）的写操作或高频查询，外层网关直接命中缓存快照或幂等状态表，根本不重复触发大模型随机推理。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129728949383245910](https://x.com/zcswl7961/status/2129728949383245910)）：\n思路极其严谨，直接切中了 Agent 难以复现的痛点。不过在实际落地的坑里，有些闭源大模型的 API 会偷偷更新底层权重，或者所谓的“固定种子”在并发请求下并不保证严格一致。\n所以，工程上的底线还是要靠后面的“校验兜底”和“状态落盘”。把每次 Tool Call 的真实入参、返回结果以及上下文全量 Trace 下来。一旦发现输出不一致，或者触发了校验阈值，直接把任务挂起，让模型带着历史 Trace 去重试，或者干脆转人工。永远不要让模型在裸奔的情况下处理核心数据。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129745640683139282](https://x.com/zcswl7961/status/2129745640683139282)）：\n结构化输出确实是收口的第一招，用 JSON Schema 强行锁死返回格式，至少保证了执行链路不会因为解析失败而当场崩溃。\n但格式确定不等于内容确定。在 Schema 的约束下，大模型完全可以在里面塞入“一本正经的胡说八道”。它能防呆，防不了蠢。所以这只是底线，要保证两次执行路径一致，还得在 Schema 外面套一层业务断言，把关键字段的取值用规则卡死，不能全指望模型能精准拿捏。\n<b>评论区观点</b>：\n- @taiyanghere：确定性这题关键在把随机性收敛到可控范围，固定模型版本加种子，工具调用幂等，中间状态落盘可重放，剩下的波动再用校验兜底（[https://x.com/taiyanghere/status/2129728693065101637](https://x.com/taiyanghere/status/2129728693065101637)）\n- @PeterFlyskylz：输入相同却走不等价路径，多半是工具、检索和时间戳在暗处漂。要可复现，先把非确定性接口冻住，再谈温度和解码（[https://x.com/PeterFlyskylz/status/2129792502588719388](https://x.com/PeterFlyskylz/status/2129792502588719388)）\n- @realJustinSoong：我会先把必须一致的东西列出来，比如写了哪条记录。文字怎么解释可以有点差异，但不能第二次换条路把另一条记录也改了（[https://x.com/realJustinSoong/status/2129749520540135686](https://x.com/realJustinSoong/status/2129749520540135686)）\n<b>调查员归纳</b>：作者的三个策略是：用确定性状态机/工作流引擎控死主干，只让模型做参数抽取或局部推理；固定 temperature 与 seed，并用 JSON Schema/Function Calling 校验输出；在网关按输入指纹命中幂等快照。他还补了两点现实约束：闭源 API 可能静默更新权重、固定 seed 在并发下不保证严格一致，且“格式确定不等于内容确定”，Schema 外要再套业务断言。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "昨天走通、今天跳过关键校验步骤直接调写接口：怎么锁死顺序",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129745959668113685",
      "https://x.com/zcswl7961/status/2129748277272993993",
      "https://x.com/zcswl7961/status/2129751582300684615",
      "https://x.com/taiyanghere/status/2129746575274778657",
      "https://x.com/laozhangrich/status/2129747177450926580",
      "https://x.com/Libra826TH/status/2129921561662795950"
    ],
    "summaryExcerpt": "：作者的两条回复强调：靠提示词交代顺序“就等于指望它永远不犯错”，工程做法是在写接口前面设“前置门禁”——拿不到校验通过的钥匙，模型就碰不到底层数据库。评论补充了钥匙的设计：凭证与本次请求绑定，参数一改凭证作废，并由写接口自己验证。 ---",
    "contentMarkdown": "## 昨天走通、今天跳过关键校验步骤直接调写接口：怎么锁死顺序\n\n- 模块：Agent 执行顺序、任务拆解与规划\n- 题目原文：面试官：同一个任务，昨天 Agent 走通了，今天却跳过了关键校验步骤直接调写接口，你在架构上怎么锁死顺序？\n- 链接：[https://x.com/zcswl7961/status/2129745959668113685](https://x.com/zcswl7961/status/2129745959668113685)\n- 发布时间：2026-12-07 09:13（北京时间）\n- 浏览 1909 · 收藏 8（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129748277272993993](https://x.com/zcswl7961/status/2129748277272993993)，回复 @laozhangrich）：\n> 一针见血。大模型本质上就是一个充满概率的发散机器，它为了完成“写数据”这个目标，经常会本能地走捷径、绕开繁琐的前置校验。指望用 Prompt 交代顺序，就等于指望它永远不犯错，这在生产环境里是致命的。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129751582300684615](https://x.com/zcswl7961/status/2129751582300684615)，回复 @taiyanghere）：\n> 话糙理不糙。靠提示词就是靠玄学，靠前置门禁才是工程真理。接口前面架一把锁，大模型哪怕在脑子里自己开完会，只要拿不到这把钥匙，它也碰不到底层的数据库。\n<b>评论区观点</b>：\n- @taiyanghere：校验这步不能只靠提示词，得做成写接口前置的硬门，拿不到校验通过的凭证就调不动（[https://x.com/taiyanghere/status/2129746575274778657](https://x.com/taiyanghere/status/2129746575274778657)）\n- @laozhangrich：让写接口自己验本次请求的校验凭证，校验过的参数一改，凭证就作废（[https://x.com/laozhangrich/status/2129747177450926580](https://x.com/laozhangrich/status/2129747177450926580)）\n- @Libra826TH：别靠 prompt 提醒，写接口自己卡住：没拿到这次操作的校验凭证，就不让写（[https://x.com/Libra826TH/status/2129921561662795950](https://x.com/Libra826TH/status/2129921561662795950)）\n<b>调查员归纳</b>：作者的两条回复强调：靠提示词交代顺序“就等于指望它永远不犯错”，工程做法是在写接口前面设“前置门禁”——拿不到校验通过的钥匙，模型就碰不到底层数据库。评论补充了钥匙的设计：凭证与本次请求绑定，参数一改凭证作废，并由写接口自己验证。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "多 Agent 协同跑十分钟任务、中间子 Agent 挂了：怎么断点恢复而不是全盘重跑",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129769112914051206",
      "https://x.com/zcswl7961/status/2129820892301865110",
      "https://x.com/SmmQian/status/2129820477178912985",
      "https://x.com/laozhangrich/status/2129916335199310324",
      "https://x.com/Rk1ngggg/status/2129831579144819116",
      "https://x.com/bighead\\_datou/status/2129791379832545498",
      "https://x.com/bighead_datou/status/2129791379832545498"
    ],
    "summaryExcerpt": "：作者的回答抓住副作用防重：把幂等键卡在每一步写库的动作上才是真兜底。评论给出了恢复机制：每步输出和回执先落库（或 event log），失败后只重跑没有 ack 的部分；对已经发出去的写操作，恢复前先查回执，避免重复执行。 ---",
    "contentMarkdown": "## 多 Agent 协同跑十分钟任务、中间子 Agent 挂了：怎么断点恢复而不是全盘重跑\n\n- 模块：故障处理：重试、补偿回滚、断点恢复与打断\n- 题目原文：面试官：多 Agent 协同跑一个耗时十分钟的复杂任务，中间某个子 Agent 挂了，怎么从断点恢复而不是全盘重跑？\n- 链接：[https://x.com/zcswl7961/status/2129769112914051206](https://x.com/zcswl7961/status/2129769112914051206)\n- 发布时间：2026-12-07 10:45（北京时间）\n- 浏览 2157 · 收藏 18（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129820892301865110](https://x.com/zcswl7961/status/2129820892301865110)，回复 @SmmQian）：\n> 太对了。很多人以为断点恢复就是存个上下文，其实最关键的是“副作用”的防重。挂掉重跑时，如果前一个 Agent 已经把库里的钱扣了，你直接重放它绝对给你扣第二次。把幂等键卡在每一步写库的动作上，这才是真兜底。\n<b>评论区观点</b>：\n- @SmmQian：把每个子 Agent 的输出先写库再往下走 挂了就从最后一次写库的地方接着跑 幂等这点得先保证（[https://x.com/SmmQian/status/2129820477178912985](https://x.com/SmmQian/status/2129820477178912985)）\n- @laozhangrich：先给每步记清状态和产物，子任务挂了就从最后一个验过的结果往下接。碰上已经发出去的写操作，得先查回执，别一恢复又做一遍（[https://x.com/laozhangrich/status/2129916335199310324](https://x.com/laozhangrich/status/2129916335199310324)）\n- @Rk1ngggg：每步完成回执落库，失败只重跑没 ack 的那段（[https://x.com/Rk1ngggg/status/2129831579144819116](https://x.com/Rk1ngggg/status/2129831579144819116)）\n- @bighead\\_datou：每步结果先落 event log，挂了从最后一条 replay（[https://x.com/bighead\\_datou/status/2129791379832545498](https://x.com/bighead_datou/status/2129791379832545498)）\n<b>调查员归纳</b>：作者的回答抓住副作用防重：把幂等键卡在每一步写库的动作上才是真兜底。评论给出了恢复机制：每步输出和回执先落库（或 event log），失败后只重跑没有 ack 的部分；对已经发出去的写操作，恢复前先查回执，避免重复执行。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "连续调三个写接口、第三个报错：拿什么回滚",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129801576088752327",
      "https://x.com/zcswl7961/status/2129821026376908877",
      "https://x.com/zcswl7961/status/2129915312510566502",
      "https://x.com/zcswl7961/status/2129924083219660986",
      "https://x.com/zcswl7961/status/2129807845164306692",
      "https://x.com/SmmQian/status/2129820594560766069",
      "https://x.com/laozhangrich/status/2129923444926251269",
      "https://x.com/MarkBaii/status/2129812821575868621",
      "https://x.com/Libra826TH/status/2129914671297896924"
    ],
    "summaryExcerpt": "：作者的几条回复形成了一套做法：补偿接口自带幂等，并在写接口之前先把补偿动作写好落库；没拿到明确成功回执时先当“薛定谔的订单”处理，对账查出真实状态；谁调用谁负责写补偿，撤不回的直接转人工；补偿脚本平时要演练。评论同向（saga 反序补偿、回滚不该让模型管、先查状态再补偿）。 ---",
    "contentMarkdown": "## 连续调三个写接口、第三个报错：拿什么回滚\n\n- 模块：故障处理：重试、补偿回滚、断点恢复与打断\n- 题目原文：面试官：Agent 连续调了三个业务写接口，前两个成功了、第三个突然报错，大模型自己又不会写分布式事务，你拿什么回滚？\n- 链接：[https://x.com/zcswl7961/status/2129801576088752327](https://x.com/zcswl7961/status/2129801576088752327)\n- 发布时间：2026-12-07 12:54（北京时间）\n- 浏览 3356 · 收藏 16（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129821026376908877](https://x.com/zcswl7961/status/2129821026376908877)，回复 @SmmQian）：\n> 太绝了，“补偿动作前置”这招才是真正的老手。很多小年轻写代码，只管闷头往前冲，出了事才想起来去写回滚，结果一跑发现回滚脚本自己先报错了。把补偿先落库，就像过雷区之前先把排雷图画好。而且补偿接口必须自带幂等，不然重试的时候不仅没把烂摊子收拾好，反而又造了一堆脏数据，那才是真的绝望。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129915312510566502](https://x.com/zcswl7961/status/2129915312510566502)，回复 @Libra826TH）：\n> 确实，很多年轻人写分布式接口，一报错就慌，赶紧调逆向接口去撤销。结果撤了个寂寞不说，反而把原本成功的单子搞乱了。分布式环境下，只要没拿到明确的成功回执，就得先当“薛定谔的订单”来处理，对账查出真实状态，永远比着急忙慌写补偿脚本管用。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129924083219660986](https://x.com/zcswl7961/status/2129924083219660986)，回复 @laozhangrich）：\n> 这才是正经干过项目的思路。谁调用的谁负责写补偿，这是铁律。最核心的就是那句“先查究竟做没做成”，千万别一看到报错就无脑去撤。万一人家的请求其实已经落库了，你这一撤反而把数据搞成负数。碰到真撤不回来的，直接抛异常转人工，保住底线再说。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129807845164306692](https://x.com/zcswl7961/status/2129807845164306692)，回复 @Hzhiling）：\n> 太真实了。让大模型去搞分布式事务，就跟让哈士奇去学微积分一样不靠谱。老老实实写脚本做补偿才是正道。不过这脚本平时千万得多演练，很多脚本写出来之后就再也没跑过，等到真出事那天，它比大模型还会坑人。\n<b>评论区观点</b>：\n- @SmmQian：写接口之前先把补偿动作写好落库 再让模型去调 补偿本身也要能重复跑 跑十次结果一样才算过关（[https://x.com/SmmQian/status/2129820594560766069](https://x.com/SmmQian/status/2129820594560766069)）\n- @laozhangrich：得业务自己提供补偿接口，成功一步就记下操作号。第三步报错先查究竟做没做成，再按反顺序补偿，做不了的得留给人工接手（[https://x.com/laozhangrich/status/2129923444926251269](https://x.com/laozhangrich/status/2129923444926251269)）\n- @MarkBaii：回滚本来就不该让模型管；靠 saga 补偿和幂等重试，模型只负责决定要不要回（[https://x.com/MarkBaii/status/2129812821575868621](https://x.com/MarkBaii/status/2129812821575868621)）\n- @Libra826TH：第三个报错也不一定没写进去啊，先查状态，再谈补偿（[https://x.com/Libra826TH/status/2129914671297896924](https://x.com/Libra826TH/status/2129914671297896924)）\n<b>调查员归纳</b>：作者的几条回复形成了一套做法：补偿接口自带幂等，并在写接口之前先把补偿动作写好落库；没拿到明确成功回执时先当“薛定谔的订单”处理，对账查出真实状态；谁调用谁负责写补偿，撤不回的直接转人工；补偿脚本平时要演练。评论同向（saga 反序补偿、回滚不该让模型管、先查状态再补偿）。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "上百个 MCP 工具全量塞进上下文又贵又易选错：怎么做动态路由",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129824728600703065",
      "https://x.com/zcswl7961/status/2129918932840796461",
      "https://x.com/zcswl7961/status/2130138446090092795",
      "https://x.com/tao\\_an\\_hpu/status/2130130708370981093",
      "https://x.com/tao_an_hpu/status/2130130708370981093",
      "https://x.com/CHMU369/status/2130115642921763021",
      "https://x.com/jessechan1989/status/2129854988306522622",
      "https://x.com/noexcs\\_ai/status/2129853221292445966",
      "https://x.com/noexcs_ai/status/2129853221292445966"
    ],
    "summaryExcerpt": "：作者的三个策略是：用 Tool RAG 语义粗排只挂 Top-5 工具、按业务域分层路由、先给名称和简介再延迟加载完整 Schema；并补充前提是语义要分得开，工具描述同质化时“先改描述再谈检索”。评论的细化包括把描述按“什么时候用/不该用”重写、先召回 8–12 个再让模型选，以及用 defer\\_loading 或元工具按需加载。 ---",
    "contentMarkdown": "## 上百个 MCP 工具全量塞进上下文又贵又易选错：怎么做动态路由\n\n- 模块：工具路由（MCP / 内部 API）\n- 题目原文：面试官：你的 Agent 接了上百个 MCP 工具，每次全量塞进上下文又贵又容易选错，工程上怎么做动态路由？\n- 链接：[https://x.com/zcswl7961/status/2129824728600703065](https://x.com/zcswl7961/status/2129824728600703065)\n- 发布时间：2026-12-07 14:26（北京时间）\n- 浏览 10074 · 收藏 36（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129918932840796461](https://x.com/zcswl7961/status/2129918932840796461)）：\n<quote>\n三个策略\n1. 语义向量粗排（Tool RAG）：把所有 MCP 工具的描述与参数 Schema 提前向量化入库，每轮对话先拿用户意图做 Top-5 相似度检索，只把最相关的几个工具动态挂载进上下文；\n2. 分层领域路由（两级分发）：先让轻量模型或规则引擎判断意图属于哪个业务域（如订单、物流、CRM），只加载对应域下的工具集，避免全局大混战；\n3. 按需延迟加载（Lazy Schema）：首轮只给模型看工具名称和一句话简介，等模型明确选定要调哪个工具后，再动态注入完整的 JSON 参数定义并执行。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130138446090092795](https://x.com/zcswl7961/status/2130138446090092795)，回复 @tao\\_an\\_hpu）：\n> 一针见血。只要提到路由，前提一定是语义能分得开。工具描述如果都是同质化的车轱辘话，那不管是大模型还是向量库，检索出来肯定是一锅粥。先改描述再谈检索，这顺序算是被这老哥彻底玩明白了。\n<b>评论区观点</b>：\n- @tao\\_an\\_hpu：向量粗排有个坑：工具描述写得好不好直接决定召回……先把描述按「什么时候用、什么时候别用」重写一遍（[https://x.com/tao\\_an\\_hpu/status/2130130708370981093](https://x.com/tao_an_hpu/status/2130130708370981093)）\n- @CHMU369：先做一层召回：按工具描述和标签筛到 8–12 个，再让模型在这几个里选。命中率从六成多到九成，上下文少一半（[https://x.com/CHMU369/status/2130115642921763021](https://x.com/CHMU369/status/2130115642921763021)）\n- @jessechan1989：Anthropic 的 Tool Search……用 defer\\_loading 按需加载定义，系统提示和常用工具保持稳定（[https://x.com/jessechan1989/status/2129854988306522622](https://x.com/jessechan1989/status/2129854988306522622)）\n- @noexcs\\_ai：agent 只有一个 call\\_mcp\\_function 工具（或者再加搜索工具等元工具，根据需要调用 call\\_mcp\\_function(mcp\\_name=xxx,args=...)（[https://x.com/noexcs\\_ai/status/2129853221292445966](https://x.com/noexcs_ai/status/2129853221292445966)）\n<b>调查员归纳</b>：作者的三个策略是：用 Tool RAG 语义粗排只挂 Top-5 工具、按业务域分层路由、先给名称和简介再延迟加载完整 Schema；并补充前提是语义要分得开，工具描述同质化时“先改描述再谈检索”。评论的细化包括把描述按“什么时候用/不该用”重写、先召回 8–12 个再让模型选，以及用 defer\\_loading 或元工具按需加载。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-06",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "用户提问夹带恶意指令、诱导 Agent 查出别人的订单：权限卡在哪一层",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129838569959333976",
      "https://x.com/jaydenliSH/status/2129863916817670358",
      "https://x.com/laozhangrich/status/2129926670274674925",
      "https://x.com/Libra826TH/status/2130200465585701057",
      "https://x.com/ntyxg/status/2129866820844941677"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论一致认为权限不能交给模型：应卡在工具调用或服务端数据访问层，用登录态的 user\\_id 写死在 SQL 模板、ORM 过滤里，让模型只能填参数；并建议加“查自己的能过、拿别人订单号也查不到”的测试。 ---",
    "contentMarkdown": "## 用户提问夹带恶意指令、诱导 Agent 查出别人的订单：权限卡在哪一层\n\n- 模块：权限、提示注入与沙箱安全\n- 题目原文：面试官：用户的提问里夹带了一段恶意指令，诱导你的 Agent 把数据库里别人的订单也一起查出来，你在架构上哪一层死死卡住权限？\n- 链接：[https://x.com/zcswl7961/status/2129838569959333976](https://x.com/zcswl7961/status/2129838569959333976)\n- 发布时间：2026-12-07 15:21（北京时间）\n- 浏览 3183 · 收藏 16（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @jaydenliSH：我会把权限卡在工具调用那一层，SQL 模板里把 user\\_id 写死，模型只能填参数，拼不出跨用户的查询（[https://x.com/jaydenliSH/status/2129863916817670358](https://x.com/jaydenliSH/status/2129863916817670358)）\n- @laozhangrich：在服务端查数据那一层，拿登录身份限定只能查自己的订单。模型负责理解想查啥，权限得由服务端自己验（[https://x.com/laozhangrich/status/2129926670274674925](https://x.com/laozhangrich/status/2129926670274674925)）\n- @Libra826TH：我一般会在 ORM 或者数据访问层强制带上 user\\_id 过滤（[https://x.com/Libra826TH/status/2130200465585701057](https://x.com/Libra826TH/status/2130200465585701057)）\n- @ntyxg：订单查询拿登录态确认的人做范围，再加两条测试：查自己的能过，拿别人的订单号也查不到（[https://x.com/ntyxg/status/2129866820844941677](https://x.com/ntyxg/status/2129866820844941677)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论一致认为权限不能交给模型：应卡在工具调用或服务端数据访问层，用登录态的 user\\_id 写死在 SQL 模板、ORM 过滤里，让模型只能填参数；并建议加“查自己的能过、拿别人订单号也查不到”的测试。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-07",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "调外部工具失败后：立刻重试、延迟退避还是转人工",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129847881331081424",
      "https://x.com/zcswl7961/status/2129850305634574655",
      "https://x.com/LiangXiong\\_chat/status/2129849401141309527",
      "https://x.com/LiangXiong_chat/status/2129849401141309527",
      "https://x.com/SmmQian/status/2129874120532001089",
      "https://x.com/gulu\\_0928/status/2129857858691096630",
      "https://x.com/gulu_0928/status/2129857858691096630"
    ],
    "summaryExcerpt": "：作者的回复按失败类型分流：超时可以退避重试，400 参数错误、403 权限问题重试一万次也白搭，不可逆操作要给模型配“紧急刹车”，否则小卡顿会被重试成 P0 级资损。评论补充：读操作指数退避，写操作先查幂等键和扣款状态，动钱动库存直接转人工，连续失败三次熔断。 ---",
    "contentMarkdown": "## 调外部工具失败后：立刻重试、延迟退避还是转人工\n\n- 模块：故障处理：重试、补偿回滚、断点恢复与打断\n- 题目原文：面试官：你的 Agent 调外部工具失败后，怎么决定是立刻重试、延迟退避，还是直接转人工？\n- 链接：[https://x.com/zcswl7961/status/2129847881331081424](https://x.com/zcswl7961/status/2129847881331081424)\n- 发布时间：2026-12-07 15:58（北京时间）\n- 浏览 3166 · 收藏 7（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129850305634574655](https://x.com/zcswl7961/status/2129850305634574655)，回复 @LiangXiong\\_chat）：\n> 太真实了，无脑重试纯属给自己找爹。超时了还能加个退避再试试，碰到那些 400 参数错误或者 403 权限问题，重试一万次也是白搭。最要命的就是不可逆操作，没给大模型配个“紧急刹车”，它能把一个小卡顿给你重试成 P0 级资损事故。\n<b>评论区观点</b>：\n- @LiangXiong\\_chat：看失败的类型：超时限流可以等一等再试，参数错了重试一百次也没用，涉及钱和不可逆操作的直接转人工（[https://x.com/LiangXiong\\_chat/status/2129849401141309527](https://x.com/LiangXiong_chat/status/2129849401141309527)）\n- @SmmQian：幂等读操作失败就按指数退避再试 写操作先查幂等键和扣款状态再决定 动钱动库存的直接转人工 / 连续失败三次就熔断（[https://x.com/SmmQian/status/2129874120532001089](https://x.com/SmmQian/status/2129874120532001089)）\n- @gulu\\_0928：扣款超时我会先查有没有扣成功，不敢直接重试（[https://x.com/gulu\\_0928/status/2129857858691096630](https://x.com/gulu_0928/status/2129857858691096630)）\n<b>调查员归纳</b>：作者的回复按失败类型分流：超时可以退避重试，400 参数错误、403 权限问题重试一万次也白搭，不可逆操作要给模型配“紧急刹车”，否则小卡顿会被重试成 P0 级资损。评论补充：读操作指数退避，写操作先查幂等键和扣款状态，动钱动库存直接转人工，连续失败三次熔断。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-08",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "消息重复投递两次：下游怎么保证不重复扣款 / 重复生成工单",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129866252353155436",
      "https://x.com/afTWV8WJMT39587/status/2129867069294596603",
      "https://x.com/wy\\_ones/status/2129873574551040031",
      "https://x.com/wy_ones/status/2129873574551040031",
      "https://x.com/laozhangrich/status/2130119558786949559",
      "https://x.com/MartLeelueb/status/2130226651191746761"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论的共识是用业务单号做幂等键，让去重记录与扣款/建单放在同一事务或靠唯一约束；若扣款走外部接口，要带同一个幂等键，超时时不能当失败换单重试，而要用原业务号查状态、对账。 ---",
    "contentMarkdown": "## 消息重复投递两次：下游怎么保证不重复扣款 / 重复生成工单\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：一条消息被重复投递了两次，你的下游业务处理逻辑怎么保证不会重复扣款或重复生成工单？\n- 链接：[https://x.com/zcswl7961/status/2129866252353155436](https://x.com/zcswl7961/status/2129866252353155436)\n- 发布时间：2026-12-07 17:11（北京时间）\n- 浏览 621 · 收藏 2（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @afTWV8WJMT39587：用业务单号做幂等键，去重记录和扣款或建单放同一事务，重复投递就跳过（[https://x.com/afTWV8WJMT39587/status/2129867069294596603](https://x.com/afTWV8WJMT39587/status/2129867069294596603)）\n- @wy\\_ones：幂等键配上库里的唯一约束，第二次直接写不进去（[https://x.com/wy\\_ones/status/2129873574551040031](https://x.com/wy_ones/status/2129873574551040031)）\n- @laozhangrich：用业务流水号做唯一键，写入去重记录和改余额放同一笔事务里。要是扣款走外部接口，还得把同一个幂等键带过去，重试不能换号（[https://x.com/laozhangrich/status/2130119558786949559](https://x.com/laozhangrich/status/2130119558786949559)）\n- @MartLeelueb：本地事务提交后再确认消费，确认前崩溃导致重投时靠唯一约束识别已处理。外部扣款若超时，不能当失败直接换单重试，要用原业务号查状态、对账（[https://x.com/MartLeelueb/status/2130226651191746761](https://x.com/MartLeelueb/status/2130226651191746761)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论的共识是用业务单号做幂等键，让去重记录与扣款/建单放在同一事务或靠唯一约束；若扣款走外部接口，要带同一个幂等键，超时时不能当失败换单重试，而要用原业务号查状态、对账。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-09",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "简历写“熟悉高并发系统调优”却没写调优前后指标对比",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129889405204611481",
      "https://x.com/laozhangrich/status/2129930431827190208"
    ],
    "summaryExcerpt": "：这是一道简历追问题，该帖浏览与互动都较低，对话中未抓到作者补充回答，原始数据里也只有 1 条回复。唯一的回复补充了追问维度：要说明在什么负载下测的，“快了 50%”要分清是平均耗时还是最慢那批请求，两边才可比。 ---",
    "contentMarkdown": "## 简历写“熟悉高并发系统调优”却没写调优前后指标对比\n\n- 模块：简历追问与架构判断\n- 题目原文：面试官：为什么你简历上写熟悉高并发系统调优，却没写清调优前后的具体指标对比？\n- 链接：[https://x.com/zcswl7961/status/2129889405204611481](https://x.com/zcswl7961/status/2129889405204611481)\n- 发布时间：2026-12-07 18:43（北京时间）\n- 浏览 600 · 收藏 1（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @laozhangrich：还得说是在什么负载下测的；写个“快了 50%”听着漂亮，一追问是平均耗时还是最慢那批请求，才知道两边能不能比。（[https://x.com/laozhangrich/status/2129930431827190208](https://x.com/laozhangrich/status/2129930431827190208)）\n<b>调查员归纳</b>：这是一道简历追问题，该帖浏览与互动都较低，对话中未抓到作者补充回答，原始数据里也只有 1 条回复。唯一的回复补充了追问维度：要说明在什么负载下测的，“快了 50%”要分清是平均耗时还是最慢那批请求，两边才可比。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-07-10",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "多轮对话偏离业务目标：怎么拉回轨道或做安全兜底",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-07）",
    "collectedDate": "2026-12-07",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-07）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258195ba7cd7843095d3b9",
      "https://x.com/zcswl7961/status/2129907776055062556",
      "https://x.com/zcswl7961/status/2130106420419055718",
      "https://x.com/laozhangrich/status/2130104373162500422",
      "https://x.com/CosmicUndercurr/status/2129976729926316041",
      "https://x.com/MartLeelueb/status/2130131977064141093"
    ],
    "summaryExcerpt": "：作者的回复点明重点在“用户最后确认的目标”：把最终共识锁死作为唯一判定标准，在它调用核心工具时拿出来校验，“比写多少层 System Prompt 兜底都管用”。评论补充：目标和验收条件单独保存，跑偏后带着已完成的结果重新规划，避免把做过的动作再执行一遍。 ---",
    "contentMarkdown": "## 多轮对话偏离业务目标：怎么拉回轨道或做安全兜底\n\n- 模块：上下文、记忆与目标对齐\n- 题目原文：面试官：你的 Agent 在多轮对话里偏离了业务目标，你在工程上怎么拉回轨道或做安全兜底？\n- 链接：[https://x.com/zcswl7961/status/2129907776055062556](https://x.com/zcswl7961/status/2129907776055062556)\n- 发布时间：2026-12-07 19:56（北京时间）\n- 浏览 1677 · 收藏 12（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2130106420419055718](https://x.com/zcswl7961/status/2130106420419055718)，回复 @laozhangrich）：\n> 说到点子上了，重点就在“最后确认的目标”这几个字。中间用户随便发散一句，大模型可能就当真了。先把最终共识锁死，作为唯一的判定标准。只有在它调核心工具的时候拿出来硬刚它，这比写多少层 System Prompt 兜底都管用。\n<b>评论区观点</b>：\n- @laozhangrich：我会把用户最后确认的目标单独存起来。模型一旦要改交付物或者动外部系统，先跟那个目标对一下，对不上就别让工具执行（[https://x.com/laozhangrich/status/2130104373162500422](https://x.com/laozhangrich/status/2130104373162500422)）\n- @CosmicUndercurr：目标和验收条件单独保存，定期拿进度对照；跑偏后带上已完成的结果重新规划（[https://x.com/CosmicUndercurr/status/2129976729926316041](https://x.com/CosmicUndercurr/status/2129976729926316041)）\n- @MartLeelueb：把允许操作的范围和验收条件一起固化……偏离后保留执行记录，避免重规划时把已经完成的动作再执行一遍（[https://x.com/MartLeelueb/status/2130131977064141093](https://x.com/MartLeelueb/status/2130131977064141093)）\n<b>调查员归纳</b>：作者的回复点明重点在“用户最后确认的目标”：把最终共识锁死作为唯一判定标准，在它调用核心工具时拿出来校验，“比写多少层 System Prompt 兜底都管用”。评论补充：目标和验收条件单独保存，跑偏后带着已完成的结果重新规划，避免把做过的动作再执行一遍。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-06-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "聊到第 50 轮上下文塞满、响应变慢幻觉飙升：怎么截断和压缩记忆",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-06）",
    "collectedDate": "2026-12-06",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-06）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258120892af9221d9ff1b0",
      "https://x.com/zcswl7961/status/2129359412611485900",
      "https://x.com/zcswl7961/status/2129381988364947763",
      "https://x.com/zcswl7961/status/2129405426336997790",
      "https://x.com/CHMU369/status/2129390026668794103",
      "https://x.com/MrSaid60582/status/2129438584331796826",
      "https://x.com/pref2rence/status/2129452201546567978",
      "https://x.com/Bob66188/status/2129744742095487089"
    ],
    "summaryExcerpt": "：作者给出三个策略：保留最近 5–8 轮原始对话的滑动窗口，用轻量小模型异步滚动摘要成结构化状态，以及把订单、配置、审批进度等确定性信息外置到 Redis/DB、用 Tool 现查；回复里还补了“把核心约束、用户偏好、已确认结论抽成 JSON 死事实注入系统提示词”。评论强调按 token 预算（50%–70% 就触发）而非轮数压缩，摘要要保留原消息 id 或快照以便回查，并警惕摘要本身漂移。 ---",
    "contentMarkdown": "## 聊到第 50 轮上下文塞满、响应变慢幻觉飙升：怎么截断和压缩记忆\n\n- 模块：上下文、记忆与目标对齐\n- 题目原文：面试官：你的 Agent 跟用户聊到第五十轮时，上下文塞满导致响应变慢且幻觉飙升，你在工程上怎么截断和压缩记忆？\n- 链接：[https://x.com/zcswl7961/status/2129359412611485900](https://x.com/zcswl7961/status/2129359412611485900)\n- 发布时间：2026-12-06 07:37（北京时间）\n- 浏览 50102 · 收藏 233（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129381988364947763](https://x.com/zcswl7961/status/2129381988364947763)）：\n<quote>\n三个策略\n1. 滑动窗口保鲜：最近 5–8 轮原始对话原样保留，确保当前意图不断片；\n2. 异步摘要滚动压缩：超过阈值的早期对话，后台走轻量小模型定期提炼成结构化状态摘要（只留事实约束、剔除寒暄废话）；\n3. 外部状态外置：涉及订单、配置、审批进度等确定性信息，直接写进 Redis/DB 状态表，靠 Tool 现查，绝不靠上下文死记硬背。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129405426336997790](https://x.com/zcswl7961/status/2129405426336997790)）：\n非常赞同。长对话 Agent 的记忆管理，核心不在于“存了多少”，而在于“留得准不准”。\n我现在的做法也是类似的：把前 50 轮对话里的核心约束、用户偏好、已确认的结论，全部抽离成 JSON 格式的“死事实”，作为强系统提示词注入。而对于中间那些废话连篇的交互，直接丢弃。用确定的结构化数据去对冲模型的不确定性，这比单纯去调优什么截断算法要有效得多。\n<b>评论区观点</b>：\n- @CHMU369：按预算切，别按轮数切……到 70% 就提前压……摘要要留原始消息 id，答错还能回查（[https://x.com/CHMU369/status/2129390026668794103](https://x.com/CHMU369/status/2129390026668794103)）\n- @MrSaid60582：落地时还有个坑：摘要本身也会漂……最好关键事实单独存一份结构化记录，定期拿原文校对（[https://x.com/MrSaid60582/status/2129438584331796826](https://x.com/MrSaid60582/status/2129438584331796826)）\n- @pref2rence：大部分情况下，Agent不可能到塞满窗口的时候才压缩，而是在50%\\~70%就到全量压缩阈值了（[https://x.com/pref2rence/status/2129452201546567978](https://x.com/pref2rence/status/2129452201546567978)）\n- @Bob66188：压缩前先把原文快照留一份，摘要对不上关键事实还能回滚重压（[https://x.com/Bob66188/status/2129744742095487089](https://x.com/Bob66188/status/2129744742095487089)）\n<b>调查员归纳</b>：作者给出三个策略：保留最近 5–8 轮原始对话的滑动窗口，用轻量小模型异步滚动摘要成结构化状态，以及把订单、配置、审批进度等确定性信息外置到 Redis/DB、用 Tool 现查；回复里还补了“把核心约束、用户偏好、已确认结论抽成 JSON 死事实注入系统提示词”。评论强调按 token 预算（50%–70% 就触发）而非轮数压缩，摘要要保留原消息 id 或快照以便回查，并警惕摘要本身漂移。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-06-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "扣库存与生成订单跨两个微服务、超时不一致：对账补偿还是强一致锁",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-06）",
    "collectedDate": "2026-12-06",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-06）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258120892af9221d9ff1b0",
      "https://x.com/zcswl7961/status/2129383320190656580",
      "https://x.com/zcswl7961/status/2129395559324926331",
      "https://x.com/zcswl7961/status/2129444561173029266",
      "https://x.com/JLAressky/status/2129443177757393101",
      "https://x.com/gulu\\_0928/status/2129399161414090828",
      "https://x.com/gulu_0928/status/2129399161414090828",
      "https://x.com/Libra826TH/status/2129574710552011075"
    ],
    "summaryExcerpt": "：作者的结论是“没有绝对标准答案，看业务场景和并发量级”：高并发电商接受短时最终一致（本地消息表 + 定时对账 + 人工异常工单），大额资金或严禁超卖的场景在体量不大时尽量合并进同一数据库本地事务；补偿接口必须幂等。评论补充了关键前提：超时不代表失败，先查状态、对账，再补偿，否则重试会重复扣库存。 ---",
    "contentMarkdown": "## 扣库存与生成订单跨两个微服务、超时不一致：对账补偿还是强一致锁\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：扣减库存和生成订单分属两个微服务，网络超时导致状态不一致时，你是靠事后对账补偿还是强一致性锁？理由是什么？\n- 链接：[https://x.com/zcswl7961/status/2129383320190656580](https://x.com/zcswl7961/status/2129383320190656580)\n- 发布时间：2026-12-06 09:12（北京时间）\n- 浏览 5824 · 收藏 22（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129395559324926331](https://x.com/zcswl7961/status/2129395559324926331)）：\n<quote>\n这题其实没有绝对的标准答案，全看业务场景和并发量级：\n1. 高并发秒杀/常规电商：宁可接受短时最终一致（本地消息表 + 异步定时对账补偿 + 人工异常工单兜底），绝不在核心链路硬上分布式强一致锁把吞吐量直接锁死；\n2. 涉及大额资金划转或严禁超卖的稀缺资产：前期体量不大时，老老实实合并进同一个数据库本地事务，比硬拆两个微服务再折腾 Seata 分布式事务靠谱十倍。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129444561173029266](https://x.com/zcswl7961/status/2129444561173029266)，回复 @JLAressky）：\n> 用强一致性锁去扛高并发，等于自己给自己上绞刑架。本地事务加消息、靠对账兜底才是王道，但前提是，你的补偿接口必须带幂等，否则兜底也会变成连环翻车。\n<b>评论区观点</b>：\n- @JLAressky：强一致锁会把可用性拖死，主流是本地事务加消息、再靠对账补偿兜底。关键是补偿必须幂等（[https://x.com/JLAressky/status/2129443177757393101](https://x.com/JLAressky/status/2129443177757393101)）\n- @gulu\\_0928：超时不代表没扣成功，得先把那笔库存对上再补偿（[https://x.com/gulu\\_0928/status/2129399161414090828](https://x.com/gulu_0928/status/2129399161414090828)）\n- @Libra826TH：超时不代表扣库存失败，先把幂等和状态查询做好吧，不然补偿一重试，库存又扣一遍（[https://x.com/Libra826TH/status/2129574710552011075](https://x.com/Libra826TH/status/2129574710552011075)）\n<b>调查员归纳</b>：作者的结论是“没有绝对标准答案，看业务场景和并发量级”：高并发电商接受短时最终一致（本地消息表 + 定时对账 + 人工异常工单），大额资金或严禁超卖的场景在体量不大时尽量合并进同一数据库本地事务；补偿接口必须幂等。评论补充了关键前提：超时不代表失败，先查状态、对账，再补偿，否则重试会重复扣库存。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-06-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "同一任务昨天按 A→B→C 成功、今天跳过 B 直接调 C：怎么锁死执行顺序",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-06）",
    "collectedDate": "2026-12-06",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-06）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258120892af9221d9ff1b0",
      "https://x.com/zcswl7961/status/2129417797394456714",
      "https://x.com/zcswl7961/status/2129431496029278244",
      "https://x.com/zcswl7961/status/2129446602771497012",
      "https://x.com/JLAressky/status/2129441340748705943",
      "https://x.com/Libra826TH/status/2129560865880060223",
      "https://x.com/Rk1ngggg/status/2129682423084699749",
      "https://x.com/Zzz\\_wend/status/2129721249127616968",
      "https://x.com/Zzz_wend/status/2129721249127616968"
    ],
    "summaryExcerpt": "：作者主张把执行顺序写进后端代码，让 Agent 成为“只能按画好的轨道跑的列车”，偏离即熔断；并把 B 的产物变成 C 的硬性入场券，加代码级前置校验，靠 Prompt 约束顺序被比作“粉笔线拦火车”。评论同向（状态机 + 完成回执），还有人建议把 A、B、C 做成一个工具而不是三个。 ---",
    "contentMarkdown": "## 同一任务昨天按 A→B→C 成功、今天跳过 B 直接调 C：怎么锁死执行顺序\n\n- 模块：Agent 执行顺序、任务拆解与规划\n- 题目原文：面试官：同一个复杂任务，昨天 Agent 按 A→B→C 顺序调工具成功了，今天却跳过了 B 直接调 C，你在架构上怎么锁死执行顺序？\n- 链接：[https://x.com/zcswl7961/status/2129417797394456714](https://x.com/zcswl7961/status/2129417797394456714)\n- 发布时间：2026-12-06 11:29（北京时间）\n- 浏览 12739 · 收藏 30（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129431496029278244](https://x.com/zcswl7961/status/2129431496029278244)）：\n<quote>\n说的对。这个“查步骤状态”的机制，本质上就是给 Agent 强行上了一把“业务锁”。\n很多时候大模型跳过 B，是因为 A 的输出让它觉得 B 没必要了。但在真实的业务里，B 这一步可能关联着扣款、发通知或者审计落库，是绝对不能跳过的一环。所以必须把执行顺序写进后端的代码逻辑里，让 Agent 变成一个只能按你画好的轨道跑的列车。偏离了轨道，系统层面直接给你熔断，这样产出的结果才可控。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129446602771497012](https://x.com/zcswl7961/status/2129446602771497012)，回复 @JLAressky）：\n> 靠 Prompt 约束大模型执行顺序，就像用粉笔线去拦火车。把 B 的产物变成 C 的硬性入场券，加一层代码级的前置校验，才是真正能防呆的工程架构。\n<b>评论区观点</b>：\n- @JLAressky：锁死顺序靠的不是提示词，是把 B 做成 C 的前置校验：C 的入口先检查 B 的产物在不在（[https://x.com/JLAressky/status/2129441340748705943](https://x.com/JLAressky/status/2129441340748705943)）\n- @Libra826TH：真要锁死顺序，就别让模型自由选下一步了，用状态机卡住，B 没成功就不开放 C（[https://x.com/Libra826TH/status/2129560865880060223](https://x.com/Libra826TH/status/2129560865880060223)）\n- @Rk1ngggg：关键路径别靠 prompt，B 的完成回执写进状态机，C 只认前置事件（[https://x.com/Rk1ngggg/status/2129682423084699749](https://x.com/Rk1ngggg/status/2129682423084699749)）\n- @Zzz\\_wend：需要锁死的步骤不需要ai的规划。应该把abc做成一个工具，而不是三个（[https://x.com/Zzz\\_wend/status/2129721249127616968](https://x.com/Zzz_wend/status/2129721249127616968)）\n<b>调查员归纳</b>：作者主张把执行顺序写进后端代码，让 Agent 成为“只能按画好的轨道跑的列车”，偏离即熔断；并把 B 的产物变成 C 的硬性入场券，加代码级前置校验，靠 Prompt 约束顺序被比作“粉笔线拦火车”。评论同向（状态机 + 完成回执），还有人建议把 A、B、C 做成一个工具而不是三个。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-06-04",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "热点商品缓存在秒杀前一秒过期、十万并发穿透：除互斥锁外的组合拳",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-06）",
    "collectedDate": "2026-12-06",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-06）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258120892af9221d9ff1b0",
      "https://x.com/zcswl7961/status/2129441957026160951",
      "https://x.com/limulus6/status/2129530901965283527",
      "https://x.com/zhongerxianshe1/status/2129443100926062930",
      "https://x.com/nimi1896327/status/2129476391037178290"
    ],
    "summaryExcerpt": "：本帖对话中未抓到作者补充回答。评论给出的组合拳有共性：提前预热热点 key、过期时间随机打散，用逻辑过期让旧值先顶着，再配合主从与队列削峰，互斥锁只作兜底，而不是单靠一把锁。 ---",
    "contentMarkdown": "## 热点商品缓存在秒杀前一秒过期、十万并发穿透：除互斥锁外的组合拳\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：某个热点商品缓存刚好在秒杀前一秒过期，瞬间十万并发直接穿透打向数据库，除了加互斥锁，你在生产环境还用过哪套组合拳？\n- 链接：[https://x.com/zcswl7961/status/2129441957026160951](https://x.com/zcswl7961/status/2129441957026160951)\n- 发布时间：2026-12-06 13:05（北京时间）\n- 浏览 1860 · 收藏 7（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答\n<b>评论区观点</b>：\n- @limulus6：热点key提前预热，过期时间随机打散，别卡在同一秒（[https://x.com/limulus6/status/2129530901965283527](https://x.com/limulus6/status/2129530901965283527)）\n- @zhongerxianshe1：逻辑过期，旧值先顶着（[https://x.com/zhongerxianshe1/status/2129443100926062930](https://x.com/zhongerxianshe1/status/2129443100926062930)）\n- @nimi1896327：主从加队列，锁只兜底（[https://x.com/nimi1896327/status/2129476391037178290](https://x.com/nimi1896327/status/2129476391037178290)）\n<b>调查员归纳</b>：本帖对话中未抓到作者补充回答。评论给出的组合拳有共性：提前预热热点 key、过期时间随机打散，用逻辑过期让旧值先顶着，再配合主从与队列削峰，互斥锁只作兜底，而不是单靠一把锁。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-06-05",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "线程池核心 / 最大线程数与队列长度：按什么业务指标定",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-06）",
    "collectedDate": "2026-12-06",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-06）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258120892af9221d9ff1b0",
      "https://x.com/zcswl7961/status/2129510910930882924",
      "https://x.com/zcswl7961/status/2129763045979418997",
      "https://x.com/SmmQian/status/2129558040278102019",
      "https://x.com/bensonwu1026/status/2129523877571420555",
      "https://x.com/laozhangrich/status/2129754767274778660",
      "https://x.com/fngly343149/status/2129524091350909321",
      "https://x.com/yushi780614/status/2129757987053178928"
    ],
    "summaryExcerpt": "：作者没有就线程池参数的定法作答，只在评论里回复了一条“为什么不用 virtual thread”的追问：新技术不是说出来就能立刻上，传统 ToB 架构里还有很多 JDK8。评论的共识是参数由下游容量、峰值 QPS、任务耗时和 P99 反推，压测只用来验证；队列长度按可容忍积压时间乘 QPS 估算，且排队时间不能超过请求超时；也有人提到用 dynamic-tp 结合配置中心在线调参。 ---",
    "contentMarkdown": "## 线程池核心 / 最大线程数与队列长度：按什么业务指标定\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：Java 线程池里的核心线程数、最大线程数和阻塞队列长度，你是根据什么业务指标拍出来的，而不是随手填个 10 和 100？\n- 链接：[https://x.com/zcswl7961/status/2129510910930882924](https://x.com/zcswl7961/status/2129510910930882924)\n- 发布时间：2026-12-06 17:39（北京时间）\n- 浏览 2996 · 收藏 11（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129763045979418997](https://x.com/zcswl7961/status/2129763045979418997)，回复 @yushi780614）：\n> 需要明白一个道理，技术的更新迭代，尤其是商业化软件中不是说出来一个新技术就是能立马上的，<br />传统的tob的技术架构，还是有很多jdk8\n<b>评论区观点</b>：\n- @SmmQian：先看下游能扛多少并发，再反推核心数和队列长度，压测只是最后用来验证的（[https://x.com/SmmQian/status/2129558040278102019](https://x.com/SmmQian/status/2129558040278102019)）\n- @bensonwu1026：概括：线程池大小通过真实流量压测确定，观察 CPU、RT、吞吐量；实现参数动态调整，例如 dynamic-tp 结合配置中心在线修改（[https://x.com/bensonwu1026/status/2129523877571420555](https://x.com/bensonwu1026/status/2129523877571420555)）\n- @laozhangrich：先看高峰每秒来多少活儿、每个任务跑多久、下游顶得住多少并发。队列还得看能等多久，别请求都超时了还在里头排队（[https://x.com/laozhangrich/status/2129754767274778660](https://x.com/laozhangrich/status/2129754767274778660)）\n- @fngly343149：按单机 QPS 除以后端 P99 倒推核心数，队列长度就是能容忍的积压秒数乘 QPS（[https://x.com/fngly343149/status/2129524091350909321](https://x.com/fngly343149/status/2129524091350909321)）\n- @yushi780614：怎麼不用 virtual thread？真的 request 太多，就直接要求加硬體資源。（[https://x.com/yushi780614/status/2129757987053178928](https://x.com/yushi780614/status/2129757987053178928)）\n<b>调查员归纳</b>：作者没有就线程池参数的定法作答，只在评论里回复了一条“为什么不用 virtual thread”的追问：新技术不是说出来就能立刻上，传统 ToB 架构里还有很多 JDK8。评论的共识是参数由下游容量、峰值 QPS、任务耗时和 P99 反推，压测只用来验证；队列长度按可容忍积压时间乘 QPS 估算，且排队时间不能超过请求超时；也有人提到用 dynamic-tp 结合配置中心在线调参。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-05-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "日均几百万条消息、开源 Kafka 稳跑三年：为什么要推翻重造自研",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-05）",
    "collectedDate": "2026-12-05",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-05）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581718d55d0fbca7386b0",
      "https://x.com/zcswl7961/status/2128996018318684190",
      "https://x.com/zcswl7961/status/2129029467230322826",
      "https://x.com/zcswl7961/status/2129029349517172988",
      "https://x.com/Stanllll6o/status/2129008266198065484",
      "https://x.com/uralzayets/status/2129137634584990057"
    ],
    "summaryExcerpt": "：这是一道简历追问题：作者的观点是，为了简历好看而强行引入不必要的自研复杂度，不是技术强而是架构判断力不及格。他在回复里把判断标准说成“业务体量、运维成本、团队技术栈”的权衡，认为成熟方案已满足吞吐时硬写自研是在掩盖不会做权衡。",
    "contentMarkdown": "## 日均几百万条消息、开源 Kafka 稳跑三年：为什么要推翻重造自研\n\n- 模块：简历追问与架构判断\n- 题目原文（作者自称面试候选人时的追问）：“当时公司日均消息量才几百万条，开源 Kafka 已经稳跑了三年，你决定推翻重造自研一套的业务驱动力是什么？”\n- 帖子全文要点：“为了简历好看而强行引入不必要的自研复杂度，不是技术能力强，而是架构判断力不及格”\n- 链接：[https://x.com/zcswl7961/status/2128996018318684190](https://x.com/zcswl7961/status/2128996018318684190)\n- 发布时间：2026-12-05 07:33（北京时间）\n- 浏览 2992 · 收藏 7（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129029467230322826](https://x.com/zcswl7961/status/2129029467230322826)）：\n> 真正懂架构的人，脑子里永远有一杆秤：业务体量、运维成本、团队技术栈。如果一套成熟的开源方案已经稳跑三年，且完全满足当前每秒几百条的吞吐，非要重写一套自研的，那不是在证明技术强，而是在掩盖自己不会做权衡。架构判断力不及格，比技术能力不及格更可怕，因为前者会带着整个团队在错误的方向上狂奔。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129029349517172988](https://x.com/zcswl7961/status/2129029349517172988)）：\n> 简历上写得再天花乱坠，一问业务体量就原形毕露。日均几百万条消息，开源 Kafka 绰绰有余，非要自研一套，这不叫技术追求，这叫“简历驱动开发”。很多候选人把“造轮子”和“技术深度”画等号，却忘了架构的第一原则是匹配业务复杂度。用造火箭的图纸去造自行车，除了给团队留下一堆没人维护的烂摊子，没有任何实际价值。\n<b>评论区观点</b>：\n- @Stanllll6o：日均几百万条，开源 Kafka 随便跑都绰绰有余；硬要从零造轮子，多半是为了给简历凑亮点，上线反而全是维护坑。（[https://x.com/Stanllll6o/status/2129008266198065484](https://x.com/Stanllll6o/status/2129008266198065484)）\n- @uralzayets：有。为了年底绩效，过度引入牛逼组件，这是程序员经常干的事。（[https://x.com/uralzayets/status/2129137634584990057](https://x.com/uralzayets/status/2129137634584990057)）\n<b>调查员归纳</b>：这是一道简历追问题：作者的观点是，为了简历好看而强行引入不必要的自研复杂度，不是技术强而是架构判断力不及格。他在回复里把判断标准说成“业务体量、运维成本、团队技术栈”的权衡，认为成熟方案已满足吞吐时硬写自研是在掩盖不会做权衡。评论基本附和，并有人补充“为了年底绩效过度引入牛逼组件”很常见。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-05-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 接入后幂等 / 强一致变成概率事件：核心业务怎么兜底",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-05）",
    "collectedDate": "2026-12-05",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-05）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581718d55d0fbca7386b0",
      "https://x.com/zcswl7961/status/2129185265768108193",
      "https://x.com/zcswl7961/status/2129193698634469597",
      "https://x.com/zcswl7961/status/2129193800123949359",
      "https://x.com/HieOrbit/status/2129185512586133554",
      "https://x.com/Linyun404/status/2129197022452584748"
    ],
    "summaryExcerpt": "：作者的两条回复指向同一个架构原则：在 Agent 与真实业务之间加一层确定性网关或防腐层，Agent 只输出结构化意图或参数，鉴权和写库由确定性代码执行，即“把概率的归于模型，把确定的归于代码”。评论的补充同向，强调关键操作的校验与幂等兜底，不让模型的判断直接落库。 ---",
    "contentMarkdown": "## Agent 接入后幂等 / 强一致变成概率事件：核心业务怎么兜底\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文：面试官：传统后端接口讲究“幂等性”和“强一致”，接入大模型 Agent 之后全变成了概率事件，你怎么给核心业务兜底？\n- 链接：[https://x.com/zcswl7961/status/2129185265768108193](https://x.com/zcswl7961/status/2129185265768108193)\n- 发布时间：2026-12-05 20:05（北京时间）\n- 浏览 3893 · 收藏 15（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129193698634469597](https://x.com/zcswl7961/status/2129193698634469597)，回复 @HieOrbit）：\n> 说得对，Agent 绝不能直接裸连核心数据库。所谓的“可控边界”，就是要在 Agent 和底层真实业务之间加一层确定性的网关或防腐层。Agent 只能输出结构化的意图或参数，真正的鉴权和写库，必须由底层确定性的代码来执行。这样哪怕 Agent 幻觉再严重，网关也能把它挡在核心数据之外。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2129193800123949359](https://x.com/zcswl7961/status/2129193800123949359)）：\n> 这个“输出当建议”的思路极其关键。在架构上，这叫“关注点分离”。Agent 只负责把用户的自然语言翻译成结构化的 Action，它只拥有建议权；而真正的规则校验、幂等判断、写库执行，必须完全由后端的确定性代码来接管。把概率的归于模型，把确定的归于代码，只要中间那层规则引擎足够硬，模型怎么抽风都伤不到核心链路。\n<b>评论区观点</b>：\n- @HieOrbit：核心链路还是得把 Agent 放在可控边界里，关键操作加校验和幂等兜底（[https://x.com/HieOrbit/status/2129185512586133554](https://x.com/HieOrbit/status/2129185512586133554)）\n- @Linyun404：概率输出外面套一层确定的校验，核心业务不能让模型的判断直接落库（[https://x.com/Linyun404/status/2129197022452584748](https://x.com/Linyun404/status/2129197022452584748)）\n<b>调查员归纳</b>：作者的两条回复指向同一个架构原则：在 Agent 与真实业务之间加一层确定性网关或防腐层，Agent 只输出结构化意图或参数，鉴权和写库由确定性代码执行，即“把概率的归于模型，把确定的归于代码”。评论的补充同向，强调关键操作的校验与幂等兜底，不让模型的判断直接落库。\n---"
  },
  {
    "slug": "ultimate-agent-2026-12-01-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "策划 Agent 与核验 Agent 互相打回成死循环：没有全局熔断时网关怎么三秒内掐断",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-12-01）",
    "collectedDate": "2026-12-01",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-12-01）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581388975e5a4892a5f97",
      "https://x.com/zcswl7961/status/2127554016859357683",
      "https://x.com/zcswl7961/status/2127564813182411239",
      "https://x.com/zcswl7961/status/2127564606336016805",
      "https://x.com/Silicon\\_Zen/status/2127572248202821752",
      "https://x.com/Silicon_Zen/status/2127572248202821752",
      "https://x.com/yhelloworld114/status/2127602938206187646",
      "https://x.com/haiqiang72302/status/2127590258196009099"
    ],
    "summaryExcerpt": "：作者否定“只在系统提示词里写最多互相确认三次”的回答，认为把防死循环寄托在模型自觉上，一上生产并发就是账单灾难。他在回复评论时进一步说，这道“白板并发题”是照妖镜：异步重投下消费者没做幂等，数据直接翻倍。",
    "contentMarkdown": "## 策划 Agent 与核验 Agent 互相打回成死循环：没有全局熔断时网关怎么三秒内掐断\n\n- 模块：死循环、资源预算与熔断\n- 题目原文（作者自称面试候选人时的追问）：“当策划 Agent 和核验 Agent 在处理一笔存在字段歧义的跨国清关单据时，双方因为校验口径不对齐陷入了互相打回、反复重跑的逻辑死循环，在没有全局步数熔断和单会话 Token 预算硬上限的情况下，网关层怎么在三秒内掐断这场雪崩？”\n- 帖子全文要点：作者否定“只在系统提示词里写了‘最多互相确认三次’”的回答——“把分布式系统的防死循环底线寄托在模型的提示词自觉上，一上生产并发就是账单灾难”\n- 链接：[https://x.com/zcswl7961/status/2127554016859357683](https://x.com/zcswl7961/status/2127554016859357683)\n- 发布时间：2026-12-01 08:03（北京时间）\n- 浏览 2525 · 收藏 11（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2127564813182411239](https://x.com/zcswl7961/status/2127564813182411239)）：\n<quote>\n哥们，这话太实在了。这道“白板并发题”确实是个绝佳的照妖镜。很多候选人背熟了 Agent 协同的概念，却完全不知道底层的消息总线是不可靠的。\n只要一引入异步重投机制，如果 Consumer（消费者）没有做幂等，数据直接就翻了倍。让两个 Agent 去跑同一笔单子，如果没有唯一键锁定，核验的和策划的互相踩踏，业务直接崩溃。面试先问重投和幂等，就是看看候选人有没有这种“底线思维”，连数据一致性都保不住，多智能体协同就是个炫技的玩具。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2127564606336016805](https://x.com/zcswl7961/status/2127564606336016805)，回复 @lgwny0120）：\n> 说得对。把命门交给大模型的“自觉”，那不叫架构，那叫玄学。连个重试和幂等都盘不明白，写再多 Multi-Agent 的框架也只是空中楼阁。\n<b>评论区观点</b>：\n- @Silicon\\_Zen：把硬限制放在编排器：每次 run 设全局 deadline、最大工具调用/重试数和 token/成本预算；对重复的状态转移计数，触阈值就取消整棵子任务并记录熔断原因，提示词上限只能做辅助。（[https://x.com/Silicon\\_Zen/status/2127572248202821752](https://x.com/Silicon_Zen/status/2127572248202821752)）\n- @yhelloworld114：熔断要在网关，别写在提示词里。（[https://x.com/yhelloworld114/status/2127602938206187646](https://x.com/yhelloworld114/status/2127602938206187646)）\n- @haiqiang72302：就不应该跑多 agent，直接用代码逻辑固化死就行。（[https://x.com/haiqiang72302/status/2127590258196009099](https://x.com/haiqiang72302/status/2127590258196009099)）\n<b>调查员归纳</b>：作者否定“只在系统提示词里写最多互相确认三次”的回答，认为把防死循环寄托在模型自觉上，一上生产并发就是账单灾难。他在回复评论时进一步说，这道“白板并发题”是照妖镜：异步重投下消费者没做幂等，数据直接翻倍。评论给出的熔断位置是编排器/网关：每次 run 设全局 deadline、最大工具调用与重试数、token/成本预算，对重复状态转移计数，触阈值就取消整棵子任务并记录原因。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-27-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "模型自写脚本在沙箱里触发 CPU 死锁 / 磁盘写满：怎么防拖垮同宿主机其他租户",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-27）",
    "collectedDate": "2026-11-27",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-27）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad64225812eb3c5d85a8b1af9bf",
      "https://x.com/zcswl7961/status/2126221737851494822",
      "https://x.com/jaydenliSH/status/2126237573484069036",
      "https://x.com/LeonShenul/status/2126241228815733013",
      "https://x.com/xiangnong111/status/2126326903917490309"
    ],
    "summaryExcerpt": "：候选人直接用本地子进程起了一个隔离目录跑脚本，没做 cgroups 资源配额和网络出口阻断；作者的结论是没有硬核沙箱隔离就是在系统里埋定时炸弹，并在文末征集各家的轻量沙箱方案。评论给出的方案是容器 + cgroups 限额 + 网络白名单，并补充了验收点：超时后能否清掉整棵进程树、磁盘配额耗尽后能否回收。 ---",
    "contentMarkdown": "## 模型自写脚本在沙箱里触发 CPU 死锁 / 磁盘写满：怎么防拖垮同宿主机其他租户\n\n- 模块：权限、提示注入与沙箱安全\n- 题目原文（作者自称面试候选人时的追问）：“当模型为了清洗一份结构怪异的压缩包，自己写了一段带正则回溯和多进程解压的脚本丢进沙箱执行，结果触发了 CPU 死锁或磁盘写满，怎么防止它把同宿主机上的其他租户任务一起拖垮？”\n- 帖子全文要点：候选人“直接用本地的子进程起了一个隔离目录跑的，没做过 cgroups 资源配额和网络出口阻断”；作者结论：“没有硬核沙箱隔离就是在系统里埋定时炸弹”\n- 链接：[https://x.com/zcswl7961/status/2126221737851494822](https://x.com/zcswl7961/status/2126221737851494822)\n- 发布时间：2026-11-27 15:49（北京时间）\n- 浏览 6873 · 收藏 48（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @jaydenliSH：容器加 cgroups 限额，再加网络白名单，跑之前先把资源上限钉死（[https://x.com/jaydenliSH/status/2126237573484069036](https://x.com/jaydenliSH/status/2126237573484069036)）\n- @LeonShenul：还得测超时后能否清掉整棵进程树、磁盘配额耗尽后能否回收；只杀入口进程，子进程和临时文件继续占资源（[https://x.com/LeonShenul/status/2126241228815733013](https://x.com/LeonShenul/status/2126241228815733013)）\n- @xiangnong111：cgroups seccomp namespace都是基本设置（[https://x.com/xiangnong111/status/2126326903917490309](https://x.com/xiangnong111/status/2126326903917490309)）\n<b>调查员归纳</b>：候选人直接用本地子进程起了一个隔离目录跑脚本，没做 cgroups 资源配额和网络出口阻断；作者的结论是没有硬核沙箱隔离就是在系统里埋定时炸弹，并在文末征集各家的轻量沙箱方案。评论给出的方案是容器 + cgroups 限额 + 网络白名单，并补充了验收点：超时后能否清掉整棵进程树、磁盘配额耗尽后能否回收。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-26-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "多 Agent 串行到第三步写外部工具：审批挂起/超时重连后，怎么不重复副作用且上下文不丢",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-26）",
    "collectedDate": "2026-11-26",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-26）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad64225814a9b32c65fee4bd8c7",
      "https://x.com/zcswl7961/status/2125741825906360686",
      "https://x.com/\\_Yangtze/status/2125797075728400651",
      "https://x.com/_Yangtze/status/2125797075728400651",
      "https://x.com/ho\\_bevan/status/2126007914410475546",
      "https://x.com/ho_bevan/status/2126007914410475546",
      "https://x.com/ho\\_bevan/status/2126012243930452186",
      "https://x.com/ho_bevan/status/2126012243930452186",
      "https://x.com/sensen2028/status/2125852754086404249"
    ],
    "summaryExcerpt": "：候选人只答“编排框架自带 checkpoint，没单独处理过工具侧幂等和状态版本冲突”，作者认为把状态一致性和外部副作用隔离全押在框架默认 checkpoint 上，高并发恢复时容易出脏状态。评论指出 checkpoint 只保证编排状态能读回来，外部写会不会再跑要另算：用业务单号或执行版本做去重键、每步先写 run log 再执行。 ---",
    "contentMarkdown": "## 多 Agent 串行到第三步写外部工具：审批挂起/超时重连后，怎么不重复副作用且上下文不丢\n\n- 模块：故障处理：重试、补偿回滚、断点恢复与打断\n- 题目原文（作者自称面试候选人时的追问）：“多 Agent 串行跑到第三步调用外部写工具时，上游触发人工审批挂起或超时重连，恢复执行后，怎么保证已完成的子任务不重复执行副作用，同时上下文状态不会丢？”\n- 帖子全文要点：作者否定“编排框架自带 checkpoint，没单独处理过工具侧幂等和状态版本冲突”——“把状态一致性和外部副作用隔离全寄托在框架默认 checkpoint 上，真到高并发恢复时很容易出脏状态”\n- 链接：[https://x.com/zcswl7961/status/2125741825906360686](https://x.com/zcswl7961/status/2125741825906360686)\n- 发布时间：2026-11-26 08:02（北京时间）\n- 浏览 8272 · 收藏 54（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @\\_Yangtze：框架自带的 checkpoint，通常只保证编排状态能读回来。外部写工具会不会再跑一次，要另算……一边是这次恢复的执行版本，一边是业务单号（[https://x.com/\\_Yangtze/status/2125797075728400651](https://x.com/_Yangtze/status/2125797075728400651)）\n- @ho\\_bevan：每個 agent 每做一步就先寫一行到 run log，寫完才執行（[https://x.com/ho\\_bevan/status/2126007914410475546](https://x.com/ho_bevan/status/2126007914410475546)）\n- @ho\\_bevan：我這邊還多寫一行：執行前先把「這一步打算做什麼」寫進去（[https://x.com/ho\\_bevan/status/2126012243930452186](https://x.com/ho_bevan/status/2126012243930452186)）\n- @sensen2028：我会追问工具调用的去重键和状态版本怎么设计，框架只管存，幂等得自己兜（[https://x.com/sensen2028/status/2125852754086404249](https://x.com/sensen2028/status/2125852754086404249)）\n<b>调查员归纳</b>：候选人只答“编排框架自带 checkpoint，没单独处理过工具侧幂等和状态版本冲突”，作者认为把状态一致性和外部副作用隔离全押在框架默认 checkpoint 上，高并发恢复时容易出脏状态。评论指出 checkpoint 只保证编排状态能读回来，外部写会不会再跑要另算：用业务单号或执行版本做去重键、每步先写 run log 再执行。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-26-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "长任务压缩上下文后预算 / 权限边界被挤掉，子 Agent 又死循环：工程上怎么卡死",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-26）",
    "collectedDate": "2026-11-26",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-26）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad64225814a9b32c65fee4bd8c7",
      "https://x.com/zcswl7961/status/2125835694073352229",
      "https://x.com/wojackoz/status/2126165856346366055",
      "https://x.com/Rk1ngggg/status/2126001088113349027",
      "https://x.com/jacklin\\_1202/status/2126189741163028551",
      "https://x.com/jacklin_1202/status/2126189741163028551",
      "https://x.com/zcswl7961/status/2125873411696308713",
      "https://x.com/ninting3/status/2125877638220894665"
    ],
    "summaryExcerpt": "：候选人答“系统提示词里写了严格遵守预算与步数限制，框架也配了最大迭代次数”，作者认为把硬约束和循环熔断全交给 Prompt 和默认步数上限，遇到复杂分支仍会烧账单或越权。评论的共识是把预算、权限和停止条件放在外层编排/网关里（压缩只动对话历史），并在工具侧对同参数重复调用熔断；也有评论质疑这类面试题除了吸引互动有没有意义，作者回复“有着场景就是要深入的挖掘”。 ---",
    "contentMarkdown": "## 长任务压缩上下文后预算 / 权限边界被挤掉，子 Agent 又死循环：工程上怎么卡死\n\n- 模块：死循环、资源预算与熔断\n- 题目原文（作者自称面试候选人时的追问）：“长任务跑了几十轮触发上下文压缩后，早期定下的预算上限或权限边界被挤掉了，子 Agent 又在工具调用里陷入死循环，工程上怎么卡死？”\n- 帖子全文要点：作者否定“系统提示词里写了‘严格遵守预算与步数限制’，框架也配了最大迭代次数”——“把硬约束和循环熔断全交给 Prompt 和默认步数上限，遇到复杂分支依然会烧账单或越权”\n- 链接：[https://x.com/zcswl7961/status/2125835694073352229](https://x.com/zcswl7961/status/2125835694073352229)\n- 发布时间：2026-11-26 14:15（北京时间）\n- 浏览 1506 · 收藏 4（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @wojackoz：把预算和权限写在 Prompt 里，等于把防火墙规则写在免责声明里，上下文一压缩全忘光；硬边界要放在模型外面的网关层，按单任务卡死 token 额度、工具白名单和重复调用熔断。（[https://x.com/wojackoz/status/2126165856346366055](https://x.com/wojackoz/status/2126165856346366055)）\n- @Rk1ngggg：预算和停止条件放外层编排里，压缩也不丢；工具侧同参数重复直接熔断。（[https://x.com/Rk1ngggg/status/2126001088113349027](https://x.com/Rk1ngggg/status/2126001088113349027)）\n- @jacklin\\_1202：硬约束不靠提示词：预算和步数由程序在外面卡，长任务开始就写进账本（负责人、阶段、截止时间），看门狗每 3 分钟扫一次，沉默超阈值就当作故障升级。（[https://x.com/jacklin\\_1202/status/2126189741163028551](https://x.com/jacklin_1202/status/2126189741163028551)）\n- @ninting3：质疑：这类面试题除了吸引互动和出现在时间线上有什么意义。（作者对该评论的回复原文“有着场景就是要深入的挖掘”：[https://x.com/zcswl7961/status/2125873411696308713](https://x.com/zcswl7961/status/2125873411696308713)）（[https://x.com/ninting3/status/2125877638220894665](https://x.com/ninting3/status/2125877638220894665)）\n<b>调查员归纳</b>：候选人答“系统提示词里写了严格遵守预算与步数限制，框架也配了最大迭代次数”，作者认为把硬约束和循环熔断全交给 Prompt 和默认步数上限，遇到复杂分支仍会烧账单或越权。评论的共识是把预算、权限和停止条件放在外层编排/网关里（压缩只动对话历史），并在工具侧对同参数重复调用熔断；也有评论质疑这类面试题除了吸引互动有没有意义，作者回复“有着场景就是要深入的挖掘”。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-25-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "中间指标缺了一半、模型却顺着残缺数据编出归因结论：怎么拦截",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-25）",
    "collectedDate": "2026-11-25",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-25）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581059079f7820ad39865",
      "https://x.com/zcswl7961/status/2125399570309890088",
      "https://x.com/zcswl7961/status/2125498329975173314",
      "https://x.com/realJustinSoong/status/2125744144018739204",
      "https://x.com/sao\\_hui\\_/status/2126294433545244836",
      "https://x.com/sao_hui_/status/2126294433545244836",
      "https://x.com/rainwaterJay/status/2125470421059596558"
    ],
    "summaryExcerpt": "：作者否定“提示词里写‘发现数据异常请主动停止分析’”的回答，认为这是把数据完整性校验寄托在模型自觉上；他在回复评论时点明方向：完整性要靠确定性的工程手段，比如数据校验工具。评论落到具体做法：查询工具返回数据覆盖到的时间点、应到/实到事件数，链路上插入结果断言，缺字段就断掉；并要区分“缺了半小时埋点”与“真实的零”是两种结果。 ---",
    "contentMarkdown": "## 中间指标缺了一半、模型却顺着残缺数据编出归因结论：怎么拦截\n\n- 模块：RAG、文档解析与数据校验\n- 题目原文（作者自称面试候选人时的追问）：“当 Agent 连续调用四五个查询工具做归因分析，第二步拿到的中间指标其实已经因为上游埋点延迟缺失了一半，模型却没报错、直接顺着残缺数据一本正经往下编出了一整套归因结论，你们怎么拦截？”\n- 帖子全文要点：作者否定“提示词里写了‘如果发现数据异常请主动停止分析并提示用户’”——「把数据完整性校验全寄托在模型的“自觉”上，一旦上生产就是隐形事故」\n- 链接：[https://x.com/zcswl7961/status/2125399570309890088](https://x.com/zcswl7961/status/2125399570309890088)\n- 发布时间：2026-11-25 09:22（北京时间）\n- 浏览 13789 · 收藏 64（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2125498329975173314](https://x.com/zcswl7961/status/2125498329975173314)，回复 @5egrth）：\n> 完整性是要结合确定性的工程范式，比如数据校验的工具去处理，肯定不能通过自然查询去约束\n<b>评论区观点</b>：\n- @realJustinSoong：我会让查询工具把数据覆盖到哪个时间点、应到和实到事件数一起返回，校验过再放进归因链。缺了半小时埋点和真实的零，得是两种结果（[https://x.com/realJustinSoong/status/2125744144018739204](https://x.com/realJustinSoong/status/2125744144018739204)）\n- @sao\\_hui\\_：链路上插一步查询结果断言，缺字段直接断掉，别让模型接着编（[https://x.com/sao\\_hui\\_/status/2126294433545244836](https://x.com/sao_hui_/status/2126294433545244836)）\n- @rainwaterJay：提示词拦不住这种事，还是得在工具返回那层做校验，数据缺了就掐断（[https://x.com/rainwaterJay/status/2125470421059596558](https://x.com/rainwaterJay/status/2125470421059596558)）\n<b>调查员归纳</b>：作者否定“提示词里写‘发现数据异常请主动停止分析’”的回答，认为这是把数据完整性校验寄托在模型自觉上；他在回复评论时点明方向：完整性要靠确定性的工程手段，比如数据校验工具。评论落到具体做法：查询工具返回数据覆盖到的时间点、应到/实到事件数，链路上插入结果断言，缺字段就断掉；并要区分“缺了半小时埋点”与“真实的零”是两种结果。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-24-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "百页跨页合并单元格 PDF / 凌晨更新价格表：切分不丢上下文、检索秒级剔除旧版本",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-24）",
    "collectedDate": "2026-11-24",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-24）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258144844bd0b01b43125e",
      "https://x.com/zcswl7961/status/2125024347857564151",
      "https://x.com/zcswl7961/status/2125214700279660982",
      "https://x.com/zcswl7961/status/2125101222126653827",
      "https://x.com/zcswl7961/status/2125243351607955717",
      "https://x.com/pengfeituan/status/2125207074841981271",
      "https://x.com/hppzyy/status/2125368076145393793",
      "https://x.com/msdevelx/status/2125704310419829210",
      "https://x.com/marskernel/status/2125099706141581818",
      "https://x.com/williamdotai/status/2125062815866319248"
    ],
    "summaryExcerpt": "：候选人前二十分钟讲得头头是道，被问到跨页合并单元格和价格表更新时，答案是“开源库默认按字符数切分、每天半夜全量删库重建索引”。作者在正文只记录了这个答法和“演示跑通与处理高频变动、结构破碎的活数据之间差一条工程鸿沟”的评语；在评论里他认同关系性、确定性的数据不该向量化进 RAG，推荐用 MinerU 做文档解析，并强调面试是让人发散思考而不是要求“保证”做到。",
    "contentMarkdown": "## 百页跨页合并单元格 PDF / 凌晨更新价格表：切分不丢上下文、检索秒级剔除旧版本\n\n- 模块：RAG、文档解析与数据校验\n- 题目原文（作者自称面试候选人时的追问）：“当用户上传了一百页包含跨页合并单元格的财务报表 PDF，或者业务部门凌晨刚更新了产品价格表，你的系统怎么保证切分不丢上下文、且检索能秒级剔除旧版本？”\n- 帖子全文要点：候选人答“直接调了开源库的默认按字符数切分，更新的话……每天半夜全量删库重建一次索引”；作者评语：“把几百兆的静态文档跑通 Demo 和处理真实企业里高频变动、结构破碎的活数据之间，差着整整一条工程鸿沟”\n- 链接：[https://x.com/zcswl7961/status/2125024347857564151](https://x.com/zcswl7961/status/2125024347857564151)\n- 发布时间：2026-11-24 08:31（北京时间）\n- 浏览 27326 · 收藏 129（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2125214700279660982](https://x.com/zcswl7961/status/2125214700279660982)，回复 @pengfeituan）：\n> 你说的其实就是要取出出来什么应该是向量数据，通过rag ，<br />关系性确定性的数据确实不应该变成向量有rag\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2125101222126653827](https://x.com/zcswl7961/status/2125101222126653827)，回复 @marskernel）：\n> 面试是让你发散逻辑思维，对于结构化的PDF 的解析 向量的场景的思考，也不是说去保证呀\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2125243351607955717](https://x.com/zcswl7961/status/2125243351607955717)，回复 @skyxiaowang）：\n> minerU 试试呢\n<b>评论区观点</b>：\n- @pengfeituan：rag本质上是文档型数据，精确信息是关系型数据，适合暴露出tool或接口动态查（[https://x.com/pengfeituan/status/2125207074841981271](https://x.com/pengfeituan/status/2125207074841981271)）\n- @hppzyy：真趟过坑的人第一句会反问：这表你要还原版式还是只抽数值？两条链路天差地别（[https://x.com/hppzyy/status/2125368076145393793](https://x.com/hppzyy/status/2125368076145393793)）\n- @msdevelx：With pgvector the dawn update is an UPDATE, not a rebuild……the old price leaves retrieval at commit.（[https://x.com/msdevelx/status/2125704310419829210](https://x.com/msdevelx/status/2125704310419829210)）\n- @marskernel：说实话，有点故意刁难了，跨页合并表格识别你能保证嘛？（[https://x.com/marskernel/status/2125099706141581818](https://x.com/marskernel/status/2125099706141581818)）\n- @williamdotai：继续追问：一条文档被撤销权限或紧急下架后，向量库、缓存和引用链路多久能全部失效？解析切不好顶多答得不全，旧价和越权内容还在被召回才是真正会让业务停用系统的坑。（[https://x.com/williamdotai/status/2125062815866319248](https://x.com/williamdotai/status/2125062815866319248)）\n<b>调查员归纳</b>：候选人前二十分钟讲得头头是道，被问到跨页合并单元格和价格表更新时，答案是“开源库默认按字符数切分、每天半夜全量删库重建索引”。作者在正文只记录了这个答法和“演示跑通与处理高频变动、结构破碎的活数据之间差一条工程鸿沟”的评语；在评论里他认同关系性、确定性的数据不该向量化进 RAG，推荐用 MinerU 做文档解析，并强调面试是让人发散思考而不是要求“保证”做到。评论给了方向：区分“还原版式”还是“只抽数值”两条链路；增量 UPDATE 取代全量重建，使旧价格在提交时就退出检索；还有人追问文档下架后向量库、缓存和引用链路多久能全部失效。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-23-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "外部脏数据导致无限自我修正循环：架构在哪一层强制掐断",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-23）",
    "collectedDate": "2026-11-23",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-23）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad64225817bbc02ff2aab6c666c",
      "https://x.com/zcswl7961/status/2124673033386561833",
      "https://x.com/FreedomAlei/status/2124788859770904612",
      "https://x.com/Rk1ngggg/status/2125033102712226080",
      "https://x.com/Rk1ngggg/status/2125034939335020676",
      "https://x.com/CosmicUndercurr/status/2124892143831646567",
      "https://x.com/KevinWeb3Nomad/status/2124927235983557070"
    ],
    "summaryExcerpt": "：作者否定“在 Prompt 里限制最多思考三次”的回答，理由是模型推理是概率性的、不会严格数轮数；他要求的是代码层的最大步数（Max Steps）、Token 预算熔断和状态检测。评论补充：步数、工具调用次数和墙钟时间要一起设限、按维度熔断；工具反复返回同一份脏数据就停掉本轮；触到上限后这单任务怎么收尾也值得请候选人讲清楚。 ---",
    "contentMarkdown": "## 外部脏数据导致无限自我修正循环：架构在哪一层强制掐断\n\n- 模块：死循环、资源预算与熔断\n- 题目原文（作者自称面试候选人时的追问）：“如果 Agent 在多轮工具调用时，因为外部接口返回的脏数据陷入了无限自我修正循环，你的架构在哪个层级能强制把它掐断？”\n- 帖子全文要点：作者否定“在 Prompt 里限制它最多思考三次”的回答——“模型推理是概率性的，根本不会严格数自己思考了几轮；没有代码层的最大步数硬限制（Max Steps）、Token 预算熔断和状态检测，一个异常请求就能在几分钟内把整条队列和 API 额度全打爆”\n- 链接：[https://x.com/zcswl7961/status/2124673033386561833](https://x.com/zcswl7961/status/2124673033386561833)\n- 发布时间：2026-11-23 09:15（北京时间）\n- 浏览 6083 · 收藏 28（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @FreedomAlei：防护得在代码层，Max Steps、Token 熔断、状态检测，一样都不能少（[https://x.com/FreedomAlei/status/2124788859770904612](https://x.com/FreedomAlei/status/2124788859770904612)）\n- @Rk1ngggg：光卡 token 不够，步数、工具调用和墙钟时间也得一起顶（[https://x.com/Rk1ngggg/status/2125033102712226080](https://x.com/Rk1ngggg/status/2125033102712226080)）\n- @Rk1ngggg：不然模型一绕圈，预算看着稳，实际耗时先崩，最好按维度熔断（[https://x.com/Rk1ngggg/status/2125034939335020676](https://x.com/Rk1ngggg/status/2125034939335020676)）\n- @CosmicUndercurr：我会把步数和 Token 上限设在运行时，工具一直吐回同一份脏数据就停掉这轮任务（[https://x.com/CosmicUndercurr/status/2124892143831646567](https://x.com/CosmicUndercurr/status/2124892143831646567)）\n- @KevinWeb3Nomad：上线前还得有资源上限、超时退出和人工接管；最值得请候选人讲的，是触到上限后这单任务怎么收尾（[https://x.com/KevinWeb3Nomad/status/2124927235983557070](https://x.com/KevinWeb3Nomad/status/2124927235983557070)）\n<b>调查员归纳</b>：作者否定“在 Prompt 里限制最多思考三次”的回答，理由是模型推理是概率性的、不会严格数轮数；他要求的是代码层的最大步数（Max Steps）、Token 预算熔断和状态检测。评论补充：步数、工具调用次数和墙钟时间要一起设限、按维度熔断；工具反复返回同一份脏数据就停掉本轮；触到上限后这单任务怎么收尾也值得请候选人讲清楚。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-20-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 调外部写接口网络超时：怎么保证下游不被重复扣款 / 重复写入",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-20）",
    "collectedDate": "2026-11-20",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-20）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581ac9f44f5460ea02a75",
      "https://x.com/zcswl7961/status/2123574041353367856",
      "https://x.com/yhelloworld114/status/2123799500422869278",
      "https://x.com/hppzyy/status/2123939508165251353",
      "https://x.com/XuShifu100/status/2124020544719008135"
    ],
    "summaryExcerpt": "：作者明确否定“在系统提示词里告诉模型遇到报错别重复调用”，理由是把分布式系统最底层的幂等校验寄托在模型的“自觉”上；帖中没有给出完整的正面方案。评论补出了正面方向：幂等键加状态机；超时不等于失败，所以要“插入即占位、冲突返回首次结果”，而不是“先查后写”（@hppzyy 称自己压测 200 并发下先查后写仍有约千分之三的重复写入）。 ---",
    "contentMarkdown": "## Agent 调外部写接口网络超时：怎么保证下游不被重复扣款 / 重复写入\n\n- 模块：幂等、分布式一致性与传统后端基本功\n- 题目原文（作者自称面试候选人时的追问）：“如果 Agent 在调用外部写接口时发生网络超时，你怎么保证下游不被重复扣款或重复写入？”\n- 帖子全文要点：作者批评候选人“可以在系统提示词里告诉模型，遇到报错不要重复调用”的回答——「把分布式系统最底层的幂等性校验全寄托在模型的“自觉”上，这种代码一旦推上生产环境就是定时炸弹」\n- 链接：[https://x.com/zcswl7961/status/2123574041353367856](https://x.com/zcswl7961/status/2123574041353367856)\n- 发布时间：2026-11-20 08:28（北京时间）\n- 浏览 38448 · 收藏 164（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @yhelloworld114：没有幂等键，超时重试就是双花（[https://x.com/yhelloworld114/status/2123799500422869278](https://x.com/yhelloworld114/status/2123799500422869278)）\n- @hppzyy：超时不等于失败，请求可能还在路上。我压测“先查后写”，200 并发下重复写入约千分之三；改成上游生成幂等键、插入即占位、冲突时返回首次结果，才归零（[https://x.com/hppzyy/status/2123939508165251353](https://x.com/hppzyy/status/2123939508165251353)）\n- @XuShifu100：幂等键加状态机是底线，只答概念的一问就露馅（[https://x.com/XuShifu100/status/2124020544719008135](https://x.com/XuShifu100/status/2124020544719008135)）\n<b>调查员归纳</b>：作者明确否定“在系统提示词里告诉模型遇到报错别重复调用”，理由是把分布式系统最底层的幂等校验寄托在模型的“自觉”上；帖中没有给出完整的正面方案。评论补出了正面方向：幂等键加状态机；超时不等于失败，所以要“插入即占位、冲突返回首次结果”，而不是“先查后写”（@hppzyy 称自己压测 200 并发下先查后写仍有约千分之三的重复写入）。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-20-02",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "模型被恶意输入诱导生成删除核心目录的 Shell 命令：执行层在哪一步拦截",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-20）",
    "collectedDate": "2026-11-20",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-20）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581ac9f44f5460ea02a75",
      "https://x.com/zcswl7961/status/2123585869412020358",
      "https://x.com/zcswl7961/status/2123648330714730747",
      "https://x.com/zcswl7961/status/2123647657298297121",
      "https://x.com/balon\\_f3/status/2123609283485155757",
      "https://x.com/balon_f3/status/2123609283485155757",
      "https://x.com/KevinWeb3Nomad/status/2123636989031522446",
      "https://x.com/xiangnong111/status/2123632096497557570"
    ],
    "summaryExcerpt": "：候选人的运维助手演示很炫，但没有命令白名单校验、没有容器沙箱，直接用宿主机 Root 权限裸跑；作者的结论是给工具套上权限护栏和熔断机制才算工程落地。他在评论回复里补了落点：在 ReAct Harness 框架层做 middleware，在 pre-tool 调用阶段拦截，Agent 必须在应有的权限框架下运行。",
    "contentMarkdown": "## 模型被恶意输入诱导生成删除核心目录的 Shell 命令：执行层在哪一步拦截\n\n- 模块：权限、提示注入与沙箱安全\n- 题目原文（作者自称面试候选人时的追问）：“如果模型被恶意输入诱导，生成了一条删除核心目录的 Shell 命令，你的执行层在哪一步能把这条指令拦截下来？”\n- 帖子全文要点：候选人代码没有命令白名单校验、没有容器沙箱隔离，直接拿宿主机 Root 权限裸跑；作者结论：“给工具套上权限护栏和熔断机制，才是工程落地的开始”\n- 链接：[https://x.com/zcswl7961/status/2123585869412020358](https://x.com/zcswl7961/status/2123585869412020358)\n- 发布时间：2026-11-20 09:15（北京时间）\n- 浏览 1053 · 收藏 8（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2123648330714730747](https://x.com/zcswl7961/status/2123648330714730747)，回复 @xiangnong111）：\n> 其实就是在ReAct Harness Agent 框架层面可以做一些middleware，pre tools 调用去处理\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2123647657298297121](https://x.com/zcswl7961/status/2123647657298297121)，回复 @KevinWeb3Nomad）：\n> 这个是基础，模型Agent 一定在具备他应有的权限框架下运行\n<b>评论区观点</b>：\n- @balon\\_f3：经验是模型只输出意图，命令由执行层从白名单拼装，删除类先预演再人工确认，权限最小化。（[https://x.com/balon\\_f3/status/2123609283485155757](https://x.com/balon_f3/status/2123609283485155757)）\n- @KevinWeb3Nomad：模型能生成命令不代表它该有执行权限；危险操作要有隔离、明确授权和审计，不能只靠提示词阻止。（[https://x.com/KevinWeb3Nomad/status/2123636989031522446](https://x.com/KevinWeb3Nomad/status/2123636989031522446)）\n- @xiangnong111：在 pre-tool 的钩子里就该拦下来（参考 pi-agent 架构）。（[https://x.com/xiangnong111/status/2123632096497557570](https://x.com/xiangnong111/status/2123632096497557570)）\n<b>调查员归纳</b>：候选人的运维助手演示很炫，但没有命令白名单校验、没有容器沙箱，直接用宿主机 Root 权限裸跑；作者的结论是给工具套上权限护栏和熔断机制才算工程落地。他在评论回复里补了落点：在 ReAct Harness 框架层做 middleware，在 pre-tool 调用阶段拦截，Agent 必须在应有的权限框架下运行。评论补充了“模型只输出意图、命令由执行层从白名单拼装、删除类先预演再人工确认、权限最小化”。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-20-03",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Agent 准确率 99% 的测试集是怎么构建的",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-20）",
    "collectedDate": "2026-11-20",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-20）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581ac9f44f5460ea02a75",
      "https://x.com/zcswl7961/status/2123661366678405415",
      "https://x.com/zcswl7961/status/2123673720627879968",
      "https://x.com/realJustinSoong/status/2123682145336266827",
      "https://x.com/Rk1ngggg/status/2123738757857730859",
      "https://x.com/jihubiran/status/2124015822498939367"
    ],
    "summaryExcerpt": "：作者的质疑是：号称 99% 的测试集十有八九是开发团队拍脑袋写的几十条标准问句，没有包含脏数据、异常边界和对抗样本的自动化评测集，高准确率只是实验室幻觉。评论把它推进成上线验收标准：按失败成本加权、越权/重复提交单列为上线门槛、留不参与调参的盲测集、把线上故障沉淀为回归集，还有人追问真实日志回流 Eval 时怎么脱敏采样。 ---",
    "contentMarkdown": "## Agent 准确率 99% 的测试集是怎么构建的\n\n- 模块：可观测性、评测、模型切换与降级\n- 题目原文（作者自称面试候选人时的追问）：“你这个 99% 的测试集是怎么构建的？”\n- 帖子全文要点：“没有建立起包含脏数据、异常边界和对抗样本的自动化评测集（Eval），所有的‘高准确率’都只是自欺欺人的实验室幻觉”\n- 链接：[https://x.com/zcswl7961/status/2123661366678405415](https://x.com/zcswl7961/status/2123661366678405415)\n- 发布时间：2026-11-20 14:15（北京时间）\n- 浏览 490 · 收藏 2（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2123673720627879968](https://x.com/zcswl7961/status/2123673720627879968)，回复 @sahuaja3669）：\n> 哥们，这话太实在了。这招面试极其狠辣，直接就能把那些只跑过 Demo 的候选人问出一身冷汗。\n<b>评论区观点</b>：\n- @realJustinSoong：先看错误会造成什么后果：越权执行、重复提交要单独列成上线门槛，不能混进平均准确率；模型没把握时能否停下交给人确认，也要放进验收。（[https://x.com/realJustinSoong/status/2123682145336266827](https://x.com/realJustinSoong/status/2123682145336266827)）\n- @Rk1ngggg：按失败成本加权吧，错别字和越权边界不该同权重，误放行比答偏更疼。（[https://x.com/Rk1ngggg/status/2123738757857730859](https://x.com/Rk1ngggg/status/2123738757857730859)）\n- @jihubiran：把盲测也写进验收：上周的故障进回归集，本周的新样本先留着，上线前再跑，这样能看出修复遇到真实的新输入还管不管用。（[https://x.com/jihubiran/status/2124015822498939367](https://x.com/jihubiran/status/2124015822498939367)）\n<b>调查员归纳</b>：作者的质疑是：号称 99% 的测试集十有八九是开发团队拍脑袋写的几十条标准问句，没有包含脏数据、异常边界和对抗样本的自动化评测集，高准确率只是实验室幻觉。评论把它推进成上线验收标准：按失败成本加权、越权/重复提交单列为上线门槛、留不参与调参的盲测集、把线上故障沉淀为回归集，还有人追问真实日志回流 Eval 时怎么脱敏采样。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-17-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "日报昨天对、今天少了一整列：先翻哪里",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-17）",
    "collectedDate": "2026-11-17",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-17）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad64225817ca112ff5d405e10e0",
      "https://x.com/zcswl7961/status/2122552812269629729",
      "https://x.com/zcswl7961/status/2122557399299203536",
      "https://x.com/zcswl7961/status/2122562549304697031",
      "https://x.com/balon\\_f3/status/2122554023257727155",
      "https://x.com/balon_f3/status/2122554023257727155",
      "https://x.com/mclongwu/status/2122689573796954380",
      "https://x.com/KevinWeb3Nomad/status/2122875967362449636"
    ],
    "summaryExcerpt": "：候选人先答“看提示词是否改过”“重跑一遍”，被追问“重跑结果和昨天一样呢”后才答出要看中间几步有没有存下来。作者的工程结论是：每次 Tool Call 的输入输出单独落一份、与 Trace 分开存，避免被上下文压缩吃掉，这样回放时能直接对上哪一步少了字段。",
    "contentMarkdown": "## 日报昨天对、今天少了一整列：先翻哪里\n\n- 模块：可观测性、评测、模型切换与降级\n- 题目原文（作者自称面试候选人时的追问）：“面试时我把题推过去：给客户跑的日报，昨天对，今天少了一整列，你先翻哪里。”\n- 帖子全文要点：作者所在组踩过 Trace 只留每轮模型输出、工具结果被上下文压缩吃掉的坑；“后来把每次 Tool Call 的输入输出单独落一份，跟 Trace 分开存，回放时能直接对上哪步少了字段”\n- 链接：[https://x.com/zcswl7961/status/2122552812269629729](https://x.com/zcswl7961/status/2122552812269629729)\n- 发布时间：2026-11-17 12:50（北京时间）\n- 浏览 326 · 收藏 0（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2122557399299203536](https://x.com/zcswl7961/status/2122557399299203536)）：\n<quote>\n哥们，这话太实在了。排查线上故障，最怕的就是“黑盒瞎猜”。如果连模型当时到底传了什么参数进去都不知道，查一宿也是白搭。\n把这套独立的执行记录做好，等于给系统装了“行车记录仪”。值班的人不需要去猜模型是怎么想的，直接看记录：哦，这一步少了 tenant\\_id，或者这个工具的结果没落盘。问题瞬间就从“烧脑推理题”变成了“找不同游戏”。这不仅省了发际线，还极大缩短了系统的故障恢复时间（MTTR）。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2122562549304697031](https://x.com/zcswl7961/status/2122562549304697031)，回复 @surlymochan）：\n> 说得好啊，这比喻太绝了。排查线上事故就像法医勘察，第一案发现场是最宝贵的。你连现场都没看明白，直接重跑一遍，这跟一把火把案发现场烧了重新盖个别墅有什么区别？\n<b>评论区观点</b>：\n- @balon\\_f3：优先看过程快照；重跑容易被隐式上下文覆盖，工具入参独立落盘才能锁定字段断点。（[https://x.com/balon\\_f3/status/2122554023257727155](https://x.com/balon_f3/status/2122554023257727155)）\n- @mclongwu：重跑结果一样并不等于问题不在中间步骤；工具输入输出若被压缩掉，回放就对不上当时的取数条件。每次调用单独落下、与模型输出分开存是实在的改法；追问记录里要不要连时间、来源和过滤条件一起存。（[https://x.com/mclongwu/status/2122689573796954380](https://x.com/mclongwu/status/2122689573796954380)）\n- @KevinWeb3Nomad：先确认源数据有没有那一列，再沿着每一步的输入输出追；没有中间记录，排查就只能靠猜。（[https://x.com/KevinWeb3Nomad/status/2122875967362449636](https://x.com/KevinWeb3Nomad/status/2122875967362449636)）\n<b>调查员归纳</b>：候选人先答“看提示词是否改过”“重跑一遍”，被追问“重跑结果和昨天一样呢”后才答出要看中间几步有没有存下来。作者的工程结论是：每次 Tool Call 的输入输出单独落一份、与 Trace 分开存，避免被上下文压缩吃掉，这样回放时能直接对上哪一步少了字段。作者在回复里用“案发现场”“行车记录仪”作类比；评论一致认为重跑会洗掉现场。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-13-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Tool Call 少传字段怎么不崩（写分区表的工具漏了 dt 该停在哪）",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-13）",
    "collectedDate": "2026-11-13",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-13）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581e3ba01cf9a39f1163d",
      "https://x.com/zcswl7961/status/2121167434468208967",
      "https://x.com/zcswl7961/status/2121540620041031890",
      "https://x.com/zcswl7961/status/2121239806793683323",
      "https://x.com/zcswl7961/status/2121220284598661465",
      "https://x.com/TowerRushTroopy/status/2121288927411925403",
      "https://x.com/sahuaja3669/status/2121196641856168069",
      "https://x.com/huang18825/status/2121409226069451145"
    ],
    "summaryExcerpt": "：作者把“在提示词里再强调一次必填”视为不及格答案，及格线是现场写出 Pydantic 校验，并在失败时把报错回传给模型自纠，而不是抛异常断链。他在回复里划了边界：框架可做实体校验，但业务规则（如请假天数不能超年假余额）必须在后端业务代码里硬拦截；自纠重试的前提是 Tool Call 幂等或无高风险破坏力。",
    "contentMarkdown": "## Tool Call 少传字段怎么不崩（写分区表的工具漏了 dt 该停在哪）\n\n- 模块：Tool Call 参数校验\n- 题目原文（作者自称面试候选人时的追问）：“Tool Call 少传字段怎么不崩？”\n- 帖子全文要点：候选人说“在提示词里再强调一次必填吧”；作者让他现场补 Pydantic 校验，“他写完才反应过来，失败时该回传报错让模型自纠，而不是抛异常断掉整条链”\n- 链接：[https://x.com/zcswl7961/status/2121167434468208967](https://x.com/zcswl7961/status/2121167434468208967)\n- 发布时间：2026-11-13 17:05（北京时间）\n- 浏览 5556 · 收藏 24（抓取于 2026-12-11 15:51）\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2121540620041031890](https://x.com/zcswl7961/status/2121540620041031890)）：\n<quote>\n说得对啊，框架可以做实体校验，但绝不能碰业务逻辑。因为业务规则是高频变化的，如果把这些规则写进框架或者 Prompt 里，那就成了灾难。\n比如“请假天数不能超过年假余额”这种规则，必须写在后端的业务代码里做硬拦截。Agent 经过框架校验后，拿着合法的参数去调用业务 API，业务 API 拒绝它，模型再把错误原因翻译成人话返回给用户。这样一来，大模型只负责“沟通”，业务代码负责“执法”，系统的稳定性和可维护性就都保住了。\n</quote>\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2121239806793683323](https://x.com/zcswl7961/status/2121239806793683323)，回复 @zfy6868）：\n> 非常同意“单条报错不可怕，反馈给模型就行”。但我补充一个前提：这个 Tool Call 必须是幂等的，或者不具备高风险的破坏力。\n<b>来自作者</b>（[https://x.com/zcswl7961/status/2121220284598661465](https://x.com/zcswl7961/status/2121220284598661465)，回复 @fny1243451）：\n> 精辟。模型决定上限，框架决定下限。没有 Pydantic 和容错闭环的 Agent，本质上就是给大模型发了一把没装保险的枪。面试考他参数不全怎么办，考的根本不是 Pydantic 语法，而是他有没有守住系统底线的工程直觉。\n<b>评论区观点</b>：\n- @TowerRushTroopy：必填和选填字段要明确：缺选填时 tool 合理给默认值，缺必填时明确报错并给出修正提示；很多人的问题不是不会写 agent，而是不会按标准写后端 API。（[https://x.com/TowerRushTroopy/status/2121288927411925403](https://x.com/TowerRushTroopy/status/2121288927411925403)）\n- @sahuaja3669：补一个边界：dt 缺失时，模型能不能从已有上下文确定？能确定才修参数，不能就停下来问，别为了让校验变绿随手填今天；写入前拦住是一层，修复参数不改业务含义是另一层。（[https://x.com/sahuaja3669/status/2121196641856168069](https://x.com/sahuaja3669/status/2121196641856168069)）\n- @huang18825：靠提示词强调防不住漏传，还得靠 Pydantic 校验兜底。（[https://x.com/huang18825/status/2121409226069451145](https://x.com/huang18825/status/2121409226069451145)）\n<b>调查员归纳</b>：作者把“在提示词里再强调一次必填”视为不及格答案，及格线是现场写出 Pydantic 校验，并在失败时把报错回传给模型自纠，而不是抛异常断链。他在回复里划了边界：框架可做实体校验，但业务规则（如请假天数不能超年假余额）必须在后端业务代码里硬拦截；自纠重试的前提是 Tool Call 幂等或无高风险破坏力。评论补充了默认值/必填报错的策略，以及“参数能从上下文确定才补，不能就停下来问”。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-12-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "任务中途发现最初假设错了：能否停下修计划、从正确节点续跑",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-12）",
    "collectedDate": "2026-11-12",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-12）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad642258166bd3fe4bf1e01a096",
      "https://x.com/zcswl7961/status/2120725521877344257",
      "https://x.com/danny0dong/status/2120783016939401226",
      "https://x.com/sahuaja3669/status/2120755032127926609",
      "https://x.com/sugar4396/status/2120741125996888458"
    ],
    "summaryExcerpt": "：作者先给了选型条件（任务边界清楚、工具反馈快用 ReAct；跨日志/代码/测试/PR 用 Plan-and-Execute），再抛出真正的追问：假设被证伪后，Agent 能否局部重规划、从正确节点续跑，而不是把错误计划自动执行到底。评论的补充集中在三点：任务状态和步骤产物要落盘、每步按业务状态而非返回码验收、状态里要把“失败”和“结果未知”分开。 ---",
    "contentMarkdown": "## 任务中途发现最初假设错了：能否停下修计划、从正确节点续跑\n\n- 模块：Agent 执行顺序、任务拆解与规划\n- 题目原文（作者自称面试候选人时的追问）：“让 Agent 排查一笔线上订单为什么卡在支付中，再修复问题并提 PR，你会让它每做一步都观察结果，还是先拆好计划再执行？”\n- 帖子全文要点：任务边界清楚、工具反馈快时 ReAct 可按每次观察调整；跨日志、代码、测试和 PR 时 Plan-and-Execute 先拆步骤、依赖和验收点。Harness 要能保存任务状态、校验每步结果、局部重规划；生产写操作要有权限控制和人工确认。作者还给出追问：“任务中途发现最初假设错了，你的 Agent 能停下来修计划、从正确节点续跑吗？”\n- 链接：[https://x.com/zcswl7961/status/2120725521877344257](https://x.com/zcswl7961/status/2120725521877344257)\n- 发布时间：2026-11-12 11:49（北京时间）\n- 浏览 2114 · 收藏 8（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @danny0dong：倾向先拆计划再执行，但每步要有可回滚检查点；续跑的关键是状态存哪：任务状态和已完成步骤的产物落盘，假设变了只重算受影响的下游节点。（[https://x.com/danny0dong/status/2120783016939401226](https://x.com/danny0dong/status/2120783016939401226)）\n- @sahuaja3669：加一个故障注入：工具已执行成功、回执却超时。状态里要区分“失败”和“结果未知”，恢复时先查实际状态再决定补哪一步。（[https://x.com/sahuaja3669/status/2120755032127926609](https://x.com/sahuaja3669/status/2120755032127926609)）\n- @sugar4396：踩过的坑：计划写“超时就重试支付”，工具返回成功码，实际是对账锁住了，错误计划被执行到底；现在每步验收看业务状态，假设被证伪就作废后续步骤、从最近的有效节点重规划。（[https://x.com/sugar4396/status/2120741125996888458](https://x.com/sugar4396/status/2120741125996888458)）\n<b>调查员归纳</b>：作者先给了选型条件（任务边界清楚、工具反馈快用 ReAct；跨日志/代码/测试/PR 用 Plan-and-Execute），再抛出真正的追问：假设被证伪后，Agent 能否局部重规划、从正确节点续跑，而不是把错误计划自动执行到底。评论的补充集中在三点：任务状态和步骤产物要落盘、每步按业务状态而非返回码验收、状态里要把“失败”和“结果未知”分开。\n---"
  },
  {
    "slug": "ultimate-agent-2026-11-10-01",
    "category": "ultimate",
    "difficulty": "complex",
    "question": "Tool Call 参数错乱 / 少必填字段 / 类型错误的工程处理",
    "relatedChapters": [],
    "answerSource": "Notion Agent 终极面试（2026-11-10）",
    "collectedDate": "2026-11-10",
    "sourceTitles": [
      "Notion Agent 终极面试（2026-11-10）",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com",
      "文内引用链接：x.com"
    ],
    "sourceUrls": [
      "https://app.notion.com/p/43375ad6422581d3acb3cda9d33d9de8",
      "https://x.com/zcswl7961/status/2120000242750009647",
      "https://x.com/baicha\\_zerone/status/2120411821933047827",
      "https://x.com/baicha_zerone/status/2120411821933047827",
      "https://x.com/AnandJoge15222/status/2120226641662374230",
      "https://x.com/jacewbuilds/status/2120470863086796810",
      "https://x.com/tmhyt1/status/2120551665447371185"
    ],
    "summaryExcerpt": "：作者心中的合格答案是在框架层用 Pydantic / JSON Schema 做硬校验，校验失败时把报错信息回传给模型自纠，或回退到兜底规则，而不是抛异常崩掉整条工作流；“在 Prompt 里强调格式必须正确”被他视为缺少真实踩坑经验的信号。评论补了两条边界：只有网络超时类错误才值得重试，参数错误、权限不足这类确定性错误不该重试；Schema 通过后还要核对业务状态，自纠流程要设重试上限，避免死循环。 ---",
    "contentMarkdown": "## Tool Call 参数错乱 / 少必填字段 / 类型错误的工程处理\n\n- 模块：Tool Call 参数校验\n- 题目原文（作者自称面试候选人时的追问）：“如果大模型返回的 Tool Call 参数格式错乱、少传了必填字段，或者数据类型传错了，你在工程层是怎么处理的？”\n- 帖子全文要点：底层写死基于 Pydantic / JSON Schema 的严格校验层；校验失败时把报错信息构造回传给模型（Self-Correction），或回退到兜底规则，而不是抛 Exception 崩掉整个工作流。“把概率性的 LLM 输出，通过强工程校验收敛成确定性的 API 调用”\n- 链接：[https://x.com/zcswl7961/status/2120000242750009647](https://x.com/zcswl7961/status/2120000242750009647)\n- 发布时间：2026-11-10 11:47（北京时间）\n- 浏览 32049 · 收藏 130（抓取于 2026-12-11 15:51）\n- 来自作者：对话中未抓到作者补充回答（作者观点见上方“帖子全文要点”）\n<b>评论区观点</b>：\n- @baicha\\_zerone：拿 schema 校验，缺字段、类型错就把报错丢回去让模型重来，重试几次还不行就走默认值或者直接报错（[https://x.com/baicha\\_zerone/status/2120411821933047827](https://x.com/baicha_zerone/status/2120411821933047827)）\n- @AnandJoge15222：预定义好json schema前置校验……在报错信息里正则匹配到network，timeout等网络超时类错误才有重试，像工具权限不足，参数错误等确定性错误❎重试了（[https://x.com/AnandJoge15222/status/2120226641662374230](https://x.com/AnandJoge15222/status/2120226641662374230)）\n- @jacewbuilds：Schema 校验过了还要验业务状态，比如订单号合法，单子已经关闭（[https://x.com/jacewbuilds/status/2120470863086796810](https://x.com/jacewbuilds/status/2120470863086796810)）\n- @tmhyt1：自纠记得加重试上限，不然容易死循环（[https://x.com/tmhyt1/status/2120551665447371185](https://x.com/tmhyt1/status/2120551665447371185)）\n<b>调查员归纳</b>：作者心中的合格答案是在框架层用 Pydantic / JSON Schema 做硬校验，校验失败时把报错信息回传给模型自纠，或回退到兜底规则，而不是抛异常崩掉整条工作流；“在 Prompt 里强调格式必须正确”被他视为缺少真实踩坑经验的信号。评论补了两条边界：只有网络超时类错误才值得重试，参数错误、权限不足这类确定性错误不该重试；Schema 通过后还要核对业务状态，自纠流程要设重试上限，避免死循环。\n---"
  }
];

const ALL_RAW_QUESTIONS = [
  ...RAW_QUESTIONS,
  ...SIMPLE_AGENT_QUESTIONS,
  ...MEDIUM_AGENT_QUESTIONS,
  ...COMPLEX_AGENT_QUESTIONS,
  ...ULTIMATE_AGENT_QUESTIONS,
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = ALL_RAW_QUESTIONS.map((raw, index) => ({
  id: `iq-${String(index + 1).padStart(2, "0")}`,
  slug: raw.slug,
  category: raw.category,
  categoryLabel: CATEGORY_LABELS[raw.category],
  difficulty: raw.difficulty ?? CATEGORY_DEFAULT_DIFFICULTY[raw.category],
  difficultyLabel:
    DIFFICULTY_LABELS[
      raw.difficulty ?? CATEGORY_DEFAULT_DIFFICULTY[raw.category]
    ],
  question: raw.question,
  relatedChapters: raw.relatedChapters,
  answerSource: raw.answerSource ?? buildAnswerSource(raw.relatedChapters),
  collectedDate: raw.collectedDate ?? COLLECTED_DATE,
  collectedAt:
    raw.collectedAt ??
    (raw.collectedDate ? `${raw.collectedDate}T10:00:00+08:00` : COLLECTED_AT),
  sortOrder: index + 1,
  tags: questionTags(raw),
  sourceTitles: raw.sourceTitles ?? [],
  sourceUrls: raw.sourceUrls ?? [],
  confidence: raw.confidence,
  rationale: raw.rationale,
  summaryExcerpt:
    raw.summaryExcerpt ?? LOCAL_ANSWER_SUMMARIES[raw.slug] ?? raw.rationale,
  ...(raw.contentMarkdown ? { contentMarkdown: raw.contentMarkdown } : {}),
}));

// 身份完整性：slug 必须唯一（它是 Supabase upsert 的 on-conflict 目标）。
const slugs = new Set(INTERVIEW_QUESTIONS.map((q) => q.slug));
if (slugs.size !== INTERVIEW_QUESTIONS.length) {
  throw new Error("Duplicate interview question slug detected in interview-questions.ts");
}





