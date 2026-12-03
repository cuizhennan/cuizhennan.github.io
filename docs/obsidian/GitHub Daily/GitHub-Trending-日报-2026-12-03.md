---
title: "GitHub Trending 日报｜2026-12-03：让 Agent 决定等多久，让人签下规则改动"
report_date: 2026-12-03
timezone: Asia/Hong_Kong
window_start: "2026-12-02 08:00:00 +08:00"
window_end: "2026-12-03 08:00:00 +08:00"
collected_at: "2026-12-03 08:00–08:07 +08:00"
previous_report: "GitHub-Trending-日报-2026-12-02.md"
comparison_reports: ["GitHub-Trending-日报-2026-12-02.md", "GitHub-Trending-日报-2026-12-01.md", "GitHub-Trending-日报-2026-11-30.md"]
tags: [github-daily, tech-intelligence, agent-memory]
status: archived
---

# GitHub Trending 日报｜2026-12-03：让 Agent 决定等多久，让人签下规则改动

> **口径**　香港时间 12 月 2 日 08:00 至 12 月 3 日 08:00，含起点。HN 按主帖时间入窗，GitHub 取截后日榜，HF 批次和论文首发各自计时。
>
> **前情**　11 月 30 日追上下文恢复边界，12 月 1 日看会话迁移与检索成本，12 月 2 日拆开技能搜索与停顿后的缓存账单。今天继续看执行中的两类决定：什么时候可以交给模型，什么时候要在提交之前找人确认。 [11 月 30 日][26] · [12 月 1 日][25] · [12 月 2 日][24]

**先读这些**

- Freehand 在 11 组前沿模型与基准组合上都赢过配套框架。换成三款能力较低的模型，同一项基准上的方向全反了。 [论文图 5 与表 2][1]
- Trellis 把审批绑到守门文件变更前后的内容。后来只改业务代码，原签名仍有效。 [发布原文][5]
- Moab 把每次 CI 的中位时间压到一分钟以内，仍跑全量单元测试。 [工程原文][9]

## 📰 1. 今日 Hacker News 精选

今天三篇原文各自处理一个工程瓶颈。Moab 用测试时长分配工作，DeepMind 让 Lean 先验收证明再分享发现，Grove 则把修改检查规则变成一件必须单独批准的事。想给现有项目找一个可以着手的改进，先读 Moab 对启动和分片的测量。

### CI｜让最慢的测试尽早开始

12 月 3 日 01:54 进入 HN，原文标注 11 月 27 日。Moab 报告迁入单体仓库后，把 CI 中位时间压到一分钟以内。应用初始化一次，再 fork 多个进程。测试先按历史耗时分给不同 runner，每台机器上优先排长任务，缺少历史记录的新测试用稳定哈希分配。这样可以少遇到十几个进程已经空闲、最后一个进程还在跑慢测试的情况。公司仍跑全量单元测试，并用持久卷复用 Git 镜像和容器镜像。 [Moab 工程原文][9] · [HN 讨论][10]

讨论中 `CBLT` 在回复另一位评论者时，问为何使用签名和证明，而非按输入哈希缓存任务结果。这是讨论里提出的另一条路线。评估迁移可以先保存排队时间、初始化耗时和各分片结束时间。Moab 样本里的 16 vCPU runner 多在 8–12 秒启动，两台 16 vCPU 比一台 32 vCPU 启动更快，这个差异值得用自己的 runner 配置测一次。 [启动数据][9] · [CBLT 的评论][33]

### 验证与协作

- **用 Lean 验收 Agent 生成的量子电路改进。** 12 月 3 日 00:20 进入 HN，DeepMind 原文标注 11 月 23 日。多个 Gemini 4 小组独立提出方案，证明先过 Lean 才写进共享笔记，小组每四小时交流一次。作者把形式化正确性与量子资源估算同时列出。最值得借鉴的是共享笔记的准入条件，其他小组拿到的候选已经过同一套证明检查。文中报告的资源是模型估算。 [研究团队原文][7] · [HN 讨论][8]
- **Grove 开源 Trellis，给修改代码检查器本身加一道门。** 12 月 3 日 07:33 进入 HN，发布文章标注 12 月 2 日。常规检查能判断新代码是否遵循架构约束，Trellis 把修改约束文件本身也接进必过检查。适合已有必过 CI、正在考虑让 Agent 承担更多常规审查的团队。实现见第 8 栏。 [发布原文][5] · [HN 讨论][6]

## 🤗 2. Hugging Face 研究路线｜给模型一个可编辑的上下文，还是一组可撤销操作

12 月 2 日 HF 批次取得 50 项。两篇预印本均在窗口前首发。Self-Context v1 为香港时间 12 月 1 日 20:29，Freehand v1 为 12 月 2 日 02:59。 [HF 批次][15] · [批次接口][16] · [Self-Context 提交记录][4] · [Freehand 提交记录][2]

Freehand 把当前消息数组以供应商原生格式交给模型，模型可以删掉体积大的工具输出、改写一段历史，或插入一张图。运行时在下一轮采用有效的编辑，遇到格式错误或 API 拒绝就退回。Self-Context 保留原有运行框架，增加一套编辑指令。模型在可修改的工作图里记录发现、失败原因及联系，还能把历史折成摘要，之后按需展开原文。前者给模型更大的编辑自由，后者给一次过度压缩留了明确的恢复路径。 [Freehand 的消息管理][1] · [Self-Context 第 4 节][3]

如果长任务经常需要推翻早先的结论，先用 Self-Context 的折叠与展开做一个恢复用例。若堆积的主要是反复产生的大文件列表和日志，可以先测 Freehand 式的上下文修剪能省多少输入。两篇论文使用的模型与任务不同，路线选择应看同一批任务上的回读成功率和支出。 [两篇方法与评测][1][3]

## 📡 3. X、RSS 与作者长文

本期读到「为你推荐」和两组 Latest。定向查 Freehand、Self-Context、LegoReview，长期主题查 Agent 记忆、运行框架与形式验证。正式入选一条读完的公开短帖，其余转述、预览和推广或媒体结构存疑的候选均略过。 [入选原帖][30]

### 一次长任务，为什么变成 334 次轮询

12 月 3 日 06:39，`@ImaammDev` 指向 Freehand 论文图 7(c) 的一次运行。使用固定 30 秒等待上限的 mini-swe-agent 反复查进度，产生 **334 次轮询、403 次总调用、70.77 美元**。Freehand 的单次等待最长到 **24 分钟**，这一轮共 **42 次调用、2.28 美元**。原帖把差异讲得直观，图下正文则给了更适合做预算的五轮均值，分别为 **45.99** 和 **3.92 美元**。对自己的终端工具，先记录一次长任务中「启动工作」和「询问进度」各占几次调用，就知道该调查哪里。 [公开原帖][30] · [无需登录的嵌入正文][31] · [论文图 7 与第 5.4 节][1]

## ☕ 4. Java / Spring 与云原生

### Java / Spring

检查 Spring 官方博客与 Inside Java 订阅，所见最新相关条目日期分别为 12 月 1 日和 12 月 2 日前。本窗口未核到需要调整升级安排的新发版。 [Spring 官方博客][18] · [Inside Java 订阅][19]

### 云原生

STCLab 12 月 2 日 20:00 刊登的生产复盘里，同一个 API 被服务图报成每秒 **6,801** 个请求，应用 SDK 只报 **26.2**。多个 Collector 副本向同一个累积计数序列写数值，交错的下降被 `rate()` 当作计数器重置。团队按 trace ID 把同一条追踪汇聚到一个 Pod，在尾采样之前生成指标，并给多写入者序列加稳定的 `writer` 标签，再在查询时求和。需要扩容 Collector 时，可以先让同一已知流量通过一个和多个副本，核对采样前的请求指标。Kubernetes 发布订阅最新稳定条目仍为 11 月 25 日的 `v1.37.3`。 [CNCF 案例正文][40] · [Kubernetes 发布订阅][20]

## 🌐 5. Web3 / 去中心化 Infra

以太坊基金会订阅最新是前期已记录的 Hoodi 测试网改期，Geth 发布订阅所见最新仍为 `v1.17.10`。本窗口没有从这两个入口核到新的协议部署或客户端发布。 [基金会订阅][22] · [Geth 发布订阅][23]

## 🎯 6. 今日 AI 学习知识点｜可逆折叠

假设编码 Agent 已经排除了三种故障原因，其中一个判断依赖工具输出里的原始版本号。它可以把十几轮来回折叠成一句「已排除依赖冲突」，同时保存一条指向原始轮次的引用。下一步如果发现版本又变了，就展开那几轮，核对当时的命令、环境和结果，再决定是否修改结论。折叠减少当前提示里的内容，恢复依赖原件仍可读且引用仍指向同一段历史。 [Self-Context 的 fold / unfold][3]

十分钟练习。写六条合成事件，给中间三条做一份故意遗漏版本号的摘要。接着让读者回答「出错时是什么版本」，分别记录只读摘要和允许展开原文时的答案及引用。这个用例能直接测出你的恢复入口是否有用。

## 📚 7. 论文精读｜同一个运行框架，为什么换模型就换结论

