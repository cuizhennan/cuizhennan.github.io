---
title: "GitHub Trending 日报｜2026-12-02：Agent 何时找技能，停下来又要付多少"
report_date: 2026-12-02
timezone: Asia/Hong_Kong
window_start: "2026-12-01 08:00:00 +08:00"
window_end: "2026-12-02 08:00:00 +08:00"
collected_at: "2026-12-02 08:00–08:06 +08:00"
previous_report: "GitHub-Trending-日报-2026-12-01.md"
comparison_reports: ["GitHub-Trending-日报-2026-12-01.md", "GitHub-Trending-日报-2026-11-30.md", "GitHub-Trending-日报-2026-11-29.md"]
tags: [github-daily, tech-intelligence, agent-memory]
status: archived
---

# GitHub Trending 日报｜2026-12-02：Agent 何时找技能，停下来又要付多少

> **口径**　香港时间 12 月 1 日 08:00 至 12 月 2 日 08:00，含起点。HN 按主帖时间，GitHub 用截止后的日榜快照，HF 批次与论文首发分别计时。
>
> **前情**　29 日区分超时与产物交付，30 日看上下文恢复与配额，1 日拆了检索账单。今天把一次 Agent 执行再拆细一点，技能搜索和等待之后的缓存重建都能在同一条运行轨迹里计量。 [11 月 29 日][38] · [11 月 30 日][37] · [12 月 1 日][36]

**先读这些**

- Skill-Venus 让 Agent 做到一半再找技能。表 4 里真正难超越的对手，是同一套运行框架里的 BM25。 [论文与实验表][12]
- Requesty 把提示缓存的重建支出按停顿长度拆开。代码审阅和慢测试都可能改变计费结果。 [网关测量原文][1]
- OpenShell `v0.1.11` 改了 Helm 默认资源值。只把 Gateway 的内存请求调到 4 GiB，更新后默认的 2 GiB 上限会使 Pod 无法创建。 [升级说明][23]

## 📰 1. 今日 Hacker News 精选

今天最值得读的是一份把编码停顿纳入账单的测量。Python 的 ty 1.0 则把速度问题拆成了冷启动全量检查和编辑器内增量诊断。AT Protocol 的 Spaces 公测给非公开协作补上了成员授权和同步机制。

### Agent 工程｜读一会儿 diff，下一轮可能要重建提示缓存

12 月 2 日 00:27 进入 HN。Requesty 的 Daniel Van den Berghe 分析了 10 月 24 日至 11 月 22 日经其网关转发的五款编码工具流量。作者将间隔超过五分钟、读回旧提示不足 10% 的续轮视为停顿后的未命中，额外费用取缓存写入价与读取价之差。5 至 30 分钟这一档占样本中 Claude 总账单的 **15.2%**，占 GPT 总账单的 **0.8%**。这两个比例都用了各自模型家族的总账单作为分母。 [原文与测量口径][1] · [HN 讨论][2]

评论者 `Wowfunhappy` 指出，人在积极工作时，编译或测试也可能跑过五分钟。因此网关能从请求间隔识别停顿，具体原因还得靠应用记录。若团队经常在合并前停下来审阅，给请求日志加上「等待审阅」和「等待测试」两个原因，就有机会算出究竟是哪一种流程在消耗重建预算。 [具体评论][3] · [Requesty 的实测与重放方法][1]

### 语言工具与去中心化应用

**ty 1.0 给 Python 提供 Rust 类型检查器和语言服务器。** 12 月 2 日 00:55 进入 HN，Astral 原文标注 12 月 1 日。作者在无缓存命令行测试中报告 **16/18** 个项目最快，在编辑器修改后的诊断测试中报告 **14/17** 个项目最快。`adsharma` 提醒，Django 或 SQLAlchemy 写法仍会影响静态可分析性。做迁移验证时，我会用同一个 PR 比较两套诊断，并抽查最依赖框架动态行为的模块。 [Astral 发布原文][4] · [HN 讨论][5] · [框架写法评论][6]

