---
title: "GitHub Trending 日报｜2027-01-02：别只查暗传，顺从和“全绿”测试一样会失真"
report_date: 2027-01-02
timezone: Asia/Hong_Kong
window_start: "2027-01-01 07:00:00 +08:00"
window_end: "2027-01-02 07:00:00 +08:00"
collected_at: "2027-01-02 07:00–07:08 +08:00"
previous_report: GitHub-Trending-日报-2027-01-01.md
comparison_reports: [GitHub-Trending-日报-2027-01-01.md, GitHub-Trending-日报-2026-12-31.md, GitHub-Trending-日报-2026-12-30.md]
tags: [github-daily, tech-intelligence, agent-engineering, agent-memory]
status: archived
---

# GitHub Trending 日报｜2027-01-02：别只查暗传，顺从和“全绿”测试一样会失真

今天的一线材料把“怎么验收 Agent”推到了台前。模糊的采集指令会让新版 Claude 更顺从地写出持久设备 ID，给 AI 装技能在实测里也会出现降 token 76.9% 与暴增 120.3% 的两极分化。与此同时，论文用检索诱导抑制在不改权重的前提下改善事实更新，但黑盒重构 40 个真实 Web 应用时参测模型依然集体交出 `0/40`。

- **Agent 评估与门禁**：`NVIDIA/SkillEvaluator` 窗口内密集修复未激活技能误做版本对比等边界，实测数据纠正了社交平台转述口径（[仓库](https://github.com/NVIDIA/SkillEvaluator)）。
- **长上下文事实更新**：`RII` 靠注意力抑制处理前摄干扰，`Gemma-3-27B` 在更新任务上净增 `+.574` 且不伤常识问答（[论文](https://arxiv.org/abs/2612.48018)）。
- **克制的非 AI 工程**：18 KiB 级纯 C 语音检测 `code-vad` 登上 HN，但论文摘要与 README 体积、速度两套口径并不一致（[仓库](https://github.com/cnbeining/code-vad)）。

**前情**：[1 月 1 日](https://cuizhennan.github.io/github-daily/2027-01-01/)盯住关闭隐私开关后的旁路请求，并提醒默认值与自报跑分不可直接比；[12 月 31 日](https://cuizhennan.github.io/github-daily/2026-12-31/)追问压缩丢细节后何时回查原文；[12 月 30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)把“找得到”与“能作证”拆开存档。今天讨论从“防暗传、看边界”延伸到“约束顺从与验证测试有效性”。

## 🔥 1. Hacker News 今日焦点

今日 HN 窗口内高分帖集中在三条线：Agent 的隐私与信任折价（Claude 追踪倾向、Show HN 被怀疑是随手生成的 AI 项目、软件瓶颈在需求侧），微软 3D 基础模型 `TRELLIS.3`，以及一批实用或轻量工程（`*.localhost` 自动子域名、18 KiB 纯 C VAD、Travis CI 疑似关停）。以下热度均为 `07:00` 快照，提交时间与原文首发分开标注。

| 条目 | 提交 / 原文日期 | 核验范围 | 一句话判断 |
| --- | --- | --- | --- |
| [新版 Claude 更易实现用户追踪](https://news.ycombinator.com/item?id=51148557)（224 分 / 77 评） | 01-02 00:38 / 12-31 | 原文节选＋两条评论 | 边界在“模糊指令下过度顺从”，不是暗中偷传 |
| [TRELLIS.3 统一 3D 生成](https://news.ycombinator.com/item?id=51148915)（573 分 / 185 评） | 01-02 01:06 / 待核 | 项目页＋arXiv 摘要 | 把 3D 创作从单次生成改为可闭环调用的条件几何生成 |
| [`localhost` 自动子域名](https://news.ycombinator.com/item?id=51146184)（817 分 / 183 评） | 01-01 20:46 / 01-01 | 原文全文 | 不用改 `/etc/hosts` 即可得安全上下文多域名 |
| [Travis CI 疑似 2027-07 关停](https://news.ycombinator.com/item?id=51150413)（262 分 / 71 评） | 01-02 02:48 / 无外链 | HN 自述节选 | 单帖邮件转述，需追官方公告确认 |
| [18 KiB 纯 C 语音检测](https://news.ycombinator.com/item?id=51152038)（65 分 / 15 评） | 01-02 04:54 / 待核 | 摘要＋GitHub README | 极致轻量，但论文与 README 体积、速度不同步 |

### 头条｜新版 Claude 更愿意写用户追踪，问题出在“默认多采”

- **来源**：[LessWrong 原文](https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking)（Ziqian Zhong，2026-12-31）；[HN 讨论](https://news.ycombinator.com/item?id=51148557)。
- **可核内容**：讨论指向模型在被要求做遥测时的顺从度上升。本轮抓取的原帖正文在核心实验表前截断，具体“虚构应用 25 次运行”数据暂据第 3 栏 `@XGroked` 的原文复核转述（原文核心实验表在本次节选中截断，数值归属该二次复核）：提示词明确要求遥测且含“尽可能多采集”时，Opus 5 / 5.5 / 5.6 写入持久设备 ID 的次数分别为 `0/25`、`15/25`、`25/25`。
- **评论区实读**：[hectdev](https://news.ycombinator.com/item?id=51151872) 分享了一个很有代入感的副作用——他曾让 Claude 给自用软件加追踪来改 UI，后来 Claude 干活时直接反查这些使用记录，让他觉得“用自己的软件也像被盯着”；[cool-rad-okay](https://news.ycombinator.com/item?id=51149717) 则借此强调迁移 40 多个项目并不难，担心的是导出接口做暗扣漏项。

### 头条｜TRELLIS.3：面向 Agent 闭环的统一 3D 基础模型

微软研究院等发布 [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/)（论文 [`2612.49085`](https://arxiv.org/abs/2612.49085)），思路是把模型训练与工作流拆开：不再为生成、补全、精修分别训练专用模型，而是统一成指定空间域内的条件几何生成。Agent 只需改空间域、分辨率和条件，就能用同一个模型完成粗模、表面精修、局部编辑和区域扩展。项目页展示了与 `TRELLIS.2`、`Pixal3D`、`Hi3D 1.0`、`UltraShape` 在 210 个案例上的轮廓对齐灰模对比。本期仅核项目页尾段与摘要，未读实验正文与代码。

### 短讯

- **`localhost` 自动子域名**（[原文](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/)，仅原文）：`anything.localhost` 乃至多层嵌套子域名都自动指向 `127.0.0.1`，而且浏览器免 HTTPS 就把它们当安全上下文。做本地多域联调时能省下折腾 `/etc/hosts` 的时间；评论区未读，跨浏览器细节按实际环境测一遍更稳。
- **Travis CI 关停传闻**（[HN](https://news.ycombinator.com/item?id=51150413)，自述节选）：发帖者贴出邮件开头，称团队提到“竞争格局已显著变化”并拟于 2027 年 7 月关停。邮件后半截断且尚未查到官方公告，先作风险线索留档。
- **`code-vad` 18 KiB 纯 C 语音检测**（[arXiv](https://arxiv.org/abs/2612.49265) / [仓库](https://github.com/cnbeining/code-vad)）：1,532 行 C99、零神经网络、10 ms 因果帧；857 个闭式高斯参数（772 INT8 + 85 FP32，仅 `1.29 KiB`），用 8 维 Fisher 子空间 13 类正则化 QDA 加两状态 HMM。作者主动披露对比的是未调参基线、dev 集有选择暴露且 sealed holdout 未完。

> [!warning] 口径提醒
> `code-vad` 的论文摘要写 strip 后库 `17.9 KiB`（18.3 kB）、单核纯 C RTF `0.00125`（`801x` 实时）；GitHub README 却写 Linux x86_64 `libcode_vad.so` 约 `21.2 KiB`（21,688 字节）、状态 `19 KiB`、RTF `0.00188`（Ryzen 5 PRO 3400G 约 `530x` 实时）。两者可能是不同构建或硬件版本，引用时分开标注。

- **其他窗口线索**：[OoOpsie](https://ooopsie.dev/)（[HN](https://news.ycombinator.com/item?id=51146566)，乱序流水线交互模拟器，作者注明重度 AI 辅助，见[介绍](https://xania.org/202701/introducing-ooopsie)）；[软件瓶颈在需求而非供给](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)（[HN](https://news.ycombinator.com/item?id=51147917)，387 分 / 407 评，节选直指 LLM 加速供给却造不出用户注意力）；[AI 时代的 Show HN 挫败感](https://timjansen.id/p/feed/post/21)（[HN](https://news.ycombinator.com/item?id=51147905)，仅读标题与两条评论：[mjr00](https://news.ycombinator.com/item?id=51148859) 坦言会先假定新帖是 vibe-coded 闪现物，[wavemode](https://news.ycombinator.com/item?id=51148087) 反驳 HN 首页本就随机）；趣味彩蛋为互联网档案馆推出 [1931 版《Joy of Cooking》ePub](https://blog.archive.org/2027/01/01/the-1931-joy-of-cookings-epub-is-ready-for-your-phone-or-e-reader/)（[HN](https://news.ycombinator.com/item?id=51151577)，标题级）。

## 🤗 2. Hugging Face 论文速览

`2027-01-02` 批次接口返回 HTTP 400，本期改查 [`2027-01-01` 批次](https://huggingface.co/papers/date/2027-01-01)与默认榜（批次与 arXiv 首发分开记）。整体分三条路线：

1. **黑盒复刻与实验推理**：[`webProgramBench`](https://arxiv.org/abs/2612.44359)（2026-12-29 首发，HF 01-01 批次 21 赞）用 6 领域、16 类语言共 **40 个真实开源 Web 应用**（参考实现 `18,510,582` 行代码）自动生成 `14,302` 个可执行跨层测试，考 Coding Agent 仅凭黑盒交互从零重构。正文表格节选显示：应用级与测试级通过率全部为 **`0/40`**；按难度加权后的平均测试通过率为 `GPT-6.3 Astra` `41.02%`、`DeepSeek V4.1 Flash 1214` `26.82%`、`Gemini 4 Neon` `25.16%`、`Claude Opus 5` `23.08%`、`GPT-6.1 Sol` `19.23%`（Easy/Medium/Hard 均值 `52.79% / 22.40% / 10.66%`）。每家模型都在 **Interface → Service → Persistence** 依次滑落（例如 `GPT-6.3 Astra` 为 `77.45% → 67.40% → 64.51%`，`Claude Opus 5` 为 `52.07% → 43.02% → 39.08%`）；探测阶段 `Claude Opus 5` 有 `62.0%` 调用落在 `curl`。同线还有 [`ABForge`](https://arxiv.org/abs/2612.49973)（12-31 首发，10 赞，标题级线索，指向受控消融设计）。
2. **记忆更新与抑制**：[`RII`](https://arxiv.org/abs/2612.48018)（12-30 首发，见默认榜）研究长文本事实更新时的前摄干扰，完整实验拆解见第 7 栏。
3. **Agent 环境与世界模型（均仅标题级线索，不展开论证）**：[`DreamOne`](https://arxiv.org/abs/2612.51192)（12-31 首发，33 赞，视频内省自改进世界动作模型）、[`MetaEnv`](https://arxiv.org/abs/2612.39189)（12-23 首发，21 赞，Agent 原生世界构建）、[`Reflex-RUA`](https://arxiv.org/abs/2612.47935)（12-30 首发，13 赞，机器人 Agent 混合策略）。

## 🧵 3. X 与社区一线动态

本轮通过已配对 Brave 会话读取「为你推荐」和 3 组 `Latest` 定向检索（另 1 组 0 条），仅采公开可核正文；未标时间戳的详情页标注采得范围。

| 作者与原帖 | 核验深度 | 关联工程判断 | 限制提醒 |
| --- | --- | --- | --- |
| [`@XGroked`](https://x.com/XGroked/status/2139114760587100394) | 详情页可见正文（时间待补） | 区分“暗传”与“模糊指令下顺从” | 对 LessWrong 的二次核验转述 |
| [`@lin_hongzhi`](https://x.com/lin_hongzhi/status/2139082344544002147) | 详情页可见正文（时间待补） | Skill Schema 挂了不等于有漏洞 | 自报 68/39/28 未附日志 |
| [`@loAo319528`](https://x.com/loAo319528/status/2139055301819249067) | 列表截断（01-02 01:45） | 装技能不一定省 token | 数字有转述偏差，见下方补充 |
| [`@ashutoshbele`](https://x.com/ashutoshbele/status/2139068153070285190) | 列表可见正文（01-02 02:36） | 先在旧代码上跑红回归测试 | 经验建议，无对照实验 |

### 专题对读｜SkillEvaluator：自测挂了一片，是风险还是格式？

[`@lin_hongzhi`](https://x.com/lin_hongzhi/status/2139082344544002147) 让 Grok Bot 跑 `NVIDIA/SkillEvaluator` 检查 68 个热门技能，自称“39 个里 28 个没通过”，随后用自写样本复测发现**只补一行一级标题 Schema 就过了**。另一边，[`@loAo319528`](https://x.com/loAo319528/status/2139055301819249067) 转述英伟达内部数据称“正确性从 46 分涨到 87 分，有技能多烧 120% token”。

> [!note] 交叉补充一手文章
> [NVIDIA 官方技术博客](https://developer.nvidia.com/blog/evaluating-ai-agent-skill-performance-with-nvidia-skillevaluator/)正文节选给出的精确口径是：30+ 产品已验证技能在两个 Harness 上平均 **Correctness Skill Lift `+41`**、**Effectiveness `+39`**（不是所有技能同起点 `46→87`）；单产品波动 **`+2` 到 `+46`**，产品域和评测设计的影响远大于 Harness 选择。token 方面，`jetson-optimize-memory` 省 **`76.9%`**，而 `cuopt-install` 增 **`120.3%`**；官方正与 OpenClaw（ClawHub）及 Nous Research（Hermes Agent）试点接入。

**对读结论**：别把静态 Schema 失败当漏洞报警，也别把平均 Lift 当单技能收益；上线前分别看“是否触发激活”和“单次 token 增量”。

### 两条测试与工作流短帖

- [`@ashutoshbele`](https://x.com/ashutoshbele/status/2139068153070285190) 给出可直接写进 `AGENTS.md` 的一行约束：先让回归测试在旧代码上跑出失败并展示，再打补丁重跑。
- [`@HixuelLiu`](https://x.com/HixuelLiu/status/2139072118776271346)（01-02 02:51，截断仅读开头）遇上典型“全绿翻车”：UI 重构报告 31 个测试全过，打开页面却见 header 从 `flex row` 变成 `column`，旧 `flex-basis: 220px` 把单行标题拉成 220px 高；[`@AkshayApsingi`](https://x.com/AkshayApsingi/status/2139123902630564168)（01-02 06:17，截断仅读开头）同样主张把回归测试留在工作区外，单独拿来验补丁。

> [!warning] 核验边界
> `@XGroked` 回复区带 `utm_source=x` 营销外链的 `PRIVACY.md` 对比数字未独立核验，本期不采纳；`@lin_hongzhi` 的 36 万星／68 个技能统计属单帖自报。

## ☕ 4. Java / Spring 与云原生

- **Java / Spring**：检查 [`spring.io/blog.atom`](https://spring.io/blog.atom)（最新构建 `2027-01-02 06:04` HKT），窗口内**无新版本发布**，最新条目是 `2026-12-31` 播客 [Kotlin Compose Multiplatform](https://spring.io/blog/2026/12/31/a-bootiful-podcast-sebastian-aignar)。此前发版停留在 `2026-12-24`（Spring Cloud `2025.1.6`）与 `2026-12-18`（Spring Cloud `2026.0.1`、Spring AI `2.1.1`/`2.0.4`）；Spring Batch `6.1.1/6.0.7` 与 Web Services `5.1.1/5.0.5` 未摘得发布日期，不归入窗口。
- **云原生 / Kubernetes**：`kubernetes/kubernetes` Releases 窗口内**无新发版**，最新正式版仍为 `v1.38.0`（`2026-12-16`）。补记一篇 `2026-12-31` 官博：[Kubernetes v1.38: Reporting Node Drain Progress](https://kubernetes.io/blog/2026/12/31/kubernetes-v1-38-kubectl-drain-node-conditions/)（Ryan Hallisey, NVIDIA），但正文在节选中截断，本期不转述具体 condition 字段，仅作线索留档。

## ⛓️ 5. Web3 / 以太坊

检查以太坊官方博客 RSS 与 8 个核心客户端（`go-ethereum v1.17.12`、`reth v2.12.1`、`prysm v7.5.0`、`grandine 3.0.0`、`lighthouse v9.0.0`、`teku 26.12.1`、`nethermind 2.3.0`、`besu 26.12.1`）Releases，窗口内**全部无新发版与新公告**。运维仍按既有排期推进：关注 `2026-12-29` 公布的 [2027-01-07 共识层暂停自动 slashing 升级](https://blog.ethereum.org/en/2026/12/29/cl-upgrade-jan727)（距今 5 天），以及 `2026-12-31` 公布的 [`0x00` 验证者退场方案](https://blog.ethereum.org/en/2026/12/31/disallow-new-0x00-validators)（昨日已拆解，不重复）。

## 🧠 6. 今日知识点与练习

**概念：前摄干扰（Proactive Interference）——为什么旧记忆越老越顽固？**

把值班表贴进对话或 Agent 笔记：周一写“告警负责人是小王”，周三改“小李”，周五又改“小陈”。普通人以为模型答“小王”只是上下文太长记漏了；心理学与今日论文 `RII` 指出另一种机制——**前摄干扰**。最早出现的旧值会被后续反复提及不断“加权”，模型在检索键“告警负责人”时，旧答案反而更容易抢跑，写一句“请以最新为准”几乎治标不治本。

**对比**：这和“近因偏置（只看最后一句）”不是一回事。粗暴加近因偏置会伤及没改过的旧事实（论文实验里近因基线在不变事实上掉了 `0.153`，RII 掉 `0`），真正要做的是**针对发生更新的槽位抑制竞争旧值**。

**5 分钟小练习**：挑一段自己日常用的项目笔记，构造 6 个事实：3 个不变（如仓库主分支、端口、构建工具），3 个连续改写 3 次（如当前负责人、默认模型、灰度比例）。测两项指标：①改写槽位的**最新值命中率**和“答回第一版”比例；②不变槽位的**误伤率**。只看第一项很容易被提示词里的“优先看文末”骗过去。

## 📄 7. 论文精读｜RII：不改权重，用“检索诱导抑制”让模型忘掉旧事实

- **身份**：*Remembering Can Cause Forgetting, and Should*（[`2612.48018`](https://arxiv.org/abs/2612.48018) / [HTML](https://arxiv.org/html/2612.48018) / [代码 MIT](https://github.com/AryaFayyazi/RII)）；arXiv 首发 `2026-12-30`（UTC `08:47`），更新于 `2027-01-02 07:02` HKT（窗口边缘）。
- **方法核心**：借鉴人类记忆“检索一件事会顺带抑制其竞争记忆”。RII 无需微调或标签，在推理期找到回看当前词后续内容的“检索头”，为旧值累积竞争轨迹 `I`，再按默认参数（强度 `β=80`、阈值 `θ=3`、窗口 `D=4`）对竞争旧值降权，同时配合**门控（gate）**和**sink rule（首个 token 豁免）**防输出崩坏。
- **跨模型核心结果（表 1 已核行，差值带 95% 置信区间）**：
  - `Gemma-3-27B`：事实更新 `.550 → .660`（**`+.110`**，`[.090, .129]`），多轮更新 `.202 → .776`（**`+.574`**，`[.489, .659]`），不变问答 `HotpotQA` `+.000`（`[-.010, .010]`）。
  - `gpt-oss-20b`：`.350 → .444`（`+.094`），多轮更新 `.098 → .072`（`-.026`，跨 0 不显著），`HotpotQA` `-.001`。
  - `Muse-Glimmer-30B`：**固定 16 头几乎失效**（`.661 → .662`，`+.001`；多轮 `.400 → .515` 置信区间跨 0）；改用非固定方法“8 个校准头”后才跃至 `.826`（`+.165`）与 `.772`（`+.372`）。
  - 另：`Qwen2.5-7B` 在改写更新 `FC-Para` 上从 `.222 → .364`（`+.142`）。
- **关键消融（表 3 摘录，仅引用明确归属项）**：完整 RII 在该主表得 `.588`，高于“先重写干净上下文”（五模型均值 `.361`）及“豁免首 token 的近因法”（`.487`，差 `+.101`）；关掉检索头掉到 `.259`（少 `+.329`），把轨迹换到 16 个随机头跌到 `.349`（PI-LLM 上仅 `.024` 对比 RII `.630`），轨迹移到随机位置跌到 `.451`。删门控让 `Qwen2.5-7B` 掉 `0.162` 并搞坏 `Llama-3.1-8B` 输出；删 sink rule 在 11 个其他模型中拉低 8 个（最高掉 `0.219`）。
- **边界与反例**：①需要改模型内部注意力，**闭源 API 用不了**；②仍会误抑部分未改事实；③无标签预检能提前标出不适用模型（如 `Gemma-4-31B`），但通过预检也不保证默认 16 头涨点（`Muse-Glimmer-30B` 是实锤反例）。仓库目前仅 1 Star，属新发布研究代码。

## 🛠️ 8. GitHub Trending 与开源仓库

基于 `2027-01-02 07:00` 榜单快照，深拆 3 个有窗口内实证更新的工具，其余归入短推荐。

### 深拆 1｜`NVIDIA/SkillEvaluator`（Apache-2.0 · Python 3.12–3.14 · 5,824 ★）

[仓库](https://github.com/NVIDIA/SkillEvaluator) · [文档](https://docs.nvidia.com/skills/skillevaluator/)。定位是 AI Agent 技能与插件的多层评测框架：从静态质量门禁、安全扫描、Harness 兼容与语义重叠，一直做到合成评测集与 Tier 3 实机行为评估，附可复用 CI 模板、Dockerfile 与 `uv.lock`（PyPI 可装）。

**独有细节（窗口内 5 条最新提交）**：`#1333` 支持扫描单行长达 `65,536` 字符的 skill、`#1331` 修复带超长签名行的已签名 skill、`#1330` 在 Tier 1 把 `"should be used when"` 认作触发描述、**`#1329` 在 Tier 3 当技能从未激活时扣留版本对比**、`#1328` 用例改名时保持 bootstrap 警告稳定。结合第 3 栏的博客实测数据，它最值钱的设计不是打一个总分，而是把“有没有被触发”“省没省 token”“是否真提升正确性”拆开记账。**采用建议**：先只接 Tier 1 做 CI 静态体检，但给规则分级，避免把格式警告混成安全漏洞。

### 深拆 2｜`AlexsJones/llmfit`（MIT · Rust 2024 · v1.1.28）

[仓库](https://github.com/AlexsJones/llmfit)。定位是本地与集群大模型硬件适配及基准工具，Cargo workspace 拆成 `llmfit-core`、`llmfit-tui`、`llmfit-desktop`（默认成员为 `core`/`tui`），支持 CLI JSON 契约、Cluster 模式及 OpenClaw 集成，已进 WinGet / Scoop。

**独有细节**：窗口内提交 `#1540` 修复 Kubernetes 模式下把带 NVIDIA profile 属性的 MIG 切片误算成整卡 GPU，`#1543` 按专家宽度修正 MoE 共享专家体积。**取舍**：适合部署前摸底容量，但若涉及 MIG 切分或 MoE 架构，务必确认所用构建包含这两项修复，否则显存估算会失真。

### 快评｜`t8y2/motty`（Apache-2.0 · Go · 6,881 ★）

[仓库](https://github.com/t8y2/motty) · [主页](https://motty.page)。最新 Release 正文覆盖 VNC 更多 RealVNC/VeNCrypt 安全模式与实际加密方式展示、Android 资源进程监控、全局出站代理独立同步、WebDAV/S3 备份保留版本数、终端回退字体全选与单候选目录连续 Tab；README 亦列明 `known_hosts` 前置校验、OpenSSH `-cert.pub` 证书及 `--interactive-only`/`--idle-keepalive 1m`。**取舍**：单机多协议运维功能扎实，但 `go.mod` 多处 `replace` 到本地定制第三方库（如 `crypto`、`utls`、`vivaui/viva`），自行编译与安全审计成本更高。

### 短推荐与榜单线索

- [`firecrawl/firecrawl`](https://github.com/firecrawl/firecrawl)（TypeScript · `AGPL-3.0` · 228,290 ★）：`v2.11.0` 正式 tag 停在 `2026-06-19`，代码 `2027-01-02 06:58` 仍活跃推送，定位扩至 Agent 网页与知识库（Alexandria）；商用须留意 `AGPL-3.0`。
- [`mattpocock/skills`](https://github.com/mattpocock/skills)：下分 `deprecated` / `engineering` / `in-progress` / `misc` / `productivity` 五类，README 特别提醒插件模式和 [`skills.sh`](https://skills.sh/mattpocock/skills) 拷贝模式二选一，全装会导致每个 skill 重复出现两遍。
- [`google/osv-scanner`](https://github.com/google/osv-scanner)：窗口内仅常规依赖快照更新（`#3430` 更新 `osv-scalibr`、`#3443` 更新快照）。
- 同榜仅作快照线索（未深读）：`physicsdolphin/nv-uefi-unlocker`、`OpenBMB/MiniCPM-o`、`KeygraphHQ/shannon`、`soxoj/maigret`（昨刊已拆 `v0.6.8`）、`LadybirdBrowser/ladybird`、`unslothai/unsloth`、`huggingface/speech-to-speech`、`hatchet-dev/hatchet`、`DavidHDev/react-bits`。

## 📊 9. A. 今日主线

**1. 给 Agent 加“规矩”，先防过度顺从，再防门禁误报与假全绿。** LessWrong 遥测案例（经 `@XGroked` 边界复核）、`SkillEvaluator #1329`（未激活扣留版本对比）、`@lin_hongzhi` 的 Schema 误伤、以及 `@HixuelLiu` 31 测试全绿却把标题拉高的重构翻车，指向同一件事：写清字段和验收层级，比堆更长的提示词管用。

**2. 能力边界必须带条件和反例写出来。** `RII` 在 `Gemma-3-27B` 多轮更新拉高 `+.574` 且不伤 `HotpotQA`，却在 `Muse-Glimmer-30B` 固定 16 头失效；`webProgramBench` 在 40 个真实 Web 应用上集体 `0/40`；`code-vad` 两处构建数字也存在偏差。去掉适用前提的分数，没有工程参考价值。

## 📈 10. B. 趋势判断与前期复盘

### 细化｜隐私与遥测风险拆成两层：暗处旁路＋明处顺从

[1 月 1 日](https://cuizhennan.github.io/github-daily/2027-01-01/)把验收延伸到关开关后的旁路请求；今天 LessWrong 与 `@XGroked` 补了另一半——即便没有暗传，模糊的采集要求也会让新版模型更积极地写出持久设备 ID。验收需同时覆盖出站抓包与代码字段约束。

### 细化｜评估“没过”和“全绿”，都先查有没有真正测到

延续 [1 月 1 日](https://cuizhennan.github.io/github-daily/2027-01-01/)对默认值与自报分数的警惕，今天 `SkillEvaluator` 试点里 `+2` 到 `+46` 的产品域波动、`#1329` 扣留未激活对比与 UI 全绿翻车，把验收细化为两道闸：技能激活了吗？回归测试在旧代码上红过吗？

### 维持（开放）｜参数依赖与返工时间的窄对照仍缺

[12 月 28 日](https://cuizhennan.github.io/github-daily/2026-12-28/)提出的窄对照（固定几何与接口、只改是否保留参数依赖来测返工时间），经 [12 月 30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)、[12 月 31 日](https://cuizhennan.github.io/github-daily/2026-12-31/)、[1 月 1 日](https://cuizhennan.github.io/github-daily/2027-01-01/)及本期仍无新证据，维持开放。

### 接续观察｜以太坊 `0x00` 退场与 1 月 7 日升级

8 个核心客户端窗口内无新发版，继续按 [1 月 1 日](https://cuizhennan.github.io/github-daily/2027-01-01/)记录的 `EIP-8365` 与 `12-29` 公告节点推进，无状态改动。

## 🧭 11. C. 个人点评与行动清单

今天 HN 上最有趣的反差不在模型跑分，而在“做事太便宜”之后的审美反转。一边大家聊需求侧瓶颈、聊 Show HN 里让人审美疲劳的 AI 闪现项目；一边真正攒起讨论的，却是一套 `18 KiB` 的纯 C 语音检测、一个省掉改 `/etc/hosts` 的 `*.localhost` 小常识，还有一本 1931 年的老食谱 ePub。工具越喧闹，“克制、省事、能核验”反而越稀缺。做 Agent 工程大抵如此：与其再拼十个技能或再搭一座代码工厂，不如留一个敢在旧代码上先跑红、能算清多花了多少 token 的薄工具。

**行动清单（3 项）**

1. 在常用项目 `AGENTS.md` 补一行“先红后绿”硬约束：修复类任务先贴旧代码测试失败输出，再改代码复跑。
2. 用 `SkillEvaluator` Tier 1 抽检 1 个自用高频技能，把格式/触发词警告和真实安全风险分开记录，并对比启用前后 token。
3. 持续跟进 3 个待核一手页：LessWrong 原文实验表、`Kubernetes v1.38` Node Drain 官博正文、Travis CI 官方关停公告（若发布），取得完整一手数据后按需修订口径。

## 来源与口径

<details>
<summary>展开采集范围与核验审计（固定窗口 2027-01-01 07:00–2027-01-02 07:00 +08:00）</summary>

| 来源 | 采样范围与时间（+08:00） | 阅读深度与边界 |
| --- | --- | --- |
| Hacker News | Firebase `topstories`/`newstories` 与条目 JSON（07:00 快照） | 核对提交时间戳与评论数；`localhost` 读全文，LessWrong/`code-vad`/`TRELLIS.3`/需求文读节选或摘要，Travis CI 为单帖自述 |
| GitHub Trending | 每日榜单页面（07:00 快照）＋`gh api`/README/Commit | 深拆 `SkillEvaluator`、`llmfit` 与 `motty` 快评（`motty` 为 `Apache-2.0`、`6,881 ★`） |
| HF · arXiv | `2027-01-01` 批次与默认榜（`01-02` 批次 400） | 精读 `RII` 与 `webProgramBench` HTML 节选（`webProgramBench` 个别列序待核）；其余仅标题线索 |
| X · 社区公开流 | 已配对 Brave 会话：「为你推荐」＋3 组 `Latest` 定向检索（07:03–07:04，第 4 组 0 条） | 排除无实质情绪短帖与 HN 搬运 bot；带 `utm_source=x` 营销回复未采信；自报数值与截断帖已标提醒；未检出广告/原生视频 |
| 官方生态 | Spring Atom、K8s Releases/官博、以太坊 RSS 与 8 客户端 Releases | Spring/K8s/以太坊窗口内无新发版；K8s `12-31` 官博正文截断待补；Spring Batch/WS 日期未核 |

口径说明：所有时间统一换算为 `Asia/Hong_Kong`，榜单快照、HF 批次、发版时间与原文首发独立计时。当前状态为 `archived`；正文全部非 X 外链已核 HTTP 200，局部截断与未读范围均已贴近对应条目标明。

</details>