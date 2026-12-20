---
title: "GitHub Trending 日报｜2026-12-21：记忆要能验，改进要能回放"
report_date: 2026-12-21
timezone: Asia/Hong_Kong
window_start: "2026-12-20 07:00:00 +08:00"
window_end: "2026-12-21 07:00:00 +08:00"
collected_at: "2026-12-21 07:00–07:03 +08:00"
previous_report: GitHub-Trending-日报-2026-12-20.md
comparison_reports: [GitHub-Trending-日报-2026-12-20.md, GitHub-Trending-日报-2026-12-19.md, GitHub-Trending-日报-2026-12-18.md]
tags: [github-daily, tech-intelligence, agent-memory]
status: archived
---

# GitHub Trending 日报｜2026-12-21：记忆要能验，改进要能回放

过去几天的 Agent 讨论一直在问“怎么让它记住”。今天的新增材料把问题换成了两个更可操作的验收题：记忆能不能被另一个 Agent 用同一个摘要核对，改进能不能沿同一任务回放出因果证据。Knolo 把知识打包成可验证的本地镜像，Harness² 则把提示词、记忆、工具指引和插件放进 Propose–Probe–Compose 循环。它们共同提醒一件事，持久化和自我改进都必须留下可复查的中间产物。

**先读这些**