Freehand 把命令超时、脚本组织与工作记忆交给模型，运行时提供一个 Bash 入口和用量回报。作者在五个领域、三个前沿模型家族的 **11 组模型×基准配置**中使用同一提示与接口。对各模型的官方框架，平均任务得分高 **5.1 个百分点**，按统一公开标价的平均每题费用从 **7.34** 降到 **3.73 美元**。这是每个配置下的基准比较，模型订阅账单不直接沿用这个差额。 [实验设计、表 2 与计价方法][1]

最影响选型的是图 5。同一项含 **63 道任务**的 Terminal-Bench 4，每个模型与框架组合跑五轮。Claude Sonnet 5.5 用 Claude Code 得 **41.6%**，用 Freehand 得 **34.9%**。换成 Claude Opus 5.5，排序反过来，Freehand 为 **61.9%**，Claude Code 为 **54.9%**。还有一个更窄的对照。作者在同一 Freehand 循环里把可编辑历史换成 90% 阈值自动压缩，在该基准上的准确率变化未达到统计显著，平均每题成本却由 **3.12** 升至 **3.35 美元**。这两项可以分别转成选型验收，先问哪款模型确实会从少预设中获益，再问上下文控制能省掉多少输入。低能力模型的反转证据来自单个基准。 [图 4、图 5、表 7 与附录][1]

## 🔥 8. 今日精选仓库

截后 GitHub Trending 日榜取得 16 项，`diagram-design` 来自日榜，Trellis 来自 HN。两个仓库的正式 Release 页面在采集时均无条目，以下以实际核到的提交为准。 [GitHub 日榜][17] · [Trellis Releases][38] · [diagram-design Releases][39]

### Trellis｜规则文件的批准随实际内容走

这是面向 GitHub 工程团队的 Apache-2.0 项目。固定提交要求 Node.js 22+，以 pnpm 管理，开发依赖含 ESLint 和 TypeScript ESLint 解析器。项目从 `CODEOWNERS` 的标记区块读出受保护路径和负责人，把规则文件或 CI 定义的变化送到必过检查。官方签名入口使用 Mac 的 Touch ID 和 Secure Enclave。 [仓库][29] · [固定提交与文档][35] · [依赖清单][34] · [发布原文][5]

签名覆盖每个受保护文件改动前后的内容。同一个 PR 再推一个只改普通代码的提交，签名仍然对应这次规则变更。改动受保护文件就要重新签。这比一次覆盖整份 PR 的确认更贴近要审批的对象，部署仍依赖团队配置必过检查并维护负责人。建议先选一条已经用 CI 约束的导入规则，做两次追加提交，分别修改普通代码和规则文件，确认审批何时失效。业务授权规则写得是否正确，仍要由应用测试和审查来检验。 [签名行为与项目范围][5][35]

### diagram-design｜提交一张图，也检查标签有没有压线

这是 MIT 许可的 Agent 技能，给需要把架构图和文档放进同一仓库的团队使用。它产出单个 HTML 文件，图用内联 SVG 表示。自检和几何验证只需 Python 3.9+，导出 PNG 则使用 Playwright。可在 GitHub Actions 上对约定路径的图运行验证，故障以文件和行号显示。 [仓库][14] · [固定提交的使用说明][36]

固定版几何脚本能报告节点部分重叠、节点伸出所属区域以及像素距离。拿一张小型流程图，改长一个节点的标题再跑检查，就能判断它是否帮忙捕捉文档维护中常见的布局回归。对于需要反复编辑箭头文字的图，文本式制图工具的源文件更短。要交付能单独发给同事浏览、并受 CI 检查的 HTML，则值得试这个输出方式。几何检查只覆盖脚本能够识别的布局规则。 [固定版几何脚本][37]

## 📊 9. A. 今日主线｜把执行策略与验收标准放在不同权限下

Freehand 的同循环消融说明，执行框架的预设能直接改变调用次数、输入支出和任务成绩。Trellis 关注另一个写入点，Agent 可以提出修改 CI 规则，但必须由有权的人签下相应变化。两者放到一个团队里，可以给慢任务独立的等待预算，同时让上限和验收定义通过另一条审批路径变更。给验收加两个样例就能看出边界是否成立：一个任务延长等待并通过原有检查，另一个任务试图改掉同一检查，流水线应进入待审批状态。 [Freehand 消融][1] · [Trellis 发布设计][5]

## 📈 10. B. 趋势判断与前期复盘

12 月 2 日的主线提出「按通过的任务算成本」，并建议把短任务和需要人审的长任务各跑一组。维持原判断。Freehand 提供了一个可以预先登记的变量，同样的任务把终端等待方式换掉，轮询和成本就可能变化。下一次核验要在同模型同任务的两组运行里分别记录通过率、轮询次数、停顿原因与缓存读写 token。若差异主要出在等人审批之后，应回到上期的缓存账单口径。 [12 月 2 日原文][24] · [本期等待轨迹与消融][1]

