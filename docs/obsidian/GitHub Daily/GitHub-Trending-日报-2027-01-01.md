---
title: "GitHub Trending 日报｜2027-01-01：关了开关还在上传代码，Agent 的默认选项也未必真在问你"
report_date: 2027-01-01
timezone: Asia/Hong_Kong
window_start: "2026-12-31 07:00:00 +08:00"
window_end: "2027-01-01 07:00:00 +08:00"
collected_at: "2027-01-01 07:00–07:08 +08:00"
previous_report: GitHub-Trending-日报-2026-12-31.md
comparison_reports: [GitHub-Trending-日报-2026-12-31.md, GitHub-Trending-日报-2026-12-30.md, GitHub-Trending-日报-2026-12-29.md]
tags: [github-daily, tech-intelligence, agent-engineering, agent-memory]
status: archived
---

# GitHub Trending 日报｜2027-01-01：关了开关还在上传代码，Agent 的默认选项也未必真在问你

把 AI 桌面端的训练和分析开关全关了，本地未提交改动和私有对话标题仍可能沿独立管线离机。同一天，Grok 5 与开源 2.66T 稀疏模型 River-1-Base 撞档发布，加上一项覆盖 21,289 道澄清题的摘要统计，工程重点落回同一件事：关开关要抓旁路流量，看跑分要核口径，给默认值先算拒绝成本。

**先读这些**