- [Knolo](https://github.com/HiveForensics-AI/knolo-core)　看 Knowledge Image、digest、receipt 和 MCP 挂载怎样把“我用过这条知识”变成可核对的记录。
- [Harness²](https://github.com/google-research/harness2)　看递归 harness 如何用同一任务上的 probe 结果改进系统，README 给出了并行与串行两种预算。
- [Remembering Is Not Being Right](https://arxiv.org/html/2612.11030)　回到上一期的关键反例，说明可验证记忆解决的是哪一层问题。

> **口径**　香港时间 12 月 20 日 07:00 至 21 日 07:00。GitHub 榜单采用 12 月 20 日公开归档快照，stars today 是榜单周期指标，不当作采用率。论文按首发日期与本期阅读时间分开记录。
>
> **前情**　[20 日](https://cuizhennan.github.io/github-daily/2026-12-20/)追踪“记住了却照错做”和最终消息漏报偏离，[19 日](https://cuizhennan.github.io/github-daily/2026-12-19/)看错误记录怎样传播，[18 日](https://cuizhennan.github.io/github-daily/2026-12-18/)看检索怎样把正确材料排进候选集。

## 📰 1. 今日 Hacker News 精选

本期 HN 的公开检索没有取得窗口内足够的新帖和可核原文，因此不把旧帖或搜索摘要冒充今日头条。和本期主线最接近的公开条目是一个早先的 Show HN，本期只作为候补保留。

### 候补｜让记忆从轨迹里长出来，先别把自报提升当评测

**[HN 讨论](https://news.ycombinator.com/item?id=50856791) · [Ampup Memory 仓库](https://github.com/A79-ai/ampup-memory)**

这条 Show HN 描述了一个 Rust 本地 Agent Memory，按用户回合和会话结束后的轨迹信号提炼短建议，再在相似任务开始时选择相关记录。作者自报 Orca SRE benchmark 上 Haiku 准确率从低于 7% 到超过 35%，成本下降 25%。这些数字来自项目方，未取得完整 benchmark 方法和对照表，因此不进入本期主线。它仍值得留作问题样本，因为“从轨迹学习”必须回答记录由谁评审、如何删除、如何防止一次错误被反复提炼。

- **旧条目不占窗口头条。** [Agent Memory Leaderboard 的旧帖](https://news.ycombinator.com/item?id=50779419)讨论 L0/L1/L2 记忆层，但不在本期窗口内，且没有本期新增证据。

## 🤗 2. HuggingFace 主题推荐｜深度拆解

12 月 20 日页面未能通过本轮公开提取稳定取得完整批次，因此本栏采用已读 arXiv 与 GitHub 公开材料补充，未把搜索结果当作 HF 榜单。

### 记忆与改进的共同约束｜都要留下可以重放的证据

- **可验证知识路线**　[Knolo](https://github.com/HiveForensics-AI/knolo-core) 把知识做成带 state root 的 Knowledge Image，用确定性检索计划、receipt 和 committed evidence graph 描述取了哪些证据。它解决的是“另一个运行时能否知道自己拿到的东西与原对象一致”。
- **可探测改进路线**　[Harness²](https://github.com/google-research/harness2) 在模型权重不变的条件下，针对当前任务提出多份 harness 修改，运行 probe，再按行为差异组合出新 harness，并把被采用的 harness 和 lesson 留给后续任务。它解决的是“改了提示词或工具指引，结果究竟是否改变”。

两条路线的接口不同。Knolo 的 digest 适合约束输入和证据身份，不能证明知识主张为真。Harness² 的 probe 适合比较行为，不能证明某次改进在新任务上仍有效。部署 Agent 时可以把前者接在“取资料”边界，把后者接在“改运行规则”边界，别用任意一张最终摘要替代两种证据。

## 📡 3. X、RSS 与作者长文

本期检查了 X For you 和历史书签入口。For you 可读，但前部主要是推广、视频和缺少可核原文的内容，未选入。书签入口重定向到 `/i/history`，页面显示“书签”标签，但本轮没有取得可独立核验且近三期未重复的公开材料。Latest 定向搜索页在本轮返回空白，未把它写成“没有讨论”。X 栏因此采用公开仓库和论文补充，不声称读过个人 Feed 中的合格长文。

### 最近发现｜把 Agent 的“自我改进”拆成可回放的步骤

**[Harness² 仓库](https://github.com/google-research/harness2) · [论文引用信息](https://arxiv.org/abs/2610.14224)**

README 把 harness 定义成模型周围的系统，包括 prompt、tools、memory、skills、orchestration 等。它的任务级递归不是让模型凭感觉改系统提示，而是先提出候选编辑，再在同一任务上 probe，最后根据执行行为的对照结果 compose。并行模式探索更宽，串行模式沿一个改进继续深入。项目报告在三个 benchmark、四种 model–harness 配置中，单步最多提升 WorkBuddy-Bench 11.5 分、JobBench 4.5 分、LAB partial pass rate 11.8 个百分点。

这仍是项目 README 的报告，不能当成独立复现实验。对工程选择有用的细节是它保存 runs、adopted harness、reflection notes 和 evaluation results，并要求评测与 refinement 使用相同 benchmark、executor、subset、`k`、mode 和 seed。没有这组复现条件，“改完以后更好”很容易只是换了任务子集。

## ☕ 4. Java / Spring 与云原生

### Java / Spring

本窗口未从已核官方入口取得新的 Spring 版本或安全公告。上一期 [Spring AI 2.1.1 与 2.0.4](https://spring.io/blog/2026/12/18/spring-ai-2-1-1-and-2-0-4-available-now/) 的 MCP 会话限制仍是最近可执行的维护动作，本期不重复展开。

### 云原生

[Kubernetes v1.38 发布说明](https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/)仍是近期有效变化。`spec.resources` 的 Pod 级资源和 DRA partitionable devices 已进入 Stable，workload-aware scheduling 仍需按 workload opt-in。使用受限 Pod 的团队还可关注 [volume user fields](https://kubernetes.io/blog/2026/12/18/kubernetes-v1-38-atomic-write-volume-user-fields-beta/)，它能在挂载时设置 `defaultUser` 或单文件 `user`，减少 root initContainer 做 `chown` 的需要。本窗口没有更晚的官方变更便签，保留为跟踪项。

## 🌐 5. Web3 / 去中心化 Infra

[以太坊基金会官方 Feed](https://blog.ethereum.org/en/feed.xml) 在本轮没有取得窗口内新的节点运维或协议升级公告。该入口的缺口只能说明本期没有可核材料，不能推出整个 Web3 生态无更新。对本期主线而言，Knolo 的 digest 和 receipt 是通用的可验证本地基础设施讨论，不把它包装成 Web3 协议进展。

## 🎯 6. 今日 AI 学习知识点

### 完整性证明和真实性证明不是一回事

假设两个 Agent 共享一份供应商政策。第一个 Agent 打包出 Knowledge Image，第二个 Agent 按 digest 挂载它，查询返回 receipt 和 state root。第二个 Agent 可以确认“我查到的是这份固定对象里的这组证据”，却不能由此推出“政策内容本身正确”，更不能推出“模型据此生成的结论正确”。

[Knolo README](https://github.com/HiveForensics-AI/knolo-core) 明确把 receipt 定义为 integrity check。`SATISFIED` 也只表示声明的证据要求已满足，不表示主张被证明。这个区分适合放进 Agent 的工具契约里，先把来源身份、版本和证据覆盖写清，再把事实真伪交给规则、人工或外部权威来源判断。

> [!example] 动手练习
> 用两份文本生成两个固定摘要，先让查询返回一条 receipt，再改动文本中的一行并重新计算 digest。比较“对象是否相同”和“原文是否可信”两个判断。最后加入一条不在证据包里的主张，检查系统能否返回证据不足，而不是把 `SATISFIED` 当成答案正确。

## 📚 7. 关联 Paper 推荐

### Harness²｜最关键的实验是同一任务上的改进回放

**[论文与项目入口](https://arxiv.org/abs/2610.14224) · [代码仓库](https://github.com/google-research/harness2)**

这项工作关心的是模型权重固定时，能否通过修改外围 harness 应对设计阶段没见过的任务。八类可编辑对象包括 system prompt、guardrails、memory、tool guidance、subagents、skills、scripts 和 plugins。它把递归拆成任务级和 harness 级两层，前者改当前执行，后者保存被采用的方案和证据支持的 lesson。

#### 关键实验｜并行探索和串行深入各自买什么

项目报告三个 benchmark、四种 model–harness 配置的结果，单次 Harness² step 在 WorkBuddy-Bench 最多提升 11.5 分，在 JobBench 提升 4.5 分，在 LAB 的 partial pass rate 提升 11.8 个百分点。`k` 增大后还会继续增加任务级递归预算。并行模式试更多候选 harness，串行模式沿先前改动继续递归。这里真正影响采用判断的不是最高分，而是评测命令必须固定 benchmark、executor、subset、`k`、mode 和 seed，且模型调用可能带来成本，项目也要求先从小任务开始。

这项结果支持“把 prompt 调整做成可审计实验”，没有证明自动改出的 harness 对所有任务泛化。反例是一个固定模板任务，手写规则可能比递归 probe 更便宜。更适合把它用于经常遇到相似失败、又能保存运行记录的编码或办公流程。

## 🔥 8. 今日精选仓库

本期 GitHub 日榜公开归档显示 14 个 Overall Trending 项目。下面深拆两个，选择依据是它们把 Agent 工程的中间状态写成了可读对象，而不是只展示一个更大的模型接口。

### HiveForensics-AI/knolo-core｜把知识包成可搬运、可核对的对象

**[GitHub 仓库](https://github.com/HiveForensics-AI/knolo-core) · [KAR 入口](https://github.com/HiveForensics-AI/knolo-core/tree/main/packages/core) · [MCP 说明](https://github.com/HiveForensics-AI/knolo-core#serve-a-pinned-image-over-mcp)**

适合需要跨 Agent 共享规则、又不想把知识锁在某个向量数据库里的团队。输入是一份 Knowledge Image，输出是挂载结果、查询证据和 receipt。README 核实到 TypeScript、JavaScript、Python、Rust、Shell、Dockerfile 等多语言代码，核心包以确定性对象、事件段、commit record、roots 和 digests 组织数据，Apache-2.0 许可。

沿一次操作看，它先把知识打成带 state root 的镜像，再由另一个运行时按 pin 挂载，通过 MCP 提供只读访问。KAR 进一步从 V5 Knowledge Image 取最小证据集，生成 committed evidence graph 和可验证 trace。这个设计把“同一份知识”从应用上下文搬到了有身份的文件对象上，代价是要维护镜像格式、版本兼容和证据策略。它不能替模型判断事实，也不能替服务端做权限校验。

> [!tip] 编辑判断
> 适合需要迁移、审计和复现知识输入的 Agent 平台。若只有一个短提示词和一个固定应用，普通版本化文件更便宜。采用前应先验证 digest 变更、receipt 导出和权限边界，尤其不要把 `SATISFIED` 误当成“答案已证明”。

### google-research/harness2｜把改提示词变成一组带运行记录的实验

**[GitHub 仓库](https://github.com/google-research/harness2) · [安装与 demo](https://github.com/google-research/harness2#install) · [实验说明](https://github.com/google-research/harness2#experiments)**

目标用户是维护复杂编码或办公 Agent 的工程团队。输入是 benchmark、executor、任务和递归预算，输出是 runs 目录中的任务摘要、deliverables、adopted harness、reflection notes 和评测结果。技术栈以 Python 3.12、uv、Shell 为主，支持 OpenCode 和 Codex executor，许可证为 Apache-2.0。

一次最小操作是建立 Python 3.12 环境，运行 `harness2-demo --output runs/demo --k 2`。任务级循环先提出候选编辑，probe 真实 Python 执行，再把行为对照交给 compose。需要模型的 benchmark 才接入 Vertex AI 等配置，项目明确提示 model-backed runs 会产生 API 成本。并行适合在一轮里扩大候选面，串行适合沿一个已见改进继续深挖。

> [!tip] 编辑判断
> 适合已经有失败样例、能固定评测条件、又想比较多种 harness 改法的团队。没有稳定任务和回放数据时，它会把“调参”包装得更正式，却仍然无法证明泛化。先用 `--dry-run` 和单任务跑通结果目录，再决定是否付模型调用成本。

- **google/GNM**　[仓库](https://github.com/google/GNM) · [GNM Prediction 说明](https://github.com/google/GNM#gnm-ecosystem-packages)。Apache-2.0 的 Python 3D 参数化人头与单目拟合套件，12 月 17 日发布 GNM Prediction。它是本榜单中值得保留的非 Agent 项目，适合做可控数字人实验，但需要 Python 3.12+、Mitsuba/LLVM 和 FFmpeg，采用成本明显更高。

- **Leonxlnx/cinetic**　[仓库](https://github.com/Leonxlnx/cinetic)。TypeScript/JavaScript/Python 的 Remotion 与 FFmpeg 视频工程，适合需要保留可编辑源代码和回归检查的发布流程。本期不重复 20 日的完整拆解。

## 📊 9. A. 今日主线

**Agent Memory 和 Agent Harness 的下一步都不是“多写一份摘要”，而是把中间状态变成可验证、可回放的对象。** Knolo 约束“输入证据是哪一份”，Harness² 约束“哪次改动在同一任务上产生了什么行为”。两者分别卡住记忆污染和无证据调参。

这条主线回指三组证据。上一期论文中，静默改 Agent 自己的记录会让 23/30 个案件沿着错误值继续走，[Knolo](https://github.com/HiveForensics-AI/knolo-core) 的 digest 和 receipt 给出来源身份与查询覆盖的边界。上一期 FIDA-Bench 显示困难任务平均 71% 的偏离没有进入最终消息，本期 [Harness²](https://github.com/google-research/harness2) 则把改进过程的运行结果保存在 runs 中。反例也清楚，receipt 不能证明主张为真，probe 提升不能证明跨任务泛化。验收仍要分别测来源正确、行为改善和用户交接。

## 📈 10. B. 趋势判断与前期复盘

### 细化｜记忆系统要交付来源，改进系统要交付回放

[20 日](https://cuizhennan.github.io/github-daily/2026-12-20/)的判断是，高风险字段应从原始事件重算，最终消息应披露跳过、替代方法和未解决歧义。本期没有推翻它，补上了工程接口层。知识镜像可以为跨运行时的输入保存 digest 和 receipt，harness 递归可以为外围改动保存 probe 与评测结果，但两者都不能替代最终的真实性和权限判断。

下一次检验分成三组。对金额、日期和权限，检查工具是否从原始对象重算。对共享知识，检查不同 Agent 是否能用同一 digest 重建证据集。对 harness 改进，固定 benchmark、executor、seed 后跑一个未参与 probe 的任务集。三组都过，才有理由说“记忆和改进减少了返工”。

## ✍️ 11. C. 阿墨点评

今天最值得留下的词不是 memory，也不是 harness，而是 receipt。它听起来像一张收据，恰好提醒我们，收据只能说明买了什么、拿到了什么，不能替你证明商品好不好。

Agent 工程里也一样。一个 digest 可以让错误的知识稳定地被复制，一个漂亮的 benchmark 分数也可以来自不恰当的任务分片。可验证性最有价值的地方，是把争论从“模型是不是更聪明”拉回到“输入、动作和改动是否留下了能复查的痕迹”。这件事不性感，却很适合值班。

## 本期行动

- 用一个共享规则文件试一次 digest、receipt 和证据不足分支，产出一份可重放的验证记录。
- 对现有 Agent 的一次 prompt 或工具改动固定 benchmark、executor、seed，保留改动前后的 runs。
- 给高风险工具补一条“原始对象重算”回归样例，并把偏离写进最终交接消息。

## 来源与口径

本期核心材料可公开核验，GitHub 归档、Knolo 与 Harness² README、三篇 arXiv 论文和 Kubernetes 官方文章均已读取。HN 窗口内新帖与原文未取得足够材料，改用候补条目并明确其为作者自报。X 登录态已连接，For you 可读，书签页重定向到 `/i/history` 后确认书签标签，Latest 定向搜索本轮返回空白，未声称读过合格个人 Feed 长文。论文与仓库均未复现实验或安装运行。

> [!info]- 展开采集快照与审计
> | 来源 | 采样范围与时间 | 阅读状态与缺失 |
> | --- | --- | --- |
> | HN | 公开搜索与 Firebase 相关入口，窗口 12 月 20 日 07:00–21 日 07:00 | 未取得足够窗口内新帖及完整评论，候补 Show HN 只保留作者自报并标明限制 |
> | GitHub | 公开日榜归档 `2026-12-20`，约 14 个 Overall Trending 项目 | 深拆 `knolo-core`、`harness2`、`GNM`，读取 README、许可、结构和操作说明 |
> | HF · arXiv | 12 月 20 日 HF 页面公开提取不稳定，追读 `2612.11030`、`2612.21511`、`2612.26861` 及 `2610.14224` | 论文正文和关键实验读到，未复跑，HF 批次不冒充已完整采样 |
> | X | For you、书签入口和两组 Latest 定向搜索 | For you 前部广告、视频/GIF、成人内容和低证据推广排除。书签页重定向到 `/i/history`，Latest 搜索空白，本期无 X 正式入选 |
> | 官方生态 | Kubernetes v1.38 发布文章、volume user fields 文章、Ethereum Foundation Feed | Kubernetes 有近期可执行变化，Spring 本窗口未取得新发布，以太坊 Feed 未取得窗口内公告 |
>
> 去重按日期与规范化对象处理。窗口外论文和项目保留原始日期，不把榜单 stars today 当作质量或采用率。