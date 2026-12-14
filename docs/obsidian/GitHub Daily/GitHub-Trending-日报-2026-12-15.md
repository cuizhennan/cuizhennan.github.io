---
title: "GitHub Trending 日报｜2026-12-15：余额不足，Agent 为什么还在查付款请求？"
report_date: 2026-12-15
timezone: Asia/Hong_Kong
window_start: "2026-12-14 07:00:00 +08:00"
window_end: "2026-12-15 07:00:00 +08:00"
collected_at: "2026-12-15 07:01–07:04 +08:00"
previous_report: GitHub-Trending-日报-2026-12-14.md
comparison_reports: [GitHub-Trending-日报-2026-12-14.md, GitHub-Trending-日报-2026-12-13.md, GitHub-Trending-日报-2026-12-09.md]
tags: [github-daily, tech-intelligence, ai-agent]
status: archived
---

# GitHub Trending 日报｜2026-12-15：余额不足，Agent 为什么还在查付款请求？

沙箱已经报了余额不足，助手还在一遍遍查付款请求。AnyTool-Agent 的作者给模型加了重复调用惩罚，训练结束时无效循环率确实降了。可翻到附录，四次都没做成的 38 道题里，仍有 33 道卡在查询循环。下一笔工程时间，我会花在给重试找理由上。再查一遍，究竟有哪个事实可能变了？

**先读这些**