## ✍️ 11. C. 阿墨点评

我会从 Moab 的末尾往前读。他们想缩短每轮 CI，却明确保留了全量单元测试。这个选择迫使团队认真量 runner 启动、初始化和尾部慢分片。看到「一分钟以内」时，先找到作者坚持保留的那一项验收，再看秒表。 [Moab 的测试取舍][9]

## 本期行动

- 做第 6 栏的六事件练习，留下两份带引用的版本号答案，检查摘要丢掉细节后能否找回来。
- 从一份真实 CI 日志记录排队、初始化及最后一个分片完成的时间，找出可独立测量的最长一段。

## 来源与口径

HF 12 月 3 日日期接口在截后采集时返回 HTTP 400，本期使用已取得的 12 月 2 日批次。论文和厂商数据归属作者，仓库只核读文档、清单和源码。

<details>
<summary>展开采集快照与审计</summary>

- HN 官方热榜前 36 和新帖前 24，去重后 60 个 ID，取得 59 个带时间条目，52 个入窗。三条正文均取得原文与讨论入口。 [热榜][27] · [新帖][28]
- GitHub Trending 取截后日榜。HF 12 月 2 日接口返回 50 项，论文明示固定 v1。 [GitHub 日榜][17] · [HF 批次接口][16] · [Freehand 正文][1] · [Self-Context 正文][3]
- X 三路各采两批，按各路主帖 ID 去重，公开推荐流及两组 Latest 分别取得 9、10、6 条，其中 9、10、5 条入窗。共享提取器三路均未标出广告、疑似推广或视频/GIF，ARIA 另确认并排除一条嵌入视频。人工同时略过导购、低信息转述和媒体未确认的条目。正式入选一条，经详情 DOM 与公开嵌入内容复核。 [入选原帖][30] · [公开嵌入正文][31]
- 官方生态范围限于列示的项目和订阅。 [Spring][18] · [Inside Java][19] · [Kubernetes][20] · [CNCF][21] · [以太坊基金会][22] · [Geth][23]

</details>

[1]: https://arxiv.org/html/2612.02442v1
[2]: https://arxiv.org/abs/2612.02442v1
[3]: https://arxiv.org/html/2612.01681v1
[4]: https://arxiv.org/abs/2612.01681v1
[5]: https://grovehq.com/blog/trellis-open-source
[6]: https://news.ycombinator.com/item?id=50738200
[7]: https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/
[8]: https://news.ycombinator.com/item?id=50731215
[9]: https://engineering.moab.com/posts/subminute-ci/
[10]: https://news.ycombinator.com/item?id=50732761
[14]: https://github.com/cathrynlavery/diagram-design
[15]: https://huggingface.co/papers/date/2026-12-02
[16]: https://huggingface.co/api/daily_papers?date=2026-12-02
[17]: https://github.com/trending?since=daily
[18]: https://spring.io/blog
[19]: https://inside.java/feed.xml
[20]: https://github.com/kubernetes/kubernetes/releases.atom
[21]: https://www.cncf.io/blog/feed/
[22]: https://blog.ethereum.org/en/feed.xml
[23]: https://github.com/ethereum/go-ethereum/releases.atom
[24]: https://cuizhennan.github.io/github-daily/2026-12-02/
[25]: https://cuizhennan.github.io/github-daily/2026-12-01/
[26]: https://cuizhennan.github.io/github-daily/2026-11-30/
[27]: https://hacker-news.firebaseio.com/v0/topstories.json
[28]: https://hacker-news.firebaseio.com/v0/newstories.json
[29]: https://github.com/grove-hq/trellis
[30]: https://x.com/ImaammDev/status/2128257679722426777
[31]: https://publish.twitter.com/oembed?url=https%3A%2F%2Fx.com%2FImaammDev%2Fstatus%2F2128257679722426777
[33]: https://news.ycombinator.com/item?id=50733416
[34]: https://raw.githubusercontent.com/grove-hq/trellis/53bbd6b591451771dcfa21d208441e6382c9677d/package.json
[35]: https://github.com/grove-hq/trellis/tree/53bbd6b591451771dcfa21d208441e6382c9677d
[36]: https://github.com/cathrynlavery/diagram-design/tree/8a6398c954b61fd98e0a7cfbd4f384ec10e1b7d6
[37]: https://raw.githubusercontent.com/cathrynlavery/diagram-design/8a6398c954b61fd98e0a7cfbd4f384ec10e1b7d6/skills/diagram-design/scripts/verify_geometry.py
[38]: https://github.com/grove-hq/trellis/releases
[39]: https://github.com/cathrynlavery/diagram-design/releases
[40]: https://www.cncf.io/blog/2026/12/02/lessons-from-production-scaling-opentelemetry-and-measuring-ebpf-overhead/
