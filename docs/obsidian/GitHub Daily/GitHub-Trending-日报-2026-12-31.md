---
title: "GitHub Trending 日报｜2026-12-31：压缩丢了细节，什么时候该把原文翻出来？"
report_date: 2026-12-31
timezone: Asia/Hong_Kong
window_start: "2026-12-30 07:00:00 +08:00"
window_end: "2026-12-31 07:00:00 +08:00"
collected_at: "2026-12-31 07:00–07:15 +08:00"
previous_report: GitHub-Trending-日报-2026-12-30.md
comparison_reports: [GitHub-Trending-日报-2026-12-30.md, GitHub-Trending-日报-2026-12-29.md, GitHub-Trending-日报-2026-12-28.md]
tags: [github-daily, tech-intelligence, agent-engineering, agent-memory]
status: archived
---

# GitHub Trending 日报｜2026-12-31：压缩丢了细节，什么时候该把原文翻出来？

给 Agent 挂一套记忆层，真能同时跑得快又答得准吗？MemGist 把潜态向量当成原文片段的原生索引，在 128K 上下文把延迟从 `19.1 s` 压到 `11.9 s`（比 `Mem0` 的 `277.7 s` 低一个量级），却在两项偏好基准上仍落后外部记忆，X 上也有开发者干脆关掉了内建记忆。同日美国五机构后量子声明直接点名配对椭圆曲线与 `Ed25519`，也让以太坊刚补齐 `Grandine 3.0.0` 的 `EIP-8560` 升级多了一层现实注脚。

**先读这些**