- [AnyTool-Agent 的失败分析](https://arxiv.org/html/2612.12533v1#A3.SS4.p1)　把剩下的错题和总体分数放在一起看，能读出两种截然不同的优先级。
- [OpenAI 的 CI 检查脚本](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/scripts/inspect_pr_checks.py)　整次运行的日志还没生成，手里有作业编号就能换个入口查。这个例子藏在一个已弃用的仓库里。
- [Skydive 的两只秒表](https://openai.com/index/meet-skydive/)　看见目标到点下去，和打开软件到交活，提速倍数差了好几倍。

> **口径**　香港时间 12 月 14 日 07:00 至 15 日 07:00，右端不含。榜单在截稿后采样，旧论文与文章按原日期标注。
>
> **前情**　[9 日](https://cuizhennan.github.io/github-daily/2026-12-09/)追查规则版本，[13 日](https://cuizhennan.github.io/github-daily/2026-12-13/)看执行条件是否齐全，[14 日](https://cuizhennan.github.io/github-daily/2026-12-14/)讨论压缩历史时该留下哪一步。今天接着看失败之后要留下什么。

## 📰 1. 今日 Hacker News 精选

两条窗口内的新帖都在谈操作电脑的速度。一家减少模型等工具的轮数，一家缩短看见目标后动鼠标的时间。第三篇来自一位被麦克风图标吓得出门散步的设计师，恰好解释了为什么有人愿意让鼠标慢一点。

### Skydive 把桌面任务从约 11 分钟缩到约 2 分钟

**[OpenAI 发布说明](https://openai.com/index/meet-skydive/) · [HN 讨论](https://news.ycombinator.com/item?id=50895017)**

OpenAI 在 macOS 版 ChatGPT 中推出 Skydive，首批覆盖全球 Business Premium 用户和欧洲经济区、英国、瑞士以外的 Pro 用户。语音指令还没说完，它就可能开始做第一步。用户能调慢鼠标，连续按两次 Esc 退出。

厂商拿同一模型 GPT‑6.1 Terra 在原有电脑操作功能的 Fast 档做对照。从看到新信息到据此点击，Skydive 默认档和最快档分别快 17 倍和 26 倍。换到 OSWorld 2.1 整项任务，准确率相近，用时从约 11 分钟降到约 2 分钟。网页加载和应用渲染仍然得等。给桌面自动化做选型，我会先用平时最慢的那张报表计时，再决定是否多花额度开最快档。

- **DeepSeek 换了模型，调用名没换。** 12 月 14 日，`deepseek-flash` 已指向 V4.1-Flash-1214，价格和调用方式不变。官方称与 1017 版输出长度相近，并行调用减少了等待轮数。[irthomasthomas 的分数对照](https://news.ycombinator.com/item?id=50889227)把多家 OSWorld 成绩列到一起。读这列之前得补上官方脚注，DeepSeek 的 83.3 来自 82 题无网子集。已有回归报告应记下模型日期和题集，再比较前后变化。[官方更新](https://api-docs.deepseek.com/zh-cn/updates/) · [HN 讨论](https://news.ycombinator.com/item?id=50889013)
- **蓝色麦克风亮了，软件在录音吗？** Ethan Marcotte 在 12 月 7 日的文章里写到，设计时弹窗打断工作，他一度担心录音去了哪里。回来点一下图标，macOS 才弹出首次授权请求。这个小误会值得拿来评审界面，试着让第一次见到按钮的人分辨「可以开始」和「正在进行」。文章于 15 日 02:15 登上 HN 的投稿时间线。[作者原文](https://ethanmarcotte.com/wrote/no-home/) · [HN 讨论](https://news.ycombinator.com/item?id=50894248)

## 🤗 2. HuggingFace 主题推荐｜深度拆解

[12 月 14 日批次](https://huggingface.co/papers/date/2026-12-14)里有两条路，都想让模型知道这一步做下去会怎样。分界在于训练时手里有没有一个能复位的环境。

- **动手前先预演。** [CoWISE](https://arxiv.org/html/2612.18226v1)（12 月 11 日首发）让共享同一骨干模型的两个角色配合。世界模型用文字或代码预测后果，执行者据此保留或改写动作。最终任务成败反过来筛选表达方式，预测下一屏时便有理由略去无关细节。
- **动手后按执行记录分功劳。** [AnyTool-Agent](https://arxiv.org/html/2612.12533v1)（12 月 8 日首发）从 API 规格和沙箱里已有的实体出题，在干净环境重放关键调用，留下可验证的参考序列。训练时就能对照这条序列，区分查规格、读数据和写入。

有可重置的订单测试库，我会先试后者，换一条同样能完成订单的合法路径，看评分会不会吃亏。如果主要难点是从满屏信息里挑出影响下一步的几行，CoWISE 更值得读。评估时还要算上每步预演和改写的调用成本。

## 📡 3. X、RSS 与作者长文

推荐流与两组 Latest 搜索合计去重 26 帖，选读一条近七日的工程记录。窗口内的编码助手搜索里有离线回放项目介绍，原帖没展示可核的回放过程，本期略过。

### 最近发现｜命令安静地退出，助手又提交了一遍

**[Rayn 原帖 · 12 月 12 日 02:48](https://x.com/riyanzx04/status/2131461165423403093)**

Rayn 说自己看到助手跑了 14 次 `git commit`，他把原因归到标准输出为空。帖子没给退出码、调用参数和仓库记录，能确认的是作者描述了 14 次尝试，实际产生了几个提交仍未知。

我会让命令工具把退出码、标准输出和错误输出分开返回。若连接恰好在提交后断开，再读一次 `HEAD` 并核对改动，比把上一条写命令重新送进去更能回答「刚才做成了吗」。

## ☕ 4. Java / Spring 与云原生

### Java / Spring

Spring Boot 最新正式发布入口仍指向 [4.2.0](https://github.com/spring-projects/spring-boot/releases/tag/v4.2.0)（香港时间 11 月 20 日）。本窗口未从该入口核到新的迁移动作。

### 云原生

Kubernetes 最新正式发布入口为 [v1.37.4](https://github.com/kubernetes/kubernetes/releases/tag/v1.37.4)（12 月 9 日），本期没有据此调整集群升级建议。

## 🌐 5. Web3 / 去中心化 Infra

以太坊执行客户端 Geth 的最新正式发布仍为 [v1.17.11](https://github.com/ethereum/go-ethereum/releases/tag/v1.17.11)（12 月 3 日）。本次仅核对客户端发布，未据此推断其他客户端或主网激活进度。

## 🎯 6. 今日 AI 学习知识点

### 组相对优势｜全班都交白卷，哪一步能得分？

同一道题让助手跑四次，成功记 1，失败记 0。按[论文采用的减均值算法](https://arxiv.org/html/2612.12533v1)，若成绩是 `1、0、0、0`，均值为 0.25，第一条轨迹的优势是 0.75，另外三条各为 −0.25。这个数告诉训练程序，哪次尝试比同组平均表现好。

把第一条也改成失败，四个优势就都归零。即使其中一次已经找对账户，只差最后确认，给零乘上再大的权重依旧是零。这解释了作者为什么还要先合成能跑通的示范。

> **动手练习**　把四次成绩改成 `1、1、0、0`，算出每条优势。再把两次成功中的一次改为走另一条合法 API 路径。你的答案应该仍是两个 0.5、两个 −0.5。哪条路径更像参考答案，需要另一份证据。

## 📚 7. 关联 Paper 推荐

### AnyTool-Agent｜四次都失败的 38 道题，33 道困在查询里

**[论文正文](https://arxiv.org/html/2612.12533v1) · [表 4 消融](https://arxiv.org/html/2612.12533v1#S3.T4) · [表 6 循环率](https://arxiv.org/html/2612.12533v1#S3.T6) · [附录错题](https://arxiv.org/html/2612.12533v1#A3.SS4.p1)**

作者的 EGPO 给同一条轨迹里的动作分配不同权重。第一次命中参考写接口得 1 分，读接口得 0.8 分。再次命中时，参数改了、观察也有实质变化，才按原分的八成计；连续至少三次调用同一 API 还有单独的 −2 项。这些信号先合并，再裁剪、居中，最后调整训练权重。[表 8 评分细则](https://arxiv.org/html/2612.12533v1#A1.T8)

**关键实验**　看 AppWorld 的 168 道 test-normal 任务，固定 Qwen3-4B 和同一监督微调起点。每题试四次，avg@4 看平均成功率，best@4 看至少成功一次的题目占比。

| 逐步加入的训练信号 | avg@4 | best@4 |
| --- | ---: | ---: |
| 基础 GRPO | 49.7% | 70.8% |
| 加上固定相加的动作评分 | 50.1% | 72.0% |
| 再给组内稀少的命中加权 | 51.9% | 73.2% |
| 改用乘法调整权重 | 55.2% | 77.4% |

我最想保留的是反过来拆掉一项的结果。去掉 API 命中奖励，平均成功率只掉 0.4 个百分点，至少做成一次的覆盖率却掉了 4.8 个百分点。允许多次试跑、还能自动验收的沙箱，更有理由花时间维护参考调用。只能执行一次的真实写入，要另测首次成功率。

**还剩什么错？** 训练末的无效循环率从基础组的 10.2% 降到完整方案的 6.4%。单看完整方案四次都失败的 38 题，作者归类为 33 次查询循环、3 次编造接口、2 次状态推断错误。前者衡量整体循环情况，后者只看最难的一组题。两组数字可以同时成立，也无法单独分离出那条 −2 惩罚的贡献。

> **编辑判断**　余额不足后反复查付款请求，暴露的是下一步选错了查询对象。把「连续三次」照搬成线上熔断规则，还会截断正常翻页。建议测试集里同时放进查三页账单和原地重查同一页，分别计漏查和空转。

## 🔥 8. 今日精选仓库

[GitHub Trending 日榜](https://github.com/trending?since=daily)里有个反差，榜上能找到的示例仓库，维护者已经在首页劝人去别处了。

### openai/skills｜一条失败的检查，有几种拿不到日志的原因？

**[仓库及弃用说明](https://github.com/openai/skills) · [gh-fix-ci 使用说明](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/SKILL.md) · [Python 实现](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/scripts/inspect_pr_checks.py) · [当前插件示例](https://github.com/openai/plugins)**

给 `inspect_pr_checks.py` 一个 PR 编号，它用已授权的 GitHub CLI 查失败检查，提取日志片段，还能返回 JSON。最值得读的是 `fetch_check_log`。它先按 run ID 取整次运行的日志。只有错误提示日志尚未准备好、手里又有 job ID 时，才改查单个作业。一个作业已经结束，同一流程里的其他作业可能还在跑。

作业日志也在等待，就返回 `log_pending`。取日志出错则留下 `log_unavailable` 和错误。外部 CI 另列 `external`，把详情链接交给人。调用方据此决定稍后再查、处理访问问题，还是打开外部系统。一个空字符串装不下这些区别。

> **编辑判断**　适合借来设计 CI 助手的返回值。新接入按维护者指引看插件仓库。这里核到的 [Apache-2.0 许可](https://raw.githubusercontent.com/openai/skills/main/skills/.curated/gh-fix-ci/LICENSE.txt)只对应这个技能目录，使用还要准备能读工作流的凭据。

### Genymobile/scrcpy｜拖到录屏中段，解码器去哪找配置？

**[仓库](https://github.com/Genymobile/scrcpy) · [v5.1 发布说明](https://github.com/Genymobile/scrcpy/releases/tag/v5.1) · [解复用源码](https://github.com/Genymobile/scrcpy/blob/v5.1/app/src/demuxer.c)**

这款 Apache-2.0 工具能通过 USB 或网络把 Android 画面送到电脑上，支持控制和录制。12 月 12 日发布的 v5.1 有个值得录制测试证据的人留意的修复。桌面端 C 代码通过 FFmpeg 处理数据包，对 H.264 和 H.265 流，把最近收到的编解码配置放到每个关键帧前面。

从头播放时，解码器有机会先拿到配置。拖动进度条直接跳进后半段，就得从新位置开始解码。多带几份配置占一点空间，换来从关键帧重新起播的便利。可以拿同一段录屏分别试顺播和随机跳转，尤其检查旋转屏幕后的位置。只用实时投屏的读者，这条修复对升级优先级影响很小。

## 📊 9. A. 今日主线

**让助手在重试前说清，下一次调用有机会多知道什么。** [CI 脚本](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/scripts/inspect_pr_checks.py)给了一个具体答案，整次运行还没结束，单个作业却可能已经有日志。[付款请求案例](https://arxiv.org/html/2612.12533v1#A3.SS4.p1)刚好相反，同一张请求单很难解释账户余额为何不足。

还有一种合理的原样重试。服务明确说稍后生成，时间本身就可能改变结果。此时可以等到约定时间再查，并给等待设上限。评审重试逻辑时，我会要求作者把这个变化条件写进测试用例。

## 📈 10. B. 趋势判断与前期复盘

### 细化｜压缩历史时，失败也算进度

[昨天的联系人案例](https://cuizhennan.github.io/github-daily/2026-12-14/)提醒我们保留指令里推不出来的已发记录。今天的[错题分析](https://arxiv.org/html/2612.12533v1#A3.SS4.p1)提示还要保留最近一次失败的对象和原因。摘要只写「付款未完成」，接手者甚至无从区分缺余额和没收到响应。

论文没有测历史压缩。下一轮可以固定同一份沙箱快照，分别给出「未完成」和「账户余额不足，付款被拒」两种摘要，记录恢复后的第一次调用。若两组都继续查付款请求，就该优先检查动作选择逻辑。

## ✍️ 11. C. 阿墨点评

我喜欢 [Marcotte 那篇文章](https://ethanmarcotte.com/wrote/no-home/)里的一个动作。他得按一下那个看起来正在录音的按钮，才能证明它还没开始录音。这个验证方法多少需要一点勇气。

软件常把状态藏在下一次点击后面。人可以合上电脑出去散散步。轮到助手，产品经理大概会在第二天的报表里看见一项很漂亮的数字，按钮点击量涨了。

## 来源与口径

论文数字来自作者实验，项目沿文档和源码检查，未运行模型、CI 或录屏测试。X 个案缺执行日志。

<details>
<summary>展开采集快照与筛选记录</summary>

- 香港时间 07:01–07:04 采集。HN 从 topstories 前 22 项读取 item，选文投稿时间分别为 15 日 03:02、14 日 20:40、15 日 02:15。评论仅引用实际读到的分数对照。热榜次序随采样变化。
- HF 检查 12 月 14 日批次，按 [CoWISE](https://arxiv.org/abs/2612.18226) 和 [AnyTool-Agent](https://arxiv.org/abs/2612.12533) 的 v1 提交记录核时。前者读方法概述，后者核对正文、消融、附录评分及失败分类。
- X 推荐流去重 8 条。Latest 主线用 `("CoWISE" OR "AnyTool-Agent" OR "tool feedback") agent since:2026-12-09`，9 条中选 1 条旧帖。工程组用 `"coding agent" (checkpoint OR rollback OR regression) since:2026-12-13`，9 条未选。按主帖时间换算。DOM 明确广告、疑似推广组件、视频或 GIF 标记各 0，另剔除推荐流中 3 条优惠导购。空正文、预览和归属不明项未选，未检出标记不能证明无推广。未另采 RSS。
- GitHub 日榜只作发现，核对 README、技能目录、发布说明和实现。Spring Boot、Kubernetes、Geth 检查各仓库最新正式发布入口。日期只有日粒度的文章保留原站日期。

</details>
