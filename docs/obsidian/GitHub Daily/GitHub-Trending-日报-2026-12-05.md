---
title: "GitHub Trending 日报｜2026-12-05：Agent 断线后如何接续，记忆更新时谁先写"
report_date: 2026-12-05
timezone: Asia/Hong_Kong
window_start: "2026-12-04 08:00:00 +08:00"
window_end: "2026-12-05 08:00:00 +08:00"
collected_at: "2026-12-05 08:00 起 +08:00"
previous_report: "GitHub-Trending-日报-2026-12-04.md"
comparison_reports: ["GitHub-Trending-日报-2026-12-04.md", "GitHub-Trending-日报-2026-12-03.md", "GitHub-Trending-日报-2026-12-02.md"]
tags: [github-daily, tech-intelligence, agent-memory]
status: archived
---

# GitHub Trending 日报｜2026-12-05：Agent 断线后如何接续，记忆更新时谁先写

> **口径**　香港时间 12 月 4 日 08:00 至 12 月 5 日 08:00，含起点，截止时刻不计。HN 按主帖时间入窗，GitHub 取截后日榜，论文分别标明首发与收录批次。
>
> **前情**　2 日算等待后的缓存成本，3 日看谁能批准规则改动，4 日追审批后的执行恢复。本期接着追两个容易漏测的动作：重连后一条草稿什么时候发出去，两条会话同时更正同一条记忆时哪次写入生效。 [12 月 2 日](https://cuizhennan.github.io/github-daily/2026-12-02/) · [12 月 3 日](https://cuizhennan.github.io/github-daily/2026-12-03/) · [12 月 4 日](https://cuizhennan.github.io/github-daily/2026-12-04/)

**先读这三条**

- Codex CLI 0.174.0 会先补齐错过的云端历史，再送出本地队列里的消息。断网测试可以把补读和发送分开验收。 [正式发布](https://github.com/openai/codex/releases/tag/rust-v0.174.0)
- OpenWorker 的新记忆指南把删除也做成带版本的写入。并发更正和历史副本各有不同的验收条件。 [新增指南](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)
- Ai2 用同一批问题对照模拟搜索与实时搜索训练，最后让两组都上真实网页考试。细读图 4 可以知道这个结论适用到哪里。 [论文图 4](https://arxiv.org/html/2612.02821v1#S6.F4)

## 📰 1. 今日 Hacker News 精选

今天有三篇适合从实现细节读起。代码协作长文把「人审了什么」讲清楚，DbgOS 把并发和状态的关系落到模块替换，Wax 则让手写 WebAssembly 的工程师换一种记法继续控制指令。

### Agent 协作｜人负责设计之后，还要逐行理解实现吗

12 月 5 日 00:33 进入 HN，Dmitry Frank 的文章日期为 11 月 28 日。他把模型参与方式按人的责任分开。模型只审代码是一档，模型写代码而人理解全量改动是一档，人保留设计但跳过大部分实现细节又是一档。他个人通常选第二种，把只看功能的方式留给技术债代价很低的工作。可以用这个划分检查手上的评审流程：谁能解释一项改动碰到了哪些既有假设，出了问题谁能定位。 [作者原文](https://dmitryfrank.com/articles/ai_for_coding_in_2026) · [HN 讨论](https://news.ycombinator.com/item?id=50763084)

评论者 `rhipitr` 描述了一种随项目变化的做法。工作代码仍严格审查，个人小应用因为部署反馈很快，会优先看运行效果。判断审到哪一层，可以把故障的反馈速度和返修成本都摆进来。 [评论原文](https://news.ycombinator.com/item?id=50767534)

### 操作系统与语言工具

**用消息驱动的 Actor 做实验操作系统。** 12 月 4 日 17:34 进入 HN，Tim Misiak 的 DbgOS 原文标注 12 月 3 日。这个 Rust 实验系统用独立邮箱给 Actor 递消息，模块是带类型元数据的 ELF 文件。元数据可以用于序列化和迁移，作者用一个笔记应用演示模块热替换时如何保留状态。推荐读热替换一节，类型描述在这里还承担着跨版本读取数据的工作。 [DbgOS 原文](https://www.timdbg.com/posts/dbgos-actor-model/) · [HN 讨论](https://news.ycombinator.com/item?id=50758542)

**Wax 给手写 WebAssembly 一种更像 Rust 的写法。** 12 月 4 日 23:12 进入 HN，Tarides 的原文标注 11 月 26 日。`wasm_of_ocaml` 的运行库有约 2.7 万行手写 WebAssembly，作者为这类工作用 OCaml 写了 Wax 工具链，可在 Wax、WAT 和二进制之间转换。文章里一个加法函数换成 Wax 后依然编译成原来的七字节。平时用高级语言编译到 Wasm 的读者，可以跳到逆向转换部分，看机器指令还能恢复成什么样的结构。 [Tarides 原文](https://tarides.com/blog/2026-11-26-wax/) · [HN 讨论](https://news.ycombinator.com/item?id=50761885)

## 🤗 2. Hugging Face 研究路线｜看得快，和肯看当前这一帧

12 月 4 日 HF 批次接口返回 50 项。界面定位论文《定位需要多久》v1 于香港时间 12 月 1 日 01:14 首发，v2 于 12 月 3 日 21:22 提交。《让电脑操作 Agent 根据当前画面行动》v1 于 12 月 3 日 02:59 提交。 [HF 批次](https://huggingface.co/papers/date/2026-12-04) · [批次接口](https://huggingface.co/api/daily_papers?date=2026-12-04) · [定位效率论文](https://arxiv.org/abs/2611.41659) · [操作策略论文](https://arxiv.org/abs/2612.04357v1)

《定位需要多久》把 GUI 定位拆成正确率和延时来测。缩放局部或让模型多推理一会儿，可能点得更准，也会延长每步的等待。《让电脑操作 Agent 根据当前画面行动》则针对另一类失败：固定指令和此前操作，只改当前屏幕上的一个元素，训练模型随画面变化选动作。想评估桌面流程时可以先跑这种对照，确认 Agent 遇到弹窗变化会调整，再测正确定位用时。只看一张从未变化的成功截图，容易把背熟的操作顺序也算成感知能力。 [效率评测设计](https://arxiv.org/abs/2611.41659) · [反事实构造方法](https://arxiv.org/abs/2612.04357v1)

## 📡 3. X、RSS 与作者长文

### Omarchy 把另一台机器的模型放进同一个选择器

Omarchy 官方账号在 12 月 5 日 05:36 发帖介绍 4.6。DHH 的发布长文标注 12 月 2 日。这条窗口内的官方帖提供了一个回到长文的入口。4.6 的 Agent 面板按机器配置列出本地可选择的开放权重模型，并从面板安装、下载和启动。重一点的模型可以在另一台 Omarchy 机器上通过 Tailscale 共享，同一 tailnet 的设备随后会在「网络模型」里看到它。适合家里已有一台带足够内存的机器、又想从轻薄本调用模型的人。最该比较的是同一个编码任务在两端的首字延时和整轮用时，面板把连接步骤省了，推理资源仍由提供模型的机器承担。 [官方原帖](https://x.com/omarchy/status/2128966822774890891) · [公开嵌入](https://cdn.syndication.twimg.com/tweet-result?id=2128966822774890891&token=0) · [发布长文](https://omarchy.org/news/2026/12/omarchy-4-6/) · [版本差异](https://github.com/omacom/omarchy/compare/v4.5.0...v4.6.0)

## ☕ 4. Java / Spring 与云原生

### Java / Spring｜数据库轮换密码之后，连接池何时用上新值

Spring 12 月 4 日的工程文区分了两种凭据。动态角色按权限模板创建登录名，有可续期的租约。静态角色为已有账户换密码，需要轮询或别的刷新机制。作者用 HikariCP 举例，创建新租约这一事件可以给池设置新的用户名和密码。池里已有连接和轮换后新建的连接应分别看，尤其要测试旧凭据被撤销后，池能否在流量下继续补进可用连接。本条是工程文章。 [Spring Vault 原文](https://spring.io/blog/2026/12/04/vault-managed-secrets-revisited) · [官方发布索引](https://spring.io/blog/category/releases)

### 云原生｜CRI-O 退役容器级恢复路径

CRI-O 维护者在 12 月 4 日 20:30 公告，所有受支持版本均已停止支持单容器恢复，创建检查点仍受支持。旧路径通过普通创建容器的入口识别检查点镜像，再用 CRIU 恢复进程，集成层无法强制输入来自可信来源，也无法保证目标环境的安全策略得到执行。若灾备手册把能导出检查点当作恢复已验收，这次需要单独跑一遍应用数据恢复。维护者正在研究带明确授权边界的 Pod 级恢复，仍处于开发阶段。 [维护者说明](https://www.cncf.io/blog/2026/12/04/cri-o-ended-support-for-container-level-restore/) · [Kubernetes 官方博客](https://kubernetes.io/blog/)

## 🌐 5. Web3 / 去中心化 Infra

查了以太坊基金会与 Geth 发布。Geth `v1.17.11` 已在窗口前的 12 月 3 日 12:15 发布，给 Hoodi 节点排定测试网升级，并包含提前结束已取消 `eth_getLogs` 搜索等维护修订。本窗口从这两个入口未核到新的协议动向，运行 Hoodi 节点的人可按客户端说明在既定激活时刻前升级。 [基金会公告索引](https://blog.ethereum.org/) · [Geth v1.17.11](https://github.com/ethereum/go-ethereum/releases/tag/v1.17.11)

## 🎯 6. 今日 AI 学习知识点｜乐观并发控制怎样保护一条记忆

两个会话同时读到「上线语言为西班牙语」，版本都是 7。甲先写成法语，得到版本 8。乙还拿着版本 7，想改成葡萄牙语。写入时附上原先读到的版本，存储层就能拒绝乙这次过期的修改，让它重新读到甲的更新再决定。这个办法叫乐观并发控制。它能检测写入冲突，至于哪条用户指令更新、该听哪一条，还得由应用和业务规则来判。 [OpenWorker 记忆操作](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)

十分钟练习。给一条合成记忆安排两次同版本更新，再用旧版本发一次删除。留下三条结果和最终可检索内容。最后用当前版本删除一次，再分别查询记忆库和历史记录，确认两类读取各自会看到什么。 [更新、删除与历史保留规则](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)

## 📚 7. 论文精读｜DR Tulu 2 让训练少等搜索接口

预印本 v1 于香港时间 12 月 2 日 05:56 提交，收录于 12 月 4 日 HF 批次。作者用 DR-Anything 同时造题和造搜索环境。它从种子和一批文件出发，让研究 Agent 生成有来源支撑的问题及答案验证器，再把 Agent 可能搜到的网页加入本地索引。索引里留有干扰材料，训练时模型仍得改写查询和分辨证据。真实搜索主要花在准备环境阶段，反复训练则查询本地索引。 [提交记录](https://arxiv.org/abs/2612.02821v1) · [第 3 节方法](https://arxiv.org/html/2612.02821v1#S3)

图 4a 做了三对训练，分别在通用网页、金融、科学领域固定训练题目，让一组使用实时网页搜索、另一组使用 DR-Anything 模拟搜索。评估时双方都用真实网页搜索，作者在三个受测领域均未观察到模拟训练落后。项目页汇总图报每条训练轨迹平均等待搜索的时间从 **186 秒降至 0.8 秒**，即约 **233 倍**的差距，衡量的是搜索等待。表 1 中，从 Qwen3.5-4B 出发的 DR-Tulu2-4B 在十个基准上平均为 **49.3**，同底座的 QUEST-4B 和带摘要器的 ABSeeker-4B 分别为 **35.4** 和 **35.9**。表 1 比较的是各完整系统，图 4a 才是控制训练题目的对照。 [图 4 与第 6 节](https://arxiv.org/html/2612.02821v1#S6.F4) · [表 1](https://arxiv.org/html/2612.02821v1#S5.T1) · [Ai2 项目图](https://allenai.org/papers/dr-tulu2)

准备做内部搜索 Agent 时，可以照这个设计，用同一批目标问题训练，然后在更新后的文档上给两组同一套实时检索工具。图 4 的三组题给了迁移证据，迁移到变化快的资料还有一个需要单独测的条件：新答案出现以后，模型是否会去核对旧来源的时效。 [实验设计](https://arxiv.org/html/2612.02821v1#S6)

## 🔥 8. 今日精选仓库

OpenWorker 与 OpenUI 来自截后日榜，Codex 来自在窗正式发布。 [GitHub Trending 日榜](https://github.com/trending?since=daily)

### OpenWorker｜会话有自己的历史，也能共享一组可修订的事实

OpenWorker 是 MIT 项目，已有桌面工具用 Python 引擎。供开发者集成的 Harness SDK 使用另一套 Rust 引擎，TypeScript SDK 将它作为子进程管理，Rust SDK 可在进程内嵌入。应用负责鉴权和会话归属，SDK 提供工具循环、审批及持久会话。12 月 4 日 11:00 合入了 Builder 记忆指南，这次更新落在文档与技能包。桌面正式发布 `v0.3.1` 的记录则在 10 月。 [项目仓库](https://github.com/andrewyng/openworker) · [固定版 SDK 说明](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/harness/README.md) · [Rust 清单](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/harness/Cargo.toml) · [合入提交](https://github.com/andrewyng/openworker/commit/83dc779b6e6f36316b4886a7ba460b687d5ae183) · [桌面发布](https://github.com/andrewyng/openworker/releases/tag/v0.3.1)

打开 `memory: true` 后，默认每会话有独立记忆库。在同一持久化存储中使用相同的 `memoryScope`，两个会话可以共享选定事实，各自仍有独立对话记录。每个范围最多 **128 条**，搜索按不区分大小写的文字匹配，更新与删除都要求带 `expected_revision`。它适合在小量、术语明确的项目决策上起步。需要跨措辞召回时，可以先测「上线语言」和「发布语种」能否找回同一条旧记录，再决定要不要给外部检索加别名。`memory_forget` 清除活跃条目后历史工具事件和对话仍存在，资料删除验收应覆盖这些副本。 [固定版记忆指南](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)

### Codex CLI 0.174.0｜让断线后写的下一句等历史补齐

12 月 4 日 10:05 发布。这个 Apache-2.0 的终端编码 Agent 以 Rust 实现，固定 Cargo 工作区含 TUI、云任务客户端与应用服务协议。新版可从终端开启和重开 Cloud 会话。掉线后客户端补回错过的回复，保留本地草稿，队列里的消息要等历史追平才发送。`codex exec` 从已有会话恢复或分叉时继承保存的审批策略和审查方。这适合拿一次可复现的断线演练核对：先确认草稿还在，再确认重连后它排在已补回的回复之后。若应用本身会在断线时执行一次外部写入，写入是否重复仍要从目标系统的收据核验。 [仓库](https://github.com/openai/codex) · [正式发布](https://github.com/openai/codex/releases/tag/rust-v0.174.0) · [固定版 Cargo 清单](https://raw.githubusercontent.com/openai/codex/rust-v0.174.0/codex-rs/Cargo.toml)

### OpenUI｜让模型从允许的组件里流式组装界面

这个 MIT 仓库使用 TypeScript 和 pnpm，提供 React、Vue、Svelte 与 Angular 的运行时。从应用批准的组件库生成模型指令，模型输出 OpenUI Lang，渲染器一边收一边组装表单、图表和布局。若内部工具每次都只显示固定的三个字段，手写模板更容易验收。需要一套组件应对不同报表时，则可以拿半截输出测试页面会显示什么，以及动作回调是否仍走现有鉴权。12 月 5 日 04:34 发布的是 DevTools `0.3.2`，其中 Inspect 默认不再因错误自动打开。 [仓库](https://github.com/thesysdev/openui) · [组件与流式说明](https://raw.githubusercontent.com/thesysdev/openui/main/README.md) · [固定版清单](https://raw.githubusercontent.com/thesysdev/openui/a659d61b5ce0c1d525113560c5cac6bc7693c29d/package.json) · [DevTools 发布](https://github.com/thesysdev/openui/releases/tag/%40openuidev/devtools%400.3.2)

## 📊 9. A. 今日主线｜恢复操作要知道原来的状态已经走到哪

Codex 在补完历史之后才发送排队消息，OpenWorker 用当前版本判断一条记忆能否接受旧读者的修改。这两个边界可以用同一种排查顺序验证：把工作停在读与写之间，让另一端先推进状态，再恢复原来的工作。云端补读处理的是事件顺序，记忆版本处理的是并发冲突，外部系统执行过的操作则需要自己的业务标识和收据。只检查重连后的界面有回复，容易漏掉其中两个环节。 [Codex 恢复说明](https://github.com/openai/codex/releases/tag/rust-v0.174.0) · [OpenWorker 并发操作](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)

## 📈 10. B. 趋势判断与前期复盘

12 月 4 日写过：「当审批跨过一个权限变更，运行 ID 仍找得到检查点，先前可见的客户事实却可能已经收回。」维持原判断。Codex 的发布说明提供了恢复后沿用会话审批策略的例子，OpenWorker 指南则要求对每次行动应用当前的审批规则，即使已保存的记忆提到之前有人批准过。下次用同一条会话复测：等待期间撤掉用户对一项资料的读取权，恢复后分别查历史显示、当前记忆查询与工具调用的权限。 [12 月 4 日原文](https://cuizhennan.github.io/github-daily/2026-12-04/) · [Codex 发布](https://github.com/openai/codex/releases/tag/rust-v0.174.0) · [OpenWorker 审批规则](https://raw.githubusercontent.com/andrewyng/openworker/83dc779b6e6f36316b4886a7ba460b687d5ae183/skills/openworker-harness-builder/references/memory.md)

## ✍️ 11. C. 阿墨点评

今天最好玩的是 Wax 的七个字节。大多数应用写到加法，谁也不必关心编译出的指令长什么样。维护一大摞手写运行库时，七个字节恰好是一条可以核对的承诺。换更顺手的写法，可以从这种很小的往返例子开始。 [Wax 加法示例](https://tarides.com/blog/2026-11-26-wax/)

## 本期行动

- 做第 6 栏的并发记忆练习，留一份过期更新、过期删除和最终查询结果的对照记录。
- 读 DR Tulu 2 图 4，在自己的检索评测里标明训练题、训练索引和上线测试文档分别来自哪里。 [图 4](https://arxiv.org/html/2612.02821v1#S6.F4)

## 来源与口径

12 月 5 日 HF 日期接口返回 HTTP 400，采用已取得的 12 月 4 日批次。论文数字是作者报告，项目解读来自发布说明、文档、依赖与源码清单。

<details>
<summary>展开采样与阅读深度</summary>

- HN 查官方热榜和新帖，正文三条逐项核对 item 时间、原文与讨论。GitHub 用截后日榜发现项目，再核独立版本或提交。 [HN 热榜](https://hacker-news.firebaseio.com/v0/topstories.json) · [HN 新帖](https://hacker-news.firebaseio.com/v0/newstories.json) · [GitHub 日榜](https://github.com/trending?since=daily)
- HF 批次接口取得 50 项。研究路线核两篇方法与评测设计，DR Tulu 2 阅读固定 v1 的构造方法、图 4 和表 1。 [HF 批次](https://huggingface.co/api/daily_papers?date=2026-12-04) · [DR Tulu 2 全文](https://arxiv.org/html/2612.02821v1)
- X「为你推荐」及两组 Latest 每路取两批，分路去重得到 11、12、18 帖，入窗分别为 11、11、17 帖。定向主题为 DR Tulu 2、OpenWorker 与 Codex 0.174，轮换主题为 Agent Memory、形式验证和 Agent 运行框架。共享提取器在这三路未命中广告、疑似推广及视频/GIF 标记。人工略过导购、低信息转载、预览与媒体结构待确认候选。一条入选，回读主帖并用公开嵌入确认四张静态图片及 UTC 时间。 [Omarchy 原帖](https://x.com/omarchy/status/2128966822774890891) · [公开嵌入](https://cdn.syndication.twimg.com/tweet-result?id=2128966822774890891&token=0)
- 官方生态限于 Spring 发布和工程博客、Kubernetes 与 CNCF 官方博客、以太坊基金会及 Geth 发布。 [Spring](https://spring.io/blog) · [Kubernetes](https://kubernetes.io/blog/) · [CNCF](https://www.cncf.io/blog/) · [以太坊基金会](https://blog.ethereum.org/)

</details>