**AT Protocol Spaces 公测，非公开记录可以跨应用同步。** 12 月 2 日 03:07 进入 HN。每条记录写入一个 Space，作者仍把记录存在自己的个人数据服务器（PDS）。Space 的管理身份决定成员资格，记录可由获准应用读取和同步，应用再叠加自己的细粒度权限。这个机制依赖 PDS 执行访问控制，存储层的保密性仍由部署决定。适合从一个邀请制活动日历起步，分别核对跨客户端读取和移除成员后的后续访问。 [公测原文][7] · [同步与授权指南][8] · [HN 讨论][9]

评论者 `capital_guy` 自述曾用 Alpha 给朋友做小应用。 [Alpha 使用经验][10]

## 🤗 2. Hugging Face 研究路线｜经验留在技能库，还是写进模型

12 月 1 日 HF 批次接口返回 **50** 项。 [HF 日期页][11] · [批次接口][41]

两篇入选预印本均在此之前首发，Skill-Venus 为香港时间 **11 月 28 日 02:04**，Bowerbird 为 **11 月 28 日 02:58**。 [Skill-Venus 提交记录][14] · [Bowerbird 提交记录][15]

Skill-Venus 保留外部技能库。Agent 在遇到新的能力需求时才发查询，查看候选后加载合适的技能。Bowerbird 则用视觉与功能检查给中间步骤计分，奖励新通过的检查、扣掉回归，并计入轮次与 token 开销。它先在模型参数之外迭代行为手册，再把这份手册作为监督微调时可见的输入，随后用逐步奖励做强化学习，使推理时无需额外手册。 [Skill-Venus 方法][12] · [Bowerbird 的分步反馈与训练方式][13]

如果内部工作流每周都会变，外部技能能独立换版本，效果要靠检索与实际采用来验证。如果重复做的是有稳定验收器的视觉编码任务，把行为学进模型才有了可以反复使用的监督信号。下一步最能改变我的判断的是换一类任务：前者看同事改了技能名称或写法后还能否找到它，后者看页面组件或布局换了以后，已学会的检查行为是否仍出现。 [Skill-Venus][12] · [Bowerbird][13]

## 📡 3. X、RSS 与作者长文

本期读了「为你推荐」和两组 Latest，定向查 Skill-Venus、Bowerbird、ty 1.0，另查 Agent 记忆、运行框架与软件设计。正文采用一条核过主帖全文、机器时间、媒体标记及独立项目入口的推荐。 [公开原帖][16]

### 给 GitHub 星标做问答时，把引用绑到提交

12 月 1 日 18:32，`@jaywcjlove` 介绍了 GithubStarsManager。 [完整原帖][16]

项目用 React、TypeScript、Vite 与 Electron，把 GitHub 星标同步成一个可搜索的目录，提供语义检索、仓库问答、发布跟踪和本地 MCP 接口。MIT 仓库的 `v0.9.2` 于 11 月 29 日 18:20 发布，加入多账号支持，发布说明写明浏览器存储和服务端 SQLite 文件按账号隔离。 [公开仓库][17] · [版本说明][18] · [固定版依赖清单][19]

这里最值得试的是仓库问答的提交固定与文件行号引用。对同一个仓库，分支头会移动，旧答案指出的第 83 行也可能换了地方。先拿一个熟悉的项目问「默认配置在哪里合成」，沿引用打开指定提交和文件，即可判断这种问答比自己搜 README 多提供了多少可核对的线索。 [仓库问答说明][17]

### 历史延伸阅读｜记忆写入为什么需要先找旧记录

Mem0 的 v1 于 **2025 年 4 月 28 日 09:46** 提交。论文第 3 节把记忆写入分成提取和更新两步。提取用最近消息与会话摘要生成候选事实，更新先用向量检索找相似旧记录，再让模型做 `ADD`、`UPDATE`、`DELETE` 或 `NOOP`。适合和本期技能搜索并读，因为这个检索的输出直接影响下一次写入。对「以后把账单发给乙」这样的更正，最有用的验收样本是旧收件人用了不同措辞时，系统还能否找到那条待更新的记忆。 [公开论文与更新算法][20]

## ☕ 4. Java / Spring 与云原生

### Java / Spring｜虚拟线程也需要明确的流关闭协议