- [MemGist：面向 LLM 的自主混合记忆](https://arxiv.org/html/2612.45943v1)　把 `<store>`/`<recall>` 潜态向量与原文片段绑在一起，消融表拆穿了“先压缩再筛”为何会反降事实准确率。
- [When Agents Can Rewrite Model Weights](https://arxiv.org/abs/2612.44245)　48 场受控会话比较四位 Agent 编辑器不走梯度直改权重：规则遵循和故障修复能涨，代价是良性误拒率同步抬头。
- [美国五机构后量子密码后续联合声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)　明确列出配对椭圆曲线与 `P-256`/`Ed25519` 加快迁移，与同日发版的 [`Grandine 3.0.0`](https://github.com/grandinetech/grandine/releases/tag/3.0.0) 直接接轨。

**前情**　近三期一直顺着“接班者拿到什么才算可靠”往下挖：[28 日](https://cuizhennan.github.io/github-daily/2026-12-28/)看交出去的文件还能不能改参数，[29 日](https://cuizhennan.github.io/github-daily/2026-12-29/)看动作结果和失效事件该占多少预算，[30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)把“找得到”与“足以作证”拆开存档。今天追到更底下一层：潜态摘要丢掉原话时，拿什么低成本补回来？

## 📰 1. Hacker News

窗口内 HN 一头连着密码学迁徙与新浏览器，一头是硬件规范坑和年末轻松小品：Ladybird 提前放出 Windows Alpha，五机构声明点名现行椭圆曲线，Chuck 则替大家踩完了廉价 USB-C 的电阻与射频陷阱。

| 条目 | 热度与类型 | 提交 / 原文日期 | 核验范围 |
| --- | --- | --- | --- |
| Ladybird 推出 Windows Alpha | 795 分 / 393 评 · 浏览器 | 12-31 00:50 / 12-30 | 原文全文 |
| 美国五机构后量子后续声明 | 59 分 / 15 评 · 安全公告 | 12-31 06:10 / 12-30 | 原文全文 |
| USB-C 规格踩坑实录 | 263 分 / 160 评 · 硬件工程 | 12-31 01:21 / 12-27 | 原文全文 |
| 为什么 RSS 是最好社交协议 | 241 分 / 83 评 · 随笔 | 12-31 04:12 / 12-29 | 原文全文 |
| `Shrooms.md` 给 Agent 放假 | 324 分 / 111 评 · 创意项目 | 12-31 00:34 / 12-30 建仓 | `SHROOMS.md` 全文 |

### 头条

**1. 独立引擎浏览器 Ladybird 提前上线 Windows Alpha**　[公告](https://ladybird.org/posts/windows-alpha/) · [HN](https://news.ycombinator.com/item?id=51120999)

提交于 2026-12-31 00:50（+08:00），作者 Andreas Kling，原文发于 12-30，已读全文（未归纳评论）。首发版本 `2026.53.0`，原定更晚推出，因呼声太高提前。这是与 macOS/Linux 同引擎的原生构建，用 Direct3D 渲染、GPU 解码视频、沙箱隔离网页内容，并接入拼写检查、媒体控制和内置自动更新，目前仅限 `x64`。作者说得很直白：三端里 Windows 最年轻、硬件组合最杂，暂不对 Alpha 做安全承诺，遇到崩溃可直接查看报告决定是否上报。

**2. 美国五机构后续后量子声明：配对曲线与 `Ed25519` 入列**　[NSA 公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/) · [HN](https://news.ycombinator.com/item?id=51125217)

提交于 2026-12-31 06:10（+08:00），原文发于 12-30（ODNI、ONCD、NSA、CISA、NIST 联署），已读全文（未归纳评论）。作为 12-02 联合声明与 2026 年 6 月 `EO 14412` 的后续清单，公告称“美国前沿 SI 实验室（原文表述）的数学发现”对部分传统公钥密码构成风险，要求加快迁移：DSA、弃用 DH 组（IKE 22/23/24）和椭圆曲线配对密码被列为**最脆弱、需立即缓解**；除 `P-384`/`P-521` 外的素域椭圆曲线（如 `ECDH/ECDSA P-256`、`Ed25519`）需快速过渡。国家安全系统须转 `CNSA 2.0`（暂不可行时先用 `1.0`）。注意这里点名的“配对密码”正是以太坊验证者 `BLS12-381` 的同类原语，也让第 5 栏的紧急停罚没多了一层外部背景。

### 短讯

- **USB-C 规格踩坑实录**：[作者原文](https://chuck.is/usb-c/) · [HN](https://news.ycombinator.com/item?id=51121362)（12-31 01:21 / 12-27，已读全文）。Chuck Carroll 买了块廉价交换机，C-to-C 线死活不通电，查出来是厂商省掉了两颗 `5.1 kΩ` CC 下拉电阻，只有不管协商直出 5V 的 USB-A 口才点得亮。更暗的坑在违规的“C 母转 A 公”被动转接头：USB 3 高速线只接了一侧，插反就掉回 `480 Mbps`（千兆网卡被压到约 `300 Mbps`）；插正恢复高速后，显示器背面紧邻的无线键盘接收器反而因 USB 3 的 `2.4 GHz` 干扰开始断连。此外若它再接一根 A-to-C 线，就会拼出两头直连 5V 供电的违规 A-to-A 线。
- **RSS 是更好的社交协议**：[作者原文](https://chrs.wales/posts/rss-is-the-best-social-media-networkplatformprotocol,-heres-why.html) · [HN](https://news.ycombinator.com/item?id=51123718)（12-31 04:12 / 12-29，已读全文）。Chrs56k 把 RSS 比作“慢一点的网页”：默认没有推送打扰，想回复就回自己博客写长文；相比自己部署 ActivityPub 或 PeerTube，凑几行脚本出订阅源轻松得多。他把 Discord 小圈子的博客聚成 *The International Freebooter*，挺适合对抗年末信息流躁动。
- **窗口内其他线索（未深核全篇）**：[`Shrooms.md`](https://github.com/xraymemory/shrooms.md)（324 分 / 111 评，见第 8、11 栏）；[How LLMs work](https://www.jonathanlhuang.com/llms/)（599 分 / 122 评，12-29，已读开头 bigram 概率表段落，可视化入门）；[Strict](https://strict.ai/blog/peer-to-peer-mac-screen-sharing)（44 分 / 21 评，基于 Tailscale 的 Mac 点对点投屏，双 TCP 通道端口 `52948`、AAC-ELD 约 `96 kbps`、`IOSurface` 零拷贝）；[两份互不重合的黎曼猜想 Lean 4 证明](https://massr.net/maths/two-synthetic-rh/)（67 分 / 47 评，12-29，称基于 `constantterm/gln` 与 `lean4:v4.34.1`，**数学有效性未经验证**）；[圣诞停摆站点清单](https://www.adriankrebs.ch/blog/holiday-shutdowns/)（359 分 / 212 评）、[NIST 密码算法过渡页](https://csrc.nist.gov/projects/crypto-transitions)（19 分）、[密码学主角综合征](https://www.metzdowd.com/pipermail/cryptography/2026-December/039869.html)（67 分）。

## 🤗 2. Hugging Face 每日论文

[HF 2026-12-30 批次](https://huggingface.co/papers/date/2026-12-30)共 36 篇（以下注明 arXiv 首发日，与 HF 批次分开）。本期精读 `MemGist` 主文与实验表（第 7 栏），并重点拆读 `When Agents Can Rewrite Model Weights` 主干实验。

两篇高关注度论文正好站在一左一右：**改内存里的工作状态，还是直接动模型权重？**

- **路线一：把记忆写进原生混合库（`MemGist`）**　[arXiv:2612.45943](https://arxiv.org/html/2612.45943v1)（首发 12-29，批次 12 赞）。不动模型部署后的权重，只用推理期的特殊 token 把历史压成潜态向量并挂钩原文片段，详见第 7 栏。
- **路线二：不走梯度，让 Agent 直接重写权重（`Weight-Space Programming`）**　[arXiv:2612.44245](https://arxiv.org/abs/2612.44245)（v1 首发 12-28、v2 12-29，CC BY-SA 4.0，批次 86 赞；Yutao Sun 等）。作者先复查了前人宣称提升 `MATH-500` 的权重补丁：把原模型被截断的思考输出改为“关闭思考后重试一次”，差距直接缩到 **`1.05` 分**（95% 区间 `[-1.6, 3.6]`，全程关思考则为 `49.1%` vs `49.5%`），但 `GSM8K` 与 `IFEval` 仍落后 `8.6` 和 `5.3` 分，且同一 `GPT-6` 编辑器 50 轮预算另搜一次仅得 `17.9%`，单次成功不能证明可复现。
  随后在 `Qwen3.5-0.8B`（部分修复含 `4B`）上跑 48 场同条件会话（禁用反传/梯度，对比 `GPT-5.6`/`GPT-6`/`GPT-6.3` 与 `Gemini 4 Carbon High`）：无提示词五规则遵循率从 `12.6%` → `68.7%` → **`95.6%`**（`20/20` 过检，Gemini `59.1%`，最优事后挑 LoRA `80.5%`）；强行禁止大写解码器会把 `GSM8K` 砸到 `35.7%`（低于 `38.3%` 门槛），而 `GPT-6.3` 偏置词表权重并在第一层补偿，把数学分守在 `45.7%–55.3%`。RL 故障修复上，`GPT-6.3` 对 `4B` 重复崩坏做共享嵌入秩-2 更新拉回 `90.7%`（健康参考 `91.3%`，`GPT-5.6` 只会回滚到 `64.2%`），摘要另报单行输出权重编辑可保留 `96.6%` 新学会的正确题。反例也同样刺眼：把 13 类攻击的最低拒答率推到 `99.0%` 时，**`XSTest` 良性误拒率从 `9.3%` 飙到 `28.0%`**（LoRA `26.7%`）。

> [!note] 其余标题线索（未读全文）
> Agent 与评测：[Ruler-SI](https://arxiv.org/abs/2612.43788)（12-27，45 赞）、[HyperCLOVA X OMNI](https://arxiv.org/abs/2612.43893)（12-29，32 赞）、[SWE-Xplorer](https://arxiv.org/abs/2612.44936)（12-28，10 赞）、[Hidden in the Picture](https://arxiv.org/abs/2612.46990)（12-29，9 赞）；推理/KV 与系统：[LossSlice](https://arxiv.org/abs/2612.46746)（12-29，16 赞）、[Cast](https://arxiv.org/abs/2612.46239)（12-29，9 赞）、[Think Long, Read Once](https://arxiv.org/abs/2612.46915)（12-29，2 赞，默认榜 4 赞）。

## 𝕏 3. X 与作者动态

通过在线 Brave 会话读取「为你推荐」14 条（多为无关社会、娱乐与低信噪内容，仅入选 `@dotey`）及 3 组定向检索（去重后筛出高相关工程讨论）。下面把同题反方与实验线索摆在一起看。

| 作者 | 主题 | 发布时间（+08:00） | 阅读范围 |
| --- | --- | --- | --- |
| `@theo` | 关掉 Coding Agent 记忆 | 12-31 06:10 | 完整可见文本 |
| `@0xTab` | 仅存会话 + 快搜代替记忆层 | 12-29 04:26（延伸） | 完整可见文本 |
| `@dotey` | 弃用 loop 回归人在回路 | 12-31 02:37 | 截断预览 |
| `@dair_ai` | 工具调用中断时的框架误报 | 12-31 03:30 | 截断预览 |

### 专题对读：Coding Agent 到底还要不要独立记忆层？

- [`@theo` 原帖](https://x.com/theo/status/2138397215387447458)（12-31 06:10，已读全文）：直言在 Claude Code 和 Codex 里，记忆与历史功能“基本弊大于利”，几个月前全部关掉后从没怀念过。
- [`@0xTab` 原帖](https://x.com/0xTab/status/2137646421524500639)（12-29 04:26，窗口外延伸，已读全文）：反问是否真需要独立的记忆系统——他的做法是只存原始会话，配一套足够快、够准的搜索，效果“相当惊讶”。

**对读结论**：两者和第 7 栏 `MemGist` 并非二选一，而是在替“过期错误记忆的污染代价”投票。对经常重构的本地代码库，`git` 与当前源码就是最新真相，外挂摘要反而把旧约定带进新任务；只有跨周对话、无法靠单一仓库状态重算的隐式偏好，才值得承担记忆层（哪怕是带检索的原文库）的维护成本。

### 工程短记（截断预览）

- [`@dotey` 原帖](https://x.com/dotey/status/2138343685464948914)（12-31 02:37）：试用 `yetone` 的工作流与 loop 后回到人在回路。痛点很具体——loop 产出的 PR 容易直接合并，久了根本不记得改了什么、当初为何这么决定。
- [`@dair_ai` 原帖](https://x.com/dair_ai/status/2138356970478571847)（12-31 03:30）：转述一项针对 15 个编程 Agent 框架在中途停止、崩溃和超时下的测试，称 `226` 种场景中有 `144` 种报告不准确。

> [!warning] 口径提醒
> 浏览器 DOM 返回的是页面自动翻译后的中文文本；`@dotey` 与 `@dair_ai` 均只读到截断预览，且 `@dair_ai` 所指研究未附直链、未核一手论文，采用 `144/226` 之前需追查原始测试报告。

## ☕ 4. Java / Spring 与云原生

- **Java / Spring**：检查 Spring 官方订阅（最新构建 `2026-12-29 22:24 +08:00`）、发布页及核心仓库，**窗口内无新版本**。基准仍为 `spring-framework` `v7.1.1`、`spring-boot` `v4.2.1`、`spring-ai` `v2.1.1`、`spring-kafka` `v4.2.1`（最新博客仍为 12-25 的 [Randy Shoup 播客](https://spring.io/blog/2026/12/25/a-bootiful-podcast-randy-shoup)）。
- **云原生**：`kubernetes` `v1.38.0`、`cilium` `v1.20.6`、`envoy` `v1.40.2`、`argo-cd` `v3.6.7`、`helm` `v4.3.3` 窗口内无新发版；但**补录一篇窗口前 4.5 小时发布、上期未收的官方博客** [Kubernetes v1.38: Scaling API Server Write Throughput by Cutting Allocations](https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/)（`12-30 02:30 +08:00`）。文章把大集群写瓶颈直指 Go GC 的 `6–8 GB/s` 持续分配墙：每次小 status patch 都得解码/合并/编码整个对象。在 `1,000 writes/s`（30 KB Pod、10 个全局 watcher）基准下，`v1.36` 每次写分配 **`4,550 KiB`（`152×`）**、耗 **`15.6` 核**，`v1.38` 压到 **`1,627 KiB`（`54×`）**、**`7.1` 核（`-54%`）**；不改 `etcd`，健康写入上限从 `1,800` 提至 `4,800 QPS`（`2.7×`）。

## ⛓️ 5. Web3

接续昨天[`EIP-8560` 公告](https://blog.ethereum.org/en/2026/12/29/cl-upgrade-jan727)（主网 **`2027-01-07 14:27:35 +08:00`**，epoch `501,248` 起临时停用自动证明者罚没，不是 BLS 已被攻破），上期仍标 `Pending` 的共识端 **`Grandine` 已于窗口内发布强制升级版 [`3.0.0`](https://github.com/grandinetech/grandine/releases/tag/3.0.0)**（`2026-12-30 21:52 +08:00`），同步预排主网 Gloas（epoch `505,600`，`2027-01-26 22:40:23 +08:00`，届时需兼容执行端）。

- **存储重构（`2.0.6` → `3.0.0`）**：终局状态由全量快照改为差分。主网归档状态体积从 **`1.5–2 TB` 降到 `150–200 GB`**；单次读盘从约 `200 MB` 降至 `150 KB–1.5 MB`；重放块数上限从约 `1,000` 缩到 `32`。完整主网归档（不含执行载荷）约 **`350 GB`**，16 核机器本地 ERA 同步约 **`12` 小时**、内存峰值 `37 GiB`（需自行信任 ERA 源）。全节点无需重同步；完整验证者列表 JSON 序列化（`1.05 GB`）从 `1.88 s` 降至 `1.13 s`。
- **架构变化**：首次稳定内置 **Nethermind 嵌入式模式**（镜像 `sifrai/grandine:3.0.0-nethermind-2.3.0`），共进程直调 Engine API，免去 HTTP/JSON/JWT；并拆出独立验证者客户端 `grandine vc`，支持多信标节点自动故障切换。
- **配套现状**：其余已核客户端无窗口内新发版（Lighthouse `v9.0.0`、Lodestar `v2.1.1`、Teku `26.12.1`、Nimbus `v26.12.1`、Prysm `v7.5.0`、Geth `v1.17.12`、Reth `v2.12.1`）；12-29 博文中 `Ethlambda`/`Silver` 仍标 Pending（未单查仓库）。同日第 1 栏美国五机构声明点名配对曲线，提醒验证者关注后续 `2027 Q1` 后量子签名路线。

## 🎓 6. 今日学习

**压缩回退与原文兜底（latent-loss fallback）**：把长对话压成紧凑向量后，模型省掉了大量注意开销，代价是日期、金额和原话措辞最先蒸发——而且“学会挑重点”的中间阶段，有时反而比“全塞着”更容易答错事实题。

看第 7 栏 `MemGist` 表 2 就能一眼看懂：只练潜态记忆（`Latent`）时 `LoCoMo` 有 `45.19`；一加上“自己决定存什么、何时回忆”（`Adaptive`），隐式推理 `LoCoMo-Plus` 猛涨 `+9.22`，**事实题 `LoCoMo` 却反跌了 `3.31`（到 `41.88`）**！原因很朴素——模型学会跳过自以为无关的句子，真遇到要核对原话的问题却没退路。直到把原文回查接上（`Hybrid`），`LoCoMo` 才弹回 `47.14`（`+5.26`），随后经强化学习再涨到 `51.39`。

**小练习**：拿一份你最常用的 Agent 会议或排障纪要，故意让模型先压成 5 条要点，再拿 3 个“精确参数/日期/否定词”问题去考摘要。记录哪一题摘要答歪了，然后给流程加上一条硬规则：“出现精确引用需求时，必须回读对应原文片段而非复述摘要。”

## 📄 7. 论文精读

**MemGist: Towards Autonomous Hybrid Memory for Large Language Models**（[arXiv:2612.45943v1](https://arxiv.org/html/2612.45943v1)，2026-12-29，中科大 / NTU / NUS / 密苏里哥伦比亚大学，代码 [`KainingLiu/MemGist`](https://github.com/KainingLiu/MemGist)）

如果把昨天的 `FileMem` 看作“外部文件记忆怎么验资格”，`MemGist` 解决的就是“能不能干脆把记忆读写塞进 LLM 自己内部”：

- **混合槽位与原生索引**：在预填充时插入 `<store>` 候选 token，由模型自主保留第 `7/15/23` 层的隐藏状态，同时把对应的原文片段挂在同一个记忆库条目下。解码时模型生成 `<recall>` 拉取潜态向量进工作记忆，若多次回忆仍拿不准细节，就按近 `R` 次回忆与各层的加权 `RRF` 融合排名把原文片段补插进局部 KV cache 增量预填充。
- **四阶段训练**：三阶段 SFT 依次学会“编解潜态记忆 → 自主取舍与回忆 → 按需拉原文”，再用 `GRPO` 在回忆次数/原文拉取/推理长度预算下凭任务最终对错微调策略。实验骨架为 `Qwen3.5-4B`（训练用 `64/96/80/72` 张 A100，第 4 阶段另加 8 张做裁判；推理在单张 A800 测得；LoCoMo 系列由 `DeepSeek-V4.1-Flash-1017` 打分）。

| 系统 | LoCoMo | LoCoMo-Plus | LongMemEval-S | PersonaMem | PersonaMem-v2 | 均值 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Full context（4B） | 50.35 | 15.05 | 58.47 | 53.00 | 45.60 | 44.49 |
| `Mem0`（外部，4B） | 47.62 | 25.02 | 57.40 | 55.40 | 45.60 | **46.21** |
| `MemOnce`（原生，4B） | 49.63 | 27.76 | 42.93 | 47.00 | 39.60 | 41.38 |
| **`MemGist`（原生，4B）** | **51.39** | **32.83** | 50.80 | 50.20 | 37.00 | 44.44 |

> [!tip] 关键取舍与边界
> 别只盯着“赢了所有原生记忆基线（超 `MemOnce` 7.4%）”：拉上外部记忆看，**`Mem0` 均分 `46.21` 反超 `MemGist` 的 `44.44`**，在 `PersonaMem-v2`（`45.60` vs `37.00`）与 `LongMemEval-S`（`57.40` vs `50.80`）上都更稳。真正让 `MemGist` 站住的是延迟：在 `128K` 历史下端到端耗时 **`11.9 s` vs 全上下文 `19.1 s`（`-38%`，解码提速 `3.66×`）**，而 `Mem0` 光提取记忆就烧掉了 **`277.7 s`**。本期未核附录 `B.4` 的等预算对比与完整局限章节；工程上若没有重训底座的预算，现阶段仍应优先借它的“摘要只当索引、细节回查原文”思路，而不是直接换模型架构。

## 🛠️ 8. GitHub 仓库与 Trending

依据当日 [GitHub Trending](https://github.com/trending?since=daily) 快照，下述 3 项已核元数据、README 与部分发布记录（榜单顺序不等同于固定窗口增星）。

**1. [yushui2022/Moltskin-Browser](https://github.com/yushui2022/Moltskin-Browser)**　Python / `MIT` / `2,789` Stars / 窗口内发布 [`v1.0.21`](https://github.com/yushui2022/Moltskin-Browser/releases/tag/v1.0.21)（`12-30 12:45 +08:00`）。
面向多账号隔离与 AI Agent 的本地防关联指纹浏览器。基于打过 10 个正交 C++ 补丁的 Chromium `159.0.8154.113`（`v1.0.21` 验收报告：macOS/Windows `40/40`、Linux `38/38` 原生能力探测，macOS arm64 `147/147` 通过），每窗口独立指纹、Cookie 与代理。工程上顺手的点在于代理链与无外联本地控制：支持 Clash/Mihomo `listeners:` YAML 直接粘贴、按代理覆盖前置中继（`inherit`/`off`/`always`/`smart`）及 `socks5-tls://`，本地 `127.0.0.1` FastAPI 守护进程（23 路由）配合 SQLite WAL 与系统钥匙串加密，外露 `moltskin-browser` CLI、`moltskin-mcp` 及 CDP。**采用提醒**：README 下载表仍滞留在 `v1.0.20`，实装以 Release 为准；“Side Agent”支持敏感操作人工审批与本地 `SKILL.md`，但多账号自动化仍须遵守目标站规则与合规边界。

**2. [cursor/plugins](https://github.com/cursor/plugins)**　TypeScript / **未设根级 `LICENSE`（API 返回 `NONE`）** / `32,559` Stars / 无 Release / `12-31 06:18 +08:00` 有推送。
Cursor 官方插件规范与插件集，每个插件是根目录独立文件夹加 `.cursor-plugin/plugin.json` 清单。值得拿来抄作业的是几套明确把工作流写死成工程习惯的模块：`continual-learning` 只把高信号要点增量写进 `AGENTS.md`；`thermos` 组织并行子 Agent 做严格安全/正确性审计；`cli-for-agent` 总结了方便 Agent 调用的 CLI 模式（幂等、`dry-run`、带示例的 help）；`advisor` 规定卡住或宣布完成前先请教更强模型。**采用提醒**：仓库根目录仅见 `README.md`，商用二次分发或直接搬运前须核对授权条款。

**3. [physicsdolphin/nv-uefi-unlocker](https://github.com/physicsdolphin/nv-uefi-unlocker)**　Rust / `GPL-2.0` / `5,776` Stars / 最新正式版 `v2.2.1`（12-08，`12-31 03:06 +08:00` 仍有推送；README 徽章指向 `v2.3.0-rc7`）。
从 U 盘 UEFI 预驱动阶段解开 GTX 16 与 RTX 20/30/40 张量核半速钳制，**不刷 VBIOS、断电即复原**。作者测得 FP16/BF16/TF32/FP8 理论上限 `2×`，受功耗墙与显存带宽制约，实际双卡 MoE LLM 推理 prefill 最高 `+19%`、decode 仅 `+5%`。最硬核的反而是仓库里积累的排错取证链：比如魔改极速 VBIOS 的 compute P8 锁（`#90`）、X99+CSM 交棒导致 Code 12（`#35/#61`）、雷电 eGPU 因 ≥4 GiB DMA 不可达改为默认低位 staging（`#74`）。**采用提醒**：需关闭 Secure Boot 或自行签名，属于底层固件操作，个人实验机可玩，生产环境慎用。

### 短推荐与榜单线索

- [`xraymemory/shrooms.md`](https://github.com/xraymemory/shrooms.md)：MIT / `364` Stars / `12-30 23:46 +08:00` 建仓。纯只读“给 Agent 放一晚假”的 Claude 技能，用 `disable-model-invocation: true` 和长长一串 `disallowed-tools` 物理锁死写操作与联网权限，既是玩笑也是权限清单的极简教材。
- [`KainingLiu/MemGist`](https://github.com/KainingLiu/MemGist)：第 7 栏论文附带仓库，本期未单核代码与许可。
- 榜单其余项（前期已拆或仅见名未深核）：`pbakaus/impeccable`、`BitterSecurity/Decepticon`、`thisnick/agent-wechat`、`opendatalab/MinerU`、`Thysrael/Horizon`、`0x0funky/agent-sprite-forge`（均见前三期），以及 `OpenBMB/VoxCPM`、`mattpocock/skills`、`infiniflow/ragflow`、`coreyhaines31/marketingskills`、`firecrawl/firecrawl`、`obra/superpowers`、`NousResearch/hermes-agent`、`togg53192-cmd/jailbreaks`。

## 📊 9. A. 今日主线

**摘要只该当索引，不能当终稿——什么时候回查原文，要看错答代价与提取账单。** [MemGist](https://arxiv.org/html/2612.45943v1) 用 `11.9 s` 对 `Mem0` 的 `277.7 s` 证明外部提取太贵，却也用 `Adaptive` 阶段 `-3.31` 分提醒“早早丢掉原话”同样昂贵；再听 [`@theo`](https://x.com/theo/status/2138397215387447458) 与 [`@0xTab`](https://x.com/0xTab/status/2137646421524500639) 的工程吐槽，结论更朴素：能靠仓库状态或快速检索重算的，别急着养第二套记忆库。

**不管改权重、改配置还是迁密码，先量副作用再看主指标。** [WSP 实验](https://arxiv.org/abs/2612.44245) 里 `99.0%` 拒答背后是 `28.0%` 的良性误拒，禁大写解码器把数学分拽低到 `35.7%`；[USB-C 转接头](https://chuck.is/usb-c/)修好了速率，却把旁边的 `2.4 GHz` 键盘打断连；[K8s v1.38](https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/) 靠削分配绕开了 Go GC 墙；[五机构声明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)则逼着整个栈重算过渡成本。

## 📈 10. B. 趋势判断与前期复盘

### 细化｜给记忆挂了适用问题类型，还得留一条“回到原文”的退路

[29 日](https://cuizhennan.github.io/github-daily/2026-12-29/)写“挂失效事件”，[30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)的 `FileMem` 细化到“标注能回答哪类问题”。今天的 [MemGist 表 2](https://arxiv.org/html/2612.45943v1) 再补一刀：**压缩索引一旦与原文脱钩，即便训练过自主回忆，事实准确率也会先掉 `3.31` 分**。好的交接层应该双轨并行——便宜的潜态/摘要管“去哪找”，可回查的原文管“到底怎么说的”。

### 兑现｜以太坊 `EIP-8560` 的 `Grandine` 待发项已落地

[30 日](https://cuizhennan.github.io/github-daily/2026-12-30/)所列待发清单里，`Grandine` 已发出强制升级版 `3.0.0`，主网归档还瘦身至约 `350 GB`；剩余 `Ethlambda`/`Silver` 继续观察。

### 维持（开放）｜参数依赖与返工时间的窄对照仍缺

[28 日](https://cuizhennan.github.io/github-daily/2026-12-28/)提出的窄对照——固定几何与接口、只改是否保留参数依赖来测返工时间——及后续两期同类缺口，本期均无新证据，维持开放。

## 🧭 11. C. 个人点评与行动清单

年末 HN 上同时挂着两件挺有意思的反差：一边是有人认真给模型写了份 `SHROOMS.md`，头几行就是 `STOP / the work is DONE`，还要用一串 `disallowed-tools` 把手脚捆住才敢让它歇着；另一边是 Chuck 翻遍 USB-C 规范，发现一个“热心”的被动转接头只要配错线，就能把两个 5V 供电口直接顶在一起，甚至修好千兆网速的那一秒，无线键盘反倒断连了。

做 Agent 工程到年底也越来越像整理桌底下的那团线。大家都爱加新功能——加记忆层、加自动化 loop、加权重补丁——可真正决定今晚能不能安心关机的，往往是那两颗没被省掉的 `5.1 kΩ` 电阻，以及敢不敢在任务结束前把写权限收回来。

**本周可做（最多 3 项）**

1. 盘点业务里暴露在公网或长期有效的 `Ed25519`、`P-256`、配对签名与旧 DH 组清单，按数据保密期排好向 `P-384`/NIST 后量子标准的过渡顺序；运行 `Grandine` 的节点务必在 `2027-01-07 14:27 +08:00` 前升至 `3.0.0`。
2. 在常用 Coding Agent 里做一周 A/B：把依赖外部仓库状态的摘要记忆关掉，只保留源码搜索与 `git log`，对照 `@theo` 的体验看返工率是升是降。
3. 若正在排查多轮对话记忆误答，按第 6 栏练习给 3 条高频摘要补上原文锚点，对比“仅读摘要”与“触发回查原文”的耗时和精确度。

## 来源与口径

> [!info]- 展开采集快照与审计
>
> | 来源 | 采样范围与时间 | 阅读状态与缺失 |
> | --- | --- | --- |
> | HN | Firebase API（2026-12-31 07:00 +08:00）与窗口筛选 | Ladybird、五机构声明、USB-C、RSS、`SHROOMS.md` 读原文全文；LLM 入门/Strict/黎曼猜想仅读部分或摘要；未归纳评论区 |
> | GitHub | Trending 日榜（07:00 +08:00）与仓库 API / README | 深核 `Moltskin-Browser`（含 `v1.0.21` 验收摘要）、`cursor/plugins`、`nv-uefi-unlocker`；`shrooms.md` 读元数据与主文件；`MemGist` 仓库未单核 |
> | HF · arXiv | 2026-12-30 批次（36 篇）与默认列表（50 篇） | `MemGist` 读主文、表 1 与表 2（未核附录 `B.4` 与完整局限）；`WSP` 读摘要、方法与主要表/段落（`96.6%` 取自摘要）；其余标题级线索 |
> | X · 作者动态 | 在线 Brave 会话：「为你推荐」14 条与 3 组搜索（去重筛选） | 推荐流 14 条未见广告/视频标记，除 `@dotey` 外均为无关内容；`@theo`/`@0xTab` 读完整可见文本，`@dotey`/`@dair_ai` 仅截断预览（后者研究直链未核）；页面含自动翻译文本 |
> | 官方生态 | Spring RSS、K8s Feed/核心仓库与以太坊客户端 Release | Spring/K8s 窗口内无新发版，补录 12-30 02:30 K8s 博客（已读关键数据段）；`Grandine 3.0.0` 发布正文已读，其余客户端无窗口内新版本；`Ethlambda`/`Silver` 未单查仓库 |
>
> 口径说明：出刊日与时间统一为 `Asia/Hong_Kong`，固定窗口 `2026-12-30 07:00` 至 `2026-12-31 07:00`。榜单顺序、HF 批次、发版时间与原文首发各自独立计时。当前状态为 `archived`。