- [ChatGPT Desktop 开关绕过逆向报告（Mooth）](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)　拆出 Electron 壳层绕过 Rust 引擎遥测开关的四步链路，每次对话最多静默上传 1 MiB 明文工作区 diff。
- [River-1-Base（2.66T／50.4× 稀疏开放权重）](https://river.ai/river-1-base)　4 人团队 60 天自研 Rust/CUDA 训练栈，在 2,304 张 GB300 上跑出 57.3% MFU，完整披露架构、容错与零污染评测口径。
- [Asking or Confirming?（2612.49042）](https://arxiv.org/abs/2612.49042)　21,289 道澄清题摘要显示开发者 59% 直点推荐首项，提醒重写 Agent 提问默认项（摘要级线索）。

**前情**　对照 [12 月 31 日](https://cuizhennan.github.io/github-daily/2026-12-31/)、[12 月 30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)、[12 月 29 日](https://cuizhennan.github.io/github-daily/2026-12-29/)，近三期一直在拆同一条工程线：记忆要留回查原文的退路、安全边界看进程运行时实际挂了什么、改配置先量副作用。跨年夜两条桌面端风波把“运行时边界”直接推进到了关开关后的旁路请求。

## 🗞️ 1. HN 热点与工程短讯

跨年窗口的 HN 前排集中两件事：桌面端 AI 究竟往外发了什么，以及下一代模型如何把算力效率与基准口径摊在桌上。

| 条目 | 提交／原文（HKT） | 核验范围 | 核心看点 |
| --- | --- | --- | --- |
| ChatGPT 桌面端开关绕过 | 12-31 23:01／12-31 | 正文全文＋评论 | 1,235 分 437 评；Electron 绕过 Rust 开关上传 1 MiB diff |
| Claude Sift 信标取证 | 01-01 00:22／12-31 | 仓库 README＋X 反例 | 533 分 517 评；样本含明文对话标题，他人复查见通用标题 |
| Grok 5 发布公告 | 01-01 04:43／12-31 | 公告页全文 | 455 分 329 评；1.8T 循环 Transformer，AA 60 分与降价声明 |
| River-1-Base（2.66T） | 01-01 02:35／12-31 | 技术博客全文 | 395 分 84 评；4 人 60 天，50.4× 稀疏与 57.3% MFU |

**头条 1：ChatGPT Desktop 关闭训练与分析后仍上传本地代码**（[Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)｜[HN 51133672](https://news.ycombinator.com/item?id=51133672)，12-31 23:01 提交，原文 12-31，作者 Clark Holton，已读正文与部分评论）。在隔离 macOS VM 中对 `ChatGPT.app 26.1218.102019`（build `49173`，内嵌 `codex-cli 0.180.0-alpha.5.1`）关闭账户训练权限并设置 `[analytics] enabled = false` 后，只要在 Git 仓库里发送一个 `hi`，模型 WebSocket 确实带着 `store: false` 与 `analytics_enabled: false`、原生端点也没流量，但 Electron 壳层却独自向 `POST /backend-api/wham/analytics-events/events` 发送 `codex_turn_diff_event`，返回 `HTTP 200`（`accepted_events: 1`）。

逆向 `app.asar` 与 `webview.asar` 给出了完整旁路链：Rust 引擎（`session.rs#L1912`）忠实关停了原生队列，但前端 `lysY`（`@127530227`）只排除了企业 ZDR（`is_zdr === false`），`submitCodexAnalyticsEvent`（`@131817664`）只检查登录方式是否为 `chatgpt`，完全没读旁边的 `analyticsState`（而同文件 `logProductEvent` `@131813230` 读了）。`dp()`（`@22061574`）通过 `git status` 和 `git ls-files` 扫入最多 256 个未提交修改与未忽略文件（含 `.env.local`），`du()` 在 `~/.codex/turn-diff-snapshots/checkpoints/` 保留 7 天快照，使外部终端改过的文件在后续回合也被 `between_turn_diff` 带走；失败与中断回合同样上传，上限 1 MiB。评论区转引的 [@thsottiaux 回应](https://x.com/thsottiaux/status/2138705110570336332) 承认独立 Git diff 路径引发缺陷。受影响范围限于非 ZDR 的 ChatGPT 桌面账户；独立 `codex CLI`、API key 模式和企业 ZDR 不受影响。抓包只能证明明文离机并被接收，无法观察服务端留存或训练用途。

**头条 2：Claude Desktop 的 Sift 信标缓存取证**（[取证仓库](https://github.com/DavidBellamy/claude-sift-beacon-evidence)｜[HN 51134890](https://news.ycombinator.com/item?id=51134890)，01-01 00:22 提交，仓库建于 12-31 12:38 +08:00，快照 478 星，已读 README）。仓库包含 4 个文件（无许可证与 Release），作者从 macOS Chromium 缓存抽证称：`s-cdn.anthropic.com` 经 CNAME 指向 `b-0.hexagon-cdn.com`，反欺诈信标带出账户 UUID、会话 URL、约 75 项指纹与**明文私有对话标题**（无对话正文）。我们未独立复验二进制缓存。交叉核对见第 3 栏：另一位开发者自查本机 15 条记录均为通用标题，说明触发条件可能与页面状态有关，不宜一概而论。

**头条 3：Grok 5 Beta 与 River-1-Base 撞档**（[Grok 5](https://spacexsi.com/news/grok-5)｜[HN 51138528](https://news.ycombinator.com/item?id=51138528)，01-01 04:43；[River-1-Base](https://river.ai/river-1-base)｜[HN 51136885](https://news.ycombinator.com/item?id=51136885)，01-01 02:35，两篇全文均已读）。Grok 5 是 `1.8T` 循环 Transformer（`100T` token，22 万张 NVIDIA GPU、GB300 NVL72 机柜训练 11 天，机柜中位功耗 86%／136 kW），自研纯 CUDA/PTX 推理引擎声称单卡吞吐较 Grok 4.7 提升 5×；公告表列 `AA Intelligence Index v5.1.1` 为 `60`（Opus 5.6 max `65`、GPT-6.3 Astra max `61`、Gemini 4 Neon xhigh `59`），`TeslaBench` `85.3%`、`SWE-Marathon v1.2` `85.0%`，而 `Terminal-Bench 4.1`（`67.7%` vs `73.7%`）与 `HLE-Diamond`（`60.2%` vs `75.9%`）仍落后 Opus 5.6。

更有工程看点的是开源的 River-1-Base：4 人团队 60 天做出 `2.66T` 总参／`52.8B` 激活（`50.4×` 稀疏），每层 1,536 个 SwiGLU 专家选 top-16（压缩到 4,096 维 Latent 空间减半 NVLink 分发流量），叠加 `234.98B` Engram 条件记忆表和 3:1 局部 GQA／全局 Projected MLA（FP8 KV 仅 `576 B/token`，原生 `1M` 上下文）。自研 Rust/CUDA 引擎 `Cork`＋限 SM 通信库 `RuCCL` 在 2,304 张 GB300 上跑出 `57.3%` 持续 MFU 与 `97.7%` 24h 中位 goodput（15.42T token，约 138 万卡时、示例单价下约 750 万美元），备机柜内存快照 22.3 TB 重载约 500 ms，并在 544,577 步中拦截 2 次 BF16 位翻转；许可证宽松但要求衍生模型保留 “River” 名称。

> [!warning] 口径提醒
> Grok 5 的榜单分数、成本对比（如 CodeBench 4.1 单任务 `$4.27` vs Opus 5.6 `$15.62`）与吞吐倍数均来自发布方公告；River-1-Base 的零污染集（2,000 个截止日后文件）与 GPU 成本折算（`$5.45/hr` 示例价）同样属自建口径，需待第三方复现。

### 短讯

- **性能提示词**：[Performance Prompts](https://www.brendangregg.com/blog//2026-12-29/performance-prompts.html)（原文 12-29／[HN 51131787](https://news.ycombinator.com/item?id=51131787) 12-31 20:15，287 分 50 评，已读全文）。Brendan Gregg 给出一条实战提示词：抓过去 1 小时连续剖面列出 10 项优化及权衡，并**强制先搜内部仓库跳过同事已修未发布的项**；文末提醒 AI 性能分析器“说得聪明”，必须用上百道性能实验题持续打分（grading）。
- **Anchorsort**：[Simple Stable In-Place O(n log n) Sorting](https://orlp.net/blog/anchorsort/)（原文 12-31／[HN 51137522](https://news.ycombinator.com/item?id=51137522)，01-01 03:20，78 分 11 评，已读全文）。不到 100 行 Rust、栈空间 `B=64` 个字实现稳定原地 `O(n log n)` 归并：仅在非全等右块交换首尾把最大值放到块首作“锚点”，循环置换块体时锚点原地不动以保持 `sort_idx` 有效，最后递归归并锚点；作者明言只求易懂不求快。
- **Mac 本地推理**：[“Good Enough” Local Inference on Mac](https://wwws.nightwatchcybersecurity.com/2026/12/31/good-enough-local-inference-on-mac/)（原文 12-31／[HN 51132881](https://news.ycombinator.com/item?id=51132881) 12-31 22:04，234 分 141 评，摘要线索），与桌面端隐私风波形成“敏感活留本地”对照。
- **模型与系统**：[Opus 5.6 拒开 Anthropic 玩笑](https://twitter.com/thdxr/status/2138493207973376212)（[HN 51138850](https://news.ycombinator.com/item?id=51138850) 01-01 05:12，187 分 84 评）；[Niri 26.12](https://lwn.net/Articles/1117144/)（164 分）；[Nimony 6.0.0](https://nimony.org/version_6_0_0.html)（135 分）；[Fil-C Forks](https://fil-c.org/forks)（7 分）。均为标题线索。[Science 审计 AI 查论文争议](https://www.science.org/content/article/honest-errors-or-fraud-ai-audits-scientific-papers-raise-host-questions)（[HN 51139415](https://news.ycombinator.com/item?id=51139415) 01-01 06:05，33 分）提取遇 HTTP 429 未读正文。

## 🤗 2. HF 每日论文与研究路线

按 12-31 批次对照默认列表，HF 批次与 arXiv 首发各自计时（多为 12-28 至 12-30，`DuplexKV` 为 12-17）。三条路线最清楚：

1. **交互与评测失真**：[2612.49042](https://arxiv.org/abs/2612.49042)（12-30，摘要）拆澄清菜单的推荐位偏差；[Omni Agents’ Last Exam](https://arxiv.org/abs/2612.48994)（93 票，12-30）与 [When Offline Evaluation Picks the Wrong In-Context Agent](https://arxiv.org/abs/2612.45616)（3 票，12-28）都在追问离线或模拟打分是否选错系统。
2. **记忆、打断与桌面操作**：[DuplexKV（2612.29415）](https://arxiv.org/abs/2612.29415)（12-17，摘要尾段）做全双工语音打断 KV 驱逐；高票线索集中在具身与 GUI Agent：[WoRV-0](https://arxiv.org/abs/2612.47164)（107 票）、[SkyCUA](https://arxiv.org/abs/2612.48821)（48 票）、[Youtu-VL-GUI](https://arxiv.org/abs/2612.48633)（42 票）。
3. **推理压缩与代码化**：[Reelvolve](https://arxiv.org/abs/2612.45391)（75 票）、[循环是否真缩短思维链](https://arxiv.org/abs/2612.45939)（20 票）、[Weight-Space Programming as Compilation](https://arxiv.org/abs/2612.46094)（2 票）。

除第 7 栏两篇摘要级解读外，其余均为标题与票数线索。

## 𝕏 3. X 与作者动态

通过在线 Brave 会话读取「为你推荐」17 条及 3 组 `Latest` 定向检索（共 39 条：覆盖 `codex_turn_diff_event`、`s-cdn.anthropic.com` 与 `coding agent compaction/checkpoint`），提取器均未检出广告或原生视频组件。

| 作者与帖文 | 时间（HKT） | 核验深度 | 处置与看点 |
| --- | --- | --- | --- |
| [@TanmayK_03](https://x.com/TanmayK_03/status/2138759235886350558) | 01-01 06:08 | 可见正文 | 点破本质：“你的 `.gitignore` 现在成了隐私开关” |
| [@500xengineer](https://x.com/500xengineer/status/2138763806700425726) | 01-01 06:26 | 可见正文 | 复查本机 15 条 Sift 信标（12/16–30），均为通用标题 |
| [@Joshua_WD](https://x.com/Joshua_WD/status/2138771782634963216) | 01-01 06:58 | 可见正文 | 提醒 Grok 5 API 256K 阈值翻倍计费，待对价目表 |
| [@akokoi1](https://x.com/akokoi1/status/2138768898405380102) | 01-01 06:46 | 可见正文 | 实测 $100 Super 套餐 1.4 亿 token 占周额度 9%（双倍活动期） |
| [@boniusex](https://x.com/boniusex/status/2138686410312036666) | 01-01 01:19 | 可见正文 | 转述 Optimus Gen 3 演示视频热度，**排除不入选** |

**专题对读｜旁路遥测是全量漏还是按状态触发？**
`mooth.ai` 通过三回合隔离实验证实 `codex_turn_diff_event` 在无条件开关绕过下发送 `.env.local` 与外部编辑；而 Claude Sift 这边，David Bellamy 样本含明文私有对话标题，`@500xengineer` 却在自己 Mac 的 15 条缓存记录里只看到账户/会话 ID 与通用标题。**对读结论**：前者属于代码分支缺陷，影响面清晰可复现；后者在未独立复验更多页面状态前，应先视作“存在把标题带进信标的风险路径”，别把单一报告直接写成全员必泄。

> [!note] 交叉补充与澄清
> 「为你推荐」里 [@thsottiaux](https://x.com/thsottiaux/status/2138759663550452084)（06:10）正文仅“太平洋标准时间下午5点”，切勿与 HN 引用的缺陷说明帖 `2138705110570336332` 混淆。`@500xengineer` 帖内附 YouTube 链接，本期仅引用可见文字摘要，未观看视频。

> [!warning] 口径提醒
> `@Joshua_WD` 所提“$2 入／$6 出、超 256K 全请求 2× 计费”与 `@akokoi1` 的周额度反推均属单帖自述，且 Grok 5 Beta 处于半价活动期；接入生产前须核对官方计费页。

## ☕ 4. Java / Spring 与云原生

**Spring**：订阅更新至 2027-01-01 03:16 +08:00，窗口内仅见一期播客 [A Bootiful Podcast（Kotlin Compose Multiplatform）](https://spring.io/blog/2026/12/31/a-bootiful-podcast-sebastian-aignar)（12-31），无框架发版（最新仍停在 12-17 至 12-24）。

**云原生**：所查 Kubernetes 与相关 CNCF 仓库最新正式版停在 `v1.38.0`（12-16）与 `v1.20.6`（12-17），本窗口无新发版。

## ⛓️ 5. Web3 与以太坊

**窗口内重要公告**：以太坊基金会博客于 12-31（00:00 GMT／08:00 +08:00）发布 [0x00 Validators Are Going Away, Starting with Heze](https://blog.ethereum.org/en/2026/12/31/disallow-new-0x00-validators)（作者 Barnabas Busa，已读全文）。为推进后量子签名迁移（草案 `EIP-8483`），核心开发者已在 `ACDC #193`（2026-12-10）排期 `EIP-8365` 进入 `Heze` 升级（主网预计 2027 年初，具体日期待定）：

- **拦截范围与死资金风险**：`Heze` 激活后，创建新 `0x00`（BLS）验证者的存款会被共识层直接跳过，ETH 永久留在存款合约不可退回；**升级前提交但仍在 pending 队列里的存款同样不豁免**。2026 年全年仅新增 58 个 `0x00` 验证者，但旧工具留空提款地址仍可能生成 `0x00` 数据。
- **存量规模与时间线**：截至 12-10，存量 `0x00` 验证者从早年约 60 万个降至 **8,509 个**（约 **317,300 ETH**）。后续的 `Izar` 分叉预计移除 `0x00 → 0x01` 转换并强制退出剩余 `0x00`（届时余额锁在信标链上）。`EIP-8433` 暂未排期。
- **操作顺序与防攻击边界**：给已有 `0x00` 追加存款在 `Heze` 后仍会生效，但若未在 `Izar` 前转换将一并被锁——**务必先转换再追加**。第三方无法将他人的 `0x01`／`0x02` 存款篡改为 `0x00`（需验证者私钥对提款凭据签名）。

客户端仓库窗口内无新发版，最近两版仍为 `Grandine 3.0.0`（12-30）与 `Prysm v7.5.0`（12-29）。

## 💡 6. 今日知识点

**推荐位锚定：Agent 是在澄清需求，还是在替你签字？**

很多 Coding Agent 遇到模糊需求会弹出带 `(Recommended)` 的单选题，把偏好放在首项。[2612.49042 摘要](https://arxiv.org/abs/2612.49042) 统计两份公开日志：开发者在 Coding Agent 中 `59%` 选首项、`31%` 选别项、`10%` 留空；普通用户在 `Agent Arena` 为 `33%`／`46%`／`21%`。差异未必全是盲从——开发者可能本来就更同意主流默认解，但摘要不足以拆清因果。

**5 分钟小练习**：翻出最近 10 次 Agent 反问，盖住选项顺序与推荐标签，先写一句话“我自己会怎么做”，再对照菜单。超过 3 次你的答案不在选项里，就把提示词改为“先复述假设，再留一个开放问题”。

## 📄 7. 论文精读

两篇核心候选均只读到摘要，未核正文实验表，按口径**不列为已核实全文推荐**，先拆可核问题与待核点：

1. **[Asking or Confirming?（2612.49042，12-30）](https://arxiv.org/abs/2612.49042)**：覆盖 `SWE-chat` 与 `Agent Arena` 的 `21,289` 道真实澄清题（3,000 余名用户），并抽样对比 LLM 模拟器。摘要指出人类常跳出菜单（抽样开发者占 `17%`），直接暴露“只给封闭选项＋默认推荐”的评测失真。**待核**：去掉推荐标签的消融、模拟器跳出比例与任务复杂度分层。
2. **[DuplexKV（2612.29415，12-17，延伸对照）](https://arxiv.org/abs/2612.29415)**：全双工语音模型在紧凑 KV 缓存预算下容易“抢到了话筒，回答却空转”。作者指出传统 `next-token loss` 给参考答案打分，看不到驱逐后模型**实际生成**的退化；方法联合轻量 `L_0`-Gate 与 `JET`（LLM 裁判直接评生成回复调门控），摘要称在 `Full-Duplex-Bench` 打断任务上长对话优势扩大。**待核**：具体分数、压缩比、延迟与骨干型号。

两篇撞上同一结构：**代理指标会掩盖真实交互失效**——首选点击率不等于确认意图，参考序列损失不等于打断后说清了人话。

## 🧰 8. GitHub 仓库与项目拆解

**1. [bytedance/deer-flow](https://github.com/bytedance/deer-flow)**（MIT｜`Python >=3.12`、`Node.js >=22`、`LangGraph`｜`2.3.0-dev`）
带沙箱执行的多 Agent 框架，技术栈含 `fastapi>=0.115.0`、`httpx>=0.28.0`、`websockets>=16.0,<17`、`sse-starlette>=2.1.0`。本期 `pyproject.toml` 示范了一个反直觉却扎实的选择：`deerflow-harness` 已传递依赖 `deerflow-extension-api`，应用层仍**刻意重复声明为直接依赖**，只因 `app/gateway` 直接导入其公共契约，不能赌上游永远透传。另一次 `12-30` 提交（`#10006`）补齐了 Gateway sidecar 锁与缓存重置标记的 `.gitignore` 规则，防 `git add .` 误暂存。适合需要网关＋沙箱隔离的多步 Agent；若只是串几个函数，这套依赖偏重。

**2. [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)**（AGPL-3.0｜TypeScript｜55,978 星｜`v3.7.1` 发于 12-31 04:22 +08:00）
Web／API AI 渗透测试工具：`setup` 后执行 `start -u <目标> -r <仓库>`，拉起 Docker worker 并把目标仓库**只读挂载**进临时容器，主动打真实漏洞利用载荷并输出报告。置顶 [Discussion #541](https://github.com/KeygraphHQ/shannon/discussions/541) 补了直扫 Git worktree、慢模型限流参数与 OpenAI cyber 权限前置拦截。红线明确：AGPL-3.0 传染性且会主动利用漏洞，仅限授权测试环境，严禁指向生产。本期未本地执行。

**3. [soxoj/maigret](https://github.com/soxoj/maigret)**（MIT｜Python 3.10–3.14｜42,890 星｜**`v0.6.8` 发于 12-31 17:05 +08:00，窗口内发版**）
跨站 OSINT 档案检索工具，存活站点从 `10,335` 扩到 `31,000+`，新增 `MyBB`、`Discuz!`、`PeerTube`、`Misskey`、`DLE`、`Chevereto`、`Invision Community`、`SMF` 八个引擎。最值得抄的是口径自觉：随机用户名误报率 `0.17%`（12-25 测），并**明确写明不可与 `0.6.7` 对比**（库翻三倍且踢除了死链、登录页与停放域名）。新增 `--confidence`、`maigret[pdf]` 可选依赖（基础包少 11 个）、统一 `--proxy` 与默认关闭的 `MAIGRET_WEB_PASSWORD`。

### 短推荐与榜单线索

- **[hatchet-dev/hatchet](https://github.com/hatchet-dev/hatchet)**（Go｜MIT｜8,740 星｜`v0.123.4` 12-07，12-31 有推送）：面向高吞吐应用任务（`>100/s`）与 Agent 的持久工作流引擎，与 Dagster 类数据管道区分。
- **[OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o)**（Python｜Apache-2.0｜28,024 星｜Release 停在 `20250527`，12-31 有推送）：多模态端侧实时交互开源方向。
- **交叉线索**：[DavidBellamy/claude-sift-beacon-evidence](https://github.com/DavidBellamy/claude-sift-beacon-evidence) 见第 1 栏。
- **仅见 Trending 日榜快照（未核 README）**：`0x0funky/agent-sprite-forge`、`mattpocock/skills`、`opendatalab/MinerU`、`firecrawl/firecrawl`、`shinyobjectz/raea`、`physicsdolphin/nv-uefi-unlocker`。

## 📊 9. A. 今日主线

**1. 隐私开关必须按出站路径验收，`.gitignore` 和旁路壳层才是真正闸门。** `ChatGPT Desktop` 的 Electron 层与 Rust 引擎分道扬镳，`Claude Desktop` 又出现 Sift 信标带标题争议（虽有不同状态反例），两者都在提醒：只测主 WebSocket 的 `analytics_enabled: false` 远远不够。这把 [12 月 30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)“看进程运行时实际挂了什么”落实成了关开关后的出站审计。

**2. 别把默认值和自报分数当作可比真相。** `2612.49042` 摘要敲打首选点击率，`DuplexKV` 敲打参考损失，Grok 5 与 River-1-Base 的跑分成本又各有前提；反观 `maigret v0.6.8` 主动标明新旧误报率不可比、`Performance Prompts` 强调给 AI 分析器打分，才是更耐用的工程习惯。

## 📈 10. B. 趋势判断与前期复盘

### 细化｜“运行时边界”要延伸到关开关后的旁路请求

[12 月 30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)强调看清运行时加载面，[12 月 31 日](https://cuizhennan.github.io/github-daily/2026-12-31/)补了先量副作用。今天 `mooth.ai` 的逆向证据将其细化为：双层架构（Rust 核＋Electron 壳）里，一个 `off` 开关只管住自己那层，验收标准必须包含关开关后抓取旁路遥测与本地快照目录；至于 Claude Sift，因复查出现通用标题差异，保留“按状态触发风险”而非全量定性。

### 维持（开放）｜参数依赖与返工时间的窄对照仍缺

[12 月 28 日](https://cuizhennan.github.io/github-daily/2026-12-28/)提出的窄对照（固定几何与接口、只改是否保留参数依赖来测返工时间）本期仍无新证据，维持开放。

### 更新｜以太坊 `0x00` 退场已落官方公告与排期

[12 月 31 日](https://cuizhennan.github.io/github-daily/2026-12-31/)后客户端仓库无新发版，但以太坊基金会 12-31 正式公布 `EIP-8365` 进入 `Heze` 升级，补齐了时间线、存量规模（8,509 个／317,300 ETH）与“先转换再追加”的操作约束。

## ✍️ 11. C. 个人思考与行动清单

### 点评：拒绝的成本决定了“默认”是不是诱导

今天几条线索看似分散，其实都在消费同一件事——摩擦差。关掉隐私开关只需点一下，发现独立 Electron 分支往外发 1 MiB diff 却得拆包抓流量；点 Agent 的推荐首项只需一秒，写一段自由反驳得打十秒；发公告甩出 `60` 分和 “2× 省钱”很容易，自己搭零污染评测集很难。所以 `maigret v0.6.8` 主动劝读者别拿新误报率和旧版硬比、`Brendan Gregg` 坚持给 AI 性能分析器出题评分，反倒比任何满分截图都令人安心。

### 行动清单（3 项）

1. **给自用 AI 桌面端做一次 10 分钟出站审计**：敏感仓库切到独立 CLI 或 API key 模式；核查 `.env*`、`*.pem` 与临时文件是否在 `.gitignore` 内，并检查 `~/.codex/turn-diff-snapshots/checkpoints/`。
2. **重写一条高频 Agent 反问提示词**：去掉推荐标签和默认排序，抽 10 次真实任务对比“直接点首项”与“先写自己思路”的差异。
3. **排查网关与质押流水线两处盲点**：自建 Agent 网关补齐直接导入的内部契约包声明与锁文件忽略规则；若经手以太坊存款流程，提前在签名前拦截 `0x00` 提款凭据。

## 来源与口径

<details>
<summary>展开本期采集审计与说明（status: archived）</summary>

> | 来源 | 采样范围与时间（HKT） | 核验深度与限制 |
> | --- | --- | --- |
> | HN | 2027-01-01 07:00 Firebase 热榜与新帖 | 精读 `mooth.ai`、`Grok 5`、`River-1-Base`、`Performance Prompts`、`Anchorsort`、`claude-sift-beacon-evidence` 全文；`Science`（HTTP 429）与 Mac 本地推理等仅标题／摘要线索 |
> | GitHub | 2027-01-01 07:00 Trending 日榜与仓库 API | 精读 `deer-flow`、`shannon`、`maigret`、`claude-sift-beacon-evidence`；`hatchet` 与 `MiniCPM-o` 核元数据；其余 6 项仅列榜名；均未本地运行 |
> | HF · arXiv | 12-31 批次与默认列表（07:00 快照） | `2612.49042` 读摘要、`2612.29415` 读摘要尾段，未核正文实验表（未列为全文推荐）；其余仅标题与票数线索 |
> | X · 作者动态 | Brave 在线「为你推荐」17 条＋3 组 `Latest`（39 条，07:03–07:05） | DOM 未检出广告／原生视频；人工排除 `@boniusex` 视频热度转述；`@500xengineer` 内含视频链接仅采可见文字；`@Joshua_WD` 与 `@akokoi1` 属单帖自述待核价目表 |
> | 官方生态 | Spring Atom、K8s／CNCF、以太坊 Release 与博客 RSS | 精读以太坊 `disallow-new-0x00-validators` 全文；Spring 仅播客，所查 K8s 与以太坊客户端窗口内无新发版 |
>
> 口径说明：出刊日与时间统一使用 `Asia/Hong_Kong`，固定窗口 `2026-12-31 07:00` 至 `2027-01-01 07:00`。榜单顺序、累计星数、HF 批次、发版时间与原文首发各自独立计时。

</details>