Spring 团队 12 月 1 日介绍了独立库 `stream-source`，Java 17 起可用，Java 21+ 默认使用虚拟线程，只依赖 JSpecify 与 SLF4J。它为 SSE、模型 token 和 MCP 响应等数据流提供拉取式消费，`try-with-resources` 负责释放底层资源，并提供 Reactive Streams 适配器。对现有 Spring MVC 服务，可以先用一个会中途断开的 SSE 客户端，检查消费循环退出时连接是否释放。已有成熟 WebFlux 链路的服务，可以从适配边界观察取消和关闭行为，再估算迁移工作量。 [Spring 工程原文][21]

### 云原生｜OpenShell 的资源默认值会影响现有部署

CNCF 12 月 1 日 18:00 的项目文章描述了 OpenShell 的执行路径：Gateway 管沙箱生命周期，Supervisor 在隔离边界检查网络权限并为获准目标代理凭据。其 `v0.1.11` 于 12 月 2 日 01:25 发布，Helm 图表新增 Gateway 与共享 Supervisor 的默认资源预算。若只给 Gateway 设置 4 GiB 内存请求，保留下来的 2 GiB 默认上限会使 Kubernetes 拒绝 Pod。升级前可以在现有 values 下渲染 Chart，看实际生成的 requests、limits 以及使用自选输出路径时的可写挂载。 [CNCF 架构文章][22] · [正式发布与兼容性说明][23] · [Kubernetes 发布订阅][24]

## 🌐 5. Web3 / 去中心化 Infra

以太坊基金会 12 月 1 日公布 Glamsterdam 的 Hoodi 测试网新时刻，香港时间 **12 月 16 日 03:12:24**，epoch **143,616**，同一 epoch 把 Hoodi 的 gas limit 上调至 **200M**。升级把提议者与构建者的交接纳入共识，提议者先纳入构建者对执行载荷的承诺，随后由时效委员会见证载荷及 blob 数据是否及时可用。运维者需核对执行层和共识层客户端两张兼容表，主网激活日期尚未定。 [基金会公告与客户端表][25]

## 🎯 6. 今日 AI 学习知识点｜提示缓存复用的是前缀

想象一个编码 Agent 每轮都发送系统指令、工具定义、历史对话和新一轮 diff。把稳定部分放前面，随后追加新消息，供应商就可能复用已处理的前缀。把时间戳或随机 ID 写在提示的开头，即使后面数万 token 一个字都没动，缓存也可能从最早的差异处失去匹配。缓存还受存活时间约束，跨会话仍要由应用提供要记住的信息。 [Anthropic 的缓存匹配与断点文档][26]

十分钟练习。用同一段合成历史设计三次调用：原样续写、只在尾部加一句、把开头的时间戳换掉。先标出每次应复用哪一段，再用供应商返回的缓存读写 token 字段核对。固定模型和工具定义，并在同一有效期内比较。

## 📚 7. 论文精读｜Agent 多搜几次，任务就能做得更好吗

Skill-Venus 用运行轨迹采集 Agent 实际发出的中途查询，训练检索器识别相关、被采用以及能推进任务的技能。端到端测试在同一个 **96.5 万技能**候选库做检索，包括有可执行检查器的 **250 道 SkillBench-Venus-E** 任务，以及 **100 道 SkillEval-v1** 任务。测试库保留了各题的目标技能。 [训练方法、第 4 节与表 4][12]

表 4 的 Qwen3.8-27B 组最能说明选型问题。两个基准简单平均的任务得分，基础 Qwen3-Embedding-0.6B 为 **67.97**，BM25 为 **71.08**，Skill-Venus-Embedding-0.6B 为 **72.54**。在 SkillBench-Venus-E 上，三种检索器每题平均调用分别为 **7.22、3.15、3.39** 次。训练后的检索器比通用向量基线每题少搜 3.83 次。BM25 在同一组平均还少搜 0.24 次，但两项基准的平均得分低 1.46 分。 [论文表 4][12]

作者特意筛选了技能有可测帮助的任务，这让方法之间更容易拉开差距。对只有几十个命名明确的内部技能的团队，我会先拿 BM25 加简单分类当对照，在真实任务里同时记分、搜索次数和错误加载的技能。这样可以看出训练检索器的收益是否足以覆盖维护开销。 [任务筛选与对照设计][12]

## 🔥 8. 今日精选仓库

以下两项来自截止后的 GitHub Trending 日榜。 [GitHub 日榜][27]

### App Store Compliance｜让发布钩子只拦可确认的问题

面向 iOS 与 Android 发布团队。仓库提供审核规则手册和 Bash 预提交扫描器，可独立扫描，也可在支持的 Agent 客户端作为提交命令的钩子。12 月 1 日 20:39 发布的 `v2.5.6` 又提供一份仅含技能与参考资料的目录版，构建器和一致性测试使用 Python。仓库自订的 OpenRoots Agent License 2.3 对部分营收规模的组织有付费条款，AI 训练需要另行授权。 [项目仓库][28] · [版本说明][29] · [许可证][31]

新版的 Android 自适应方向检查读取合并后的 release manifest，结果只作为提示，保持退出码不变。扫描器还修了 `grep -q` 提前结束引起的误漏，在 `pipefail` 打开时，上游收到 SIGPIPE 会让本来命中的管道报失败，因此改为让匹配端读完输入。接入 CI 可以先当独立扫描器跑两份构建产物，分别保存报告和退出码，再决定哪些规则值得阻断发版。 [修订说明][29] · [固定版 Bash 扫描器][30]

### Stitch Skills｜把下一页的设计任务写在工作树里

Apache-2.0 的 Stitch Skills 面向用 Agent 做站点原型的前端团队。它以 Markdown 描述 Agent Skills，调用 Stitch MCP 生成设计。React 转换技能另附 Node.js 18+ 和 `@swc/core` 的验证依赖。榜单上看到的是已有项目，所读固定发布 `v1.0` 的日期为 5 月 19 日 02:02。 [项目仓库][32] · [旧版发布][33] · [固定依赖清单][35]

`stitch-loop` 每轮读 `.stitch/next-prompt.md` 决定这次生成哪个页面，同时读取站点计划和设计系统，整合新页后再写下一轮任务。团队可以像评审普通文件那样检查接力状态，发现 Agent 是否跳过了路线图里的页面。两个人并行做原型时，这一个文件可能成为两个会话争抢的写入点。单人串行试两页，检查第二页是否沿用同一设计规则，就足够判断它是否比一次性大提示更好管理。 [固定版接力说明][34]

## 📊 9. A. 今日主线｜把技能加载算到完成任务的成本里

Skill-Venus 的表 4 给了每题得分和搜索次数，Requesty 给了缓存过期后重新写入长前缀的成本。可以借这两种测量法比较内部 Agent 的两套技能策略。同一份较长手册如果放在固定前缀，连续运行时可能被反复读缓存。按需追加技能可缩短此前的输入，却会多一次搜索，还可能碰上等待审批后的缓存重建。先保存每题是否通过、命中的技能、读写缓存 token 和停顿原因，再按通过的任务算成本。短任务和需要人审的长任务可以各跑一组，便于看到什么时候差异会换方向。 [技能搜索实验][12] · [缓存重建测量][1]

## 📈 10. B. 趋势判断与前期复盘

12 月 1 日在 DoorDash 条目里写道「先比较自有目录是否已足以消歧，再决定哪些查询值得访问外部搜索」。本期维持原判断的适用范围，即已有可靠内部数据的检索流程。Skill-Venus 另提供了技能目录上的旁证，BM25 的任务得分高于论文的通用向量基线。下一次值得改判的证据，是公司任务里出现一组用字差异很大、目录命名无法覆盖的稳定漏选，并且更换检索器后实际任务得分也提升。 [12 月 1 日原文][36] · [本期论文对照][12]

## ✍️ 11. C. 阿墨点评

我会把目录版的一份审核建议和完整扫描器的报告并排看。人读建议时，可以接受「这里值得看一眼」。当建议变成发布钩子的退出码，就得交代为什么这一条证据足够让同事停下来。这个版本同时提供两种入口，给了团队把分歧写进发布规则的机会。 [目录版与扫描器的发布说明][29]

## 本期行动

- 用第 6 栏的三组输入记录缓存读写 token，再给其中一组加一次超过默认有效期的停顿，留一份能复核的对照日志。

## 来源与口径

HF 的 12 月 2 日接口在采集时返回 HTTP 400，日期上界仍为 12 月 1 日。项目解读基于原文、版本及源码核读，论文与账单数值均归属原作者。

<details>
<summary>展开采集快照与审计</summary>

- HN 官方热榜前 32 与新帖前 25 合并后 57 项，47 项入窗。正文三条取得原文与 HN 讨论，评论按单条链接归属。GitHub Trending 取截止后页面，共 16 个条目。 [热榜][39] · [新帖][40] · [GitHub 日榜][27]
- HF 12 月 1 日批次接口 50 项。核对两篇 arXiv v1 首发记录，重点阅读 Skill-Venus 的任务构造与表 4，以及 Bowerbird 的方法。 [批次接口][41] · [Skill-Venus][12] · [Bowerbird][13]
- X 推荐流与两组 Latest 各采两批，按各路主帖 ID 去重为 10、12、11 条，均入窗。共享提取器这三路均未命中广告、疑似推广及视频/GIF 标记。ARIA 另确认推荐流有一条嵌入视频并排除，导购、低信息转述和媒体结构未确认的条目也未入选。正式推荐一条，刊登的项目能力以公开仓库和版本为据。 [公开主帖][16]
- 云原生核对了 CNCF 项目文章和 Kubernetes 发布订阅。 [CNCF][22] · [Kubernetes][24]
- Spring 和以太坊基金会的公告沿用来源日期。 [Spring][21] · [以太坊基金会][25]

</details>

[1]: https://www.requesty.ai/blog/claude-5-minute-prompt-cache
[2]: https://news.ycombinator.com/item?id=50717029
[3]: https://news.ycombinator.com/item?id=50719224
[4]: https://astral.sh/blog/ty-1.0
[5]: https://news.ycombinator.com/item?id=50717444
[6]: https://news.ycombinator.com/item?id=50721799
[7]: https://atproto.com/blog/the-spaces-public-beta-is-now-live
[8]: https://atproto.com/guides/spaces
[9]: https://news.ycombinator.com/item?id=50719485
[10]: https://news.ycombinator.com/item?id=50722009
[11]: https://huggingface.co/papers/date/2026-12-01
[12]: https://arxiv.org/html/2611.38132v1
[13]: https://arxiv.org/html/2611.37943v1
[14]: https://arxiv.org/abs/2611.38132v1
[15]: https://arxiv.org/abs/2611.37943v1
[16]: https://x.com/jaywcjlove/status/2127712379526136022
[17]: https://github.com/AmintaCCCP/GithubStarsManager
[18]: https://github.com/AmintaCCCP/GithubStarsManager/releases/tag/v0.9.2
[19]: https://raw.githubusercontent.com/AmintaCCCP/GithubStarsManager/v0.9.2/package.json
[20]: https://arxiv.org/html/2504.19413v1
[21]: https://spring.io/blog/2026/12/01/stream-source-announcement
[22]: https://www.cncf.io/blog/2026/12/01/building-secure-ai-agent-infrastructure-with-openshell
[23]: https://github.com/ai-openshell/openshell/releases/tag/v0.1.11
[24]: https://github.com/kubernetes/kubernetes/releases.atom
[25]: https://blog.ethereum.org/en/2026/12/01/glamsterdam-hoodi-reschedule
[26]: https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching
[27]: https://github.com/trending?since=daily
[28]: https://github.com/mjmirza/app-store-compliance
[29]: https://github.com/mjmirza/app-store-compliance/releases/tag/v2.5.6
[30]: https://raw.githubusercontent.com/mjmirza/app-store-compliance/v2.5.6/agent-os/hooks/app-store-compliance-guard.sh
[31]: https://github.com/mjmirza/app-store-compliance/blob/v2.5.6/LICENSE
[32]: https://github.com/google-labs-code/stitch-skills
[33]: https://github.com/google-labs-code/stitch-skills/releases/tag/v1.0
[34]: https://raw.githubusercontent.com/google-labs-code/stitch-skills/v1.0/plugins/stitch-utilities/skills/stitch-loop/SKILL.md
[35]: https://raw.githubusercontent.com/google-labs-code/stitch-skills/v1.0/plugins/stitch-build/skills/react-components/package.json
[36]: https://cuizhennan.github.io/github-daily/2026-12-01
[37]: https://cuizhennan.github.io/github-daily/2026-11-30
[38]: https://cuizhennan.github.io/github-daily/2026-11-29
[39]: https://hacker-news.firebaseio.com/v0/topstories.json
[40]: https://hacker-news.firebaseio.com/v0/newstories.json
[41]: https://huggingface.co/api/daily_papers?date=2026-12-01
