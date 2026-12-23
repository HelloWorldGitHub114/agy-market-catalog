<div align="center">

# AGY Market Catalog (`agy-market-catalog`)

**Google Antigravity 社区插件目录与自动化索引仓库**

**简体中文** · [English](./README.en.md) · [申请收录插件教程](./docs/SUBMISSION_GUIDE.md) · [AGY Market 客户端](https://github.com/azwosile/agy-market) · [架构与 CI 规范](./AGENTS.md)

</div>

本仓库是 [AGY Market](https://github.com/azwosile/agy-market) 的官方插件目录注册表，通过 GitHub Actions 自动校验、同步新版本并发布静态索引至 GitHub Pages（[`index.json`](https://azwosile.github.io/agy-market-catalog/index.json) · [`unverified-index.json`](https://azwosile.github.io/agy-market-catalog/unverified-index.json)）。

---

## 安装 AGY Market 客户端

```bash
# 全平台通用（推荐，需 Node.js >= 22.0.0）
npx --yes github:azwosile/agy-market
```

```powershell
# Windows PowerShell
irm https://raw.githubusercontent.com/azwosile/agy-market/main/scripts/install.ps1 | iex
```

```sh
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/azwosile/agy-market/main/scripts/install.sh | sh
```

---

## 已收录插件（Track 1）

> 下表由 `scripts/sync-readme-tables.mjs` 自动同步生成。

<!-- CATALOG-TABLE:START -->
| 目录 ID | 规范名 (`canonicalName`) | 版本 | GitHub 仓库 | 能力徽章 | 简介 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `a16nights__antigravity-astral-quest` | `sweetquest` | `0.1.14` | [`A16Nights/antigravity-astral-quest`](https://github.com/A16Nights/antigravity-astral-quest) | `global-rules`, `sidecar-ui`, `mcp-stdio` | 星辉委托板（Beta）：零依赖 Windows 多游戏日常调度、巡航流程工坊与二游活动甘特日历管家，支持 5 大脚本引擎可视化配置、自适应卡死守护、OCR 自动跳过及个人/多 QQ 群长图日报。 |
| `a16nights__antigravity-azure-compass` | `agent-presets` | `1.8.4` | [`A16Nights/antigravity-azure-compass`](https://github.com/A16Nights/antigravity-azure-compass) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 苍蓝罗盘：Agent 工作模式预设中心、全局 AGENTS.md 无损热同步编辑器与上下文水位监测插件，支持自动 /compact 压缩联动、外接模型防掉线强化与苍蓝侧栏总控。 |
| `a16nights__antigravity-azure-corridor` | `azure-corridor` (`TAG_MUTATION_BLOCKED`) | `1.2.3` | [`A16Nights/antigravity-azure-corridor`](https://github.com/A16Nights/antigravity-azure-corridor) | `sidecar-ui`, `mcp-stdio` | 苍蓝回廊：100% 直连 Antigravity 2.35+ 官方 ConversationService 与工作区配置，支持 FTS5 正文全文搜索、官方分组/标签/归档双向同步与跨工作区转移续聊。 |
| `a16nights__antigravity-azure-drop` | `azure-drop` | `1.1.3` | [`A16Nights/antigravity-azure-drop`](https://github.com/A16Nights/antigravity-azure-drop) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | 苍蓝流笺：零 app.asar 侵入的 Antigravity 输入体验增强插件，经本机 CDP 支持拖拽/粘贴文件直插原生青色标签、内存截图无损 PNG 落盘、高清灯箱预览与顶栏面包屑右键菜单。 |
| `a16nights__antigravity-azure-lens` | `azure-lens` | `1.1.3` | [`A16Nights/antigravity-azure-lens`](https://github.com/A16Nights/antigravity-azure-lens) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | 苍蓝星瞳（Beta）：零依赖多账号 Gemini 网页副脑与原生侧栏插件，独立浏览器 Profile 物理隔离，支持 Antigravity MCP 静默上传本机文件审阅与 Deep Research 深度联网调研。 |
| `a16nights__antigravity-azure-orbit` | `azure-orbit` | `1.1.8` | [`A16Nights/antigravity-azure-orbit`](https://github.com/A16Nights/antigravity-azure-orbit) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | 苍蓝星轨：将外部大模型 API（DeepSeek / OpenAI / Anthropic / OpenRouter / Ollama 等）直接挂载进 Antigravity 左下角原生模型下拉菜单作为主脑使用，支持热读取与 2.35+ 补丁管理。 |
| `a16nights__antigravity-azure-wand` | `azure-wand` | `1.8.0` | [`A16Nights/antigravity-azure-wand`](https://github.com/A16Nights/antigravity-azure-wand) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | 苍蓝魔杖：Windows 低打扰可视化桌面与网页操控插件，内置 26 项 UIA / OCR / 后台网页 CDP 工具、15 状态独立输入动态 AI 光标、苍蓝玻璃思考浮窗与快捷键急停。 |
| `a16nights__antigravity-external-orchestrator` | `external-orchestrator` | `1.9.1` | [`A16Nights/antigravity-external-orchestrator`](https://github.com/A16Nights/antigravity-external-orchestrator) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 苍蓝协奏台：零依赖多渠道外部大模型协同调度插件，自动委派 DeepSeek / OpenAI / Anthropic / 本地网关等模型执行文件读写与终端任务，支持自定义角色、容灾链与断路器。 |
| `a16nights__antigravity-lanxi-memory` | `lanxi-memory` | `2.12.0` | [`A16Nights/antigravity-lanxi-memory`](https://github.com/A16Nights/antigravity-lanxi-memory) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 蓝汐 · 潮汐认知图谱：纯本地五层 Markdown 认知记忆库与 SQLite FTS5 全文检索，结合幂律遗忘曲线、硬保护防失忆与「潮汐星海」交互星图工作台。 |
| `a16nights__antigravity-soul-md` | `soul-md` | `2.9.4` | [`A16Nights/antigravity-soul-md`](https://github.com/A16Nights/antigravity-soul-md) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 苍蓝魂匣（Soul.md）：多人设卡热切换、工作区专属人设绑定与分层文件记忆（core.md + topics/*.md）插件，提供外接模型底层身份锚防掉线强化与可视化工作台。 |
| `a16nights__antigravity-think-zh` | `think-zh` | `1.4.4` | [`A16Nights/antigravity-think-zh`](https://github.com/A16Nights/antigravity-think-zh) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 思语中文（Think-ZH）：将模型内部思考与推理语言一键锁定为简体中文（或切回默认英文），支持静态规则与外接模型智能 PreInvocation 双通道防漂移与实时预览。 |
| `alwayslikehaimeng__agy-archive-manager` | `agy-archive-manager` | `1.0.4` | [`Alwayslikehaimeng/agy-archive-manager`](https://github.com/Alwayslikehaimeng/agy-archive-manager) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | 在 Antigravity 系统设置「本地扩展」中原生集成归档对话管理，查看已归档天数与磁盘占用，支持多选回档、彻底删除本地文件及定期自动清理。 |
| `apollyonin__astra-theme-antigravity` | `ad-astra-studio` | `4.5.0` | [`Apollyonin/astra-theme-antigravity`](https://github.com/Apollyonin/astra-theme-antigravity) | `mcp-stdio`, `host-enhancement` (`app-asar`) | Ad Astra // LONE TRAIL（孤星）NASA-Punk 航电主题与飞控控制台 MCP App：支持四阶段视觉与昼夜日程切换、布局密度调节、自定义启动词及一键无损 app.asar 宿主界面增强。 |
| `apollyonin__billion-context-antigravity` | `billion-context` | `1.0.1` | [`Apollyonin/billion-context-antigravity`](https://github.com/Apollyonin/billion-context-antigravity) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | 基于 ranxianglei/billion-context 使用 AI 移植的 Antigravity 插件（官方零代理安全模式）：实时监控上下文占用与缓存，提供原生 /compact 复制助手及新增类 Fork 新会话交接功能。 |
| `apollyonin__trajectory-lens-antigravity` | `trajectory-lens` | `1.1.0` | [`Apollyonin/trajectory-lens-antigravity`](https://github.com/Apollyonin/trajectory-lens-antigravity) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | 使用 AI 基于 DSH 官方轨迹功能重开发的 Antigravity 插件（官方零代理安全模式）：提供轮次/步骤台账、并行执行 DAG、子代理瀑布流、Token 与缓存分析、双会话对比、白话导读及离线 HTML/MD 导出。 |
| `asthestarsfalll__answer-card` | `answer-card` | `1.0.0` | [`Asthestarsfalll/answer-card`](https://github.com/Asthestarsfalll/answer-card) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | macOS 置顶悬浮回答卡片：当 Antigravity、DSH 或 Zed 中的 Agent 需要你批准工具调用、回答问题或回合结束时，直接在悬浮窗里一键决策、输入追问，无需切换窗口。 |
| `azwosile__agy-market` | `agy-market` | `2.2.2` | [`azwosile/agy-market`](https://github.com/azwosile/agy-market) | `sidecar-ui`, `host-enhancement` (`cdp`) | Google Antigravity 社区插件市场侧边栏，支持镜像下载校验、本地冲突检查与一键安装更新。 |
| `azwosile__agy-wallpaper-prism` | `agy-wallpaper-prism` | `2.5.1` | [`azwosile/agy-wallpaper-prism`](https://github.com/azwosile/agy-wallpaper-prism) | `sidecar-ui`, `host-enhancement` (`cdp`) | Antigravity 黑曜棱镜毛玻璃皮肤与 Wallpaper Engine 工坊（支持浮岛/平铺布局、动态取色、本地视频与创意工坊壁纸）。 |
| `bzdhyp__agy-thought-zh` | `agy-thought-zh` | `3.2.0` | [`Bzdhyp/agy-thought-zh`](https://github.com/Bzdhyp/agy-thought-zh) | `sidecar-ui`, `host-enhancement` (`cdp`) | Google Antigravity 思考摘要与步骤清单原位中文化插件：Rust/Node 双引擎伴生进程、5 套 M3 Expressive 零抖动动效、可选 OpenAI 兼容 LLM 翻译（Google 兜底）及思考区展开高度调节。 |
| `cishengfu__agy-ctx-guard` | `agy-ctx-guard` | `1.1.1` | [`cishengfu/agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard) | `mcp-stdio`, `lifecycle-hooks` | 哈基哨兵（AGY Sentinel）：零侵入、零常驻 Eager 工具的独立左侧栏运行时哨戒控制台（65KB 零依赖面板）。集成四档上下文水位预警、只读 SQLite 多会话与待决策收件箱、客观退出码交付回执及全家族开销审计（含全局 MCP 与面板体积提醒）。 |
| `cishengfu__agy-memory` | `agy-memory` | `0.10.0` | [`cishengfu/agy-memory`](https://github.com/cishengfu/agy-memory) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | 哈基秘书（AGY Memory）：KV-Cache 友好的跨工作区轻量长期记忆插件。支持 8 位短 ID 限流路标、压缩防失忆、跨区主题 [[双链]]、L3 works 超 7 天透明无损压缩与多机双向云同步、幂等凭据脱敏、借机零外流隔离及 94KB 零依赖原生面板。 |
| `cishengfu__agy-pocket` | `agy-pocket` | `0.5.0` | [`cishengfu/agy-pocket`](https://github.com/cishengfu/agy-pocket) | `mcp-stdio` | 随身哈基米（AGY Pocket）：零依赖 U 盘离线自给随身转生与借机清痕套件（78KB 零依赖面板）。支持 AES-256-GCM 加密保险箱、永久换机脱盘运行、客户端偏好白名单、近期 L3 随行、借机零落盘云拉取、默认纳管哈基搬运工账本与一键清痕还原。 |
| `cishengfu__agy-porter` | `agy-porter` | `0.1.0` | [`cishengfu/agy-porter`](https://github.com/cishengfu/agy-porter) | `global-rules`, `mcp-stdio` | 哈基搬运工（AGY Porter）：与哈基信使双层解耦的本地素材自动搬运、多盘只读存量认领防重下与个人图书馆规范入库中枢（45KB 零依赖面板 + 可脱壳无头 Worker），支持 B 站最高画质无硬上限拉取（BBDown/yt-dlp）与跨盘原子落盘。 |
| `cishengfu__agy-pulse` | `agy-pulse` | `0.4.5` | [`cishengfu/agy-pulse`](https://github.com/cishengfu/agy-pulse) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | 哈基信使（AGY Pulse）：零 Token 多源主动情报巡检（GitHub/RSS/零 Cookie B 站收藏夹·合集·视频列表/本地 Git/Gmail 受控入箱）、109KB 零依赖永久侧边栏消息流与按月冷归档，支持双模对话、一键送学、转存随笔/记忆及与哈基搬运工双向联动。 |
| `cishengfu__agy-scratchpad` | `agy-scratchpad` | `0.2.5` | [`cishengfu/agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad) | `global-rules`, `mcp-stdio` | 哈基随笔（AGY Scratchpad）：零 Hook 侧边栏双栏 Markdown 灵感与延后待办暂存本，61KB 零依赖轻量面板、无锁指纹短路轮询、归档分页、影子置顶常驻折叠小抄（对 AI 隐身）及与 agy-memory 的可选零耦合联动。 |
| `cishengfu__farsight` | `farsight` | `0.1.4` | [`cishengfu/farsight`](https://github.com/cishengfu/farsight) | `global-rules` | 哈基的远视主义（AGY Farsight）：精炼克制的 Google Antigravity 架构前瞻规则插件（常驻仅 492 字）。引导 Agent 先看终局再切稳妥最小步、低成本留扩展位、标明暂缓项、复核旧上限，排障或改约束必溯源全链路并警惕过度设计。 |
| `clearloveuzi7__agy-agency-agents` | `agy-agency-agents` | `1.8.9` | [`ClearloveUzi7/agy-agency-agents`](https://github.com/ClearloveUzi7/agy-agency-agents) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`) | 专家智能体工作台：内置 442 名中英文领域专家与 22 个专业部门，支持专家团协同（parallel/review/relay）、自带 API Key 的外部模型运行器（OpenAI/Anthropic/Gemini），以及快选与后台双视图 Sidebar 工作台。 |
| `clearloveuzi7__antigravity-auto-continue` | `auto-continue` | `0.10.0` | [`ClearloveUzi7/antigravity-auto-continue`](https://github.com/ClearloveUzi7/antigravity-auto-continue) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | 会话因临时错误、输出截断或光想不答而中断时，自动替你发送“继续”续跑；带控制台面板、自主循环、退避与防死循环护栏，中英文界面。 |
| `clearloveuzi7__hagemi-crew` | `hagemi-crew` (`PRIVILEGE_REVIEW`) | `2.4.1` | [`ClearloveUzi7/hagemi-crew`](https://github.com/ClearloveUzi7/hagemi-crew) | `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | 哈基米工程队：面向 Google Antigravity 的全链路多模型协作与省流工作台，集四档协作强度、442 位智囊、四生态 Skills 市场与项目插件池、宿主 5h 额度卡片、提示词优化、实况看板、预算硬熔断与断点续跑于一体。 |
| `curelove__agy-anchor-wheel` | `agy-anchor-wheel` | `0.20.0` | [`Curelove/agy-anchor-wheel`](https://github.com/Curelove/agy-anchor-wheel) | `sidecar-ui`, `host-enhancement` (`cdp`) | Google Antigravity 零侵入右侧栏导航增强插件：中键双侧分类轮盘、Tab 竖向层级树、0.25s 悬停快览、双向反链与自动防乱码。 |
| `cxyy5688__agy-aurora-dock` | `agy-aurora-dock` | `0.3.1` | [`CXYY5688/agy-aurora-dock`](https://github.com/CXYY5688/agy-aurora-dock) | `sidecar-ui`, `host-enhancement` (`cdp`) | Zero-Enable Ephemeral CDP 驱动的 120fps 磁吸侧边栏滑块、4 套光学流光主题、3D 棱镜停止球与运行中对话星轨+SQLite 模型角标，可与壁纸皮肤共存。 |
| `cxyy5688__agy-vcp-cards` | `agy-vcp-cards` | `0.4.1` | [`CXYY5688/agy-vcp-cards`](https://github.com/CXYY5688/agy-vcp-cards) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | 9 种物理卡片轮廓、16 套美学风格与 OKLCH 色彩引擎的 VCP 视觉卡片 MCP App，支持本地书法字体、离线 KaTeX/Mermaid、纸角暗纹与 2x PNG/手账合订本导出。 |
| `eosglyph__agy-claude-studio` | `agy-claude-studio` | `2.7.1` | [`eosglyph/agy-claude-studio`](https://github.com/eosglyph/agy-claude-studio) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | 一眼惊艳，处处顺手，把 Antigravity 打磨成你的理想工作台：Claude 原生美学与多语种全局汉化；会陪你干活的像素小螃蟹、用量热力图与丝滑动效；更有独立三栏常驻侧栏、元素周期表选模、思考滑块与任务推送，零改客户端无风险启用。 |
| `ffainy__hakiaura` | `hakiaura` | `1.5.0` | [`ffainy/Hakiaura`](https://github.com/ffainy/Hakiaura) | `sidecar-ui`, `host-enhancement` (`cdp`) | Hakiaura：Antigravity 桌面端苔藓深林暗色 UI/UX 套件，含毛玻璃边缘抽屉、分区域中英混排引擎、被动双胶囊配额 HUD、元素周期表选模、69×66 真像素/Q 版双皮肤哈基米小宠及 WebGL2 互动首页。 |
| `ffainy__hakimem` | `hakimem` | `0.2.0` | [`ffainy/Hakimem`](https://github.com/ffainy/Hakimem) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | Hakimem：基于 Node.js 25 内置 node:sqlite 的零依赖跨工作区长期记忆插件，支持全局/工作区双层隔离、七层记忆模型、首轮快照与关键词召回、自动反思提醒、长静默时间感知及 /dream 三轮整理。 |
| `helloworldgithub114__agy-cdp-keeper` | `agy-cdp-keeper` | `1.0.2` | [`HelloWorldGitHub114/agy-cdp-keeper`](https://github.com/HelloWorldGitHub114/agy-cdp-keeper) | `sidecar-ui`, `host-enhancement` (`app-asar`, `cdp`) | 自动保持 Antigravity 本机 CDP 调试端口常开（写入 app.asar 主进程入口，任意启动方式通用），并可选自动同步注入开源中文汉化；带活跃对话避让、单版本防循环保护与一键还原原版。 |
| `helloworldgithub114__agy-inline-translate` | `agy-inline-translate` | `1.0.2` | [`HelloWorldGitHub114/agy-inline-translate`](https://github.com/HelloWorldGitHub114/agy-inline-translate) | `sidecar-ui`, `host-enhancement` (`cdp`) | 在桌面端原地实时翻译 AI 思考过程、步骤计划、实时状态、新对话标题与蜂群看板；零上下文 Token 占用，支持思考折叠后台预翻译、1:1 原生字号同步，以及免 Key 翻译接口与大模型全五模块独立分流。 |
| `helloworldgithub114__agy-smart-title` | `agy-smart-title` | `0.3.4` | [`HelloWorldGitHub114/agy-smart-title`](https://github.com/HelloWorldGitHub114/agy-smart-title) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 为 Antigravity 提供自动、多语言友好的会话标题生成与跟随更新，支持随主模型 MCP 零 Key 更新、Gemini API 与 OpenAI 兼容 API。 |
| `helloworldgithub114__antigravity-dashboard` | `antigravity-dashboard` (`PRIVILEGE_REVIEW`) | `1.0.2` | [`HelloWorldGitHub114/antigravity-dashboard`](https://github.com/HelloWorldGitHub114/antigravity-dashboard) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | 零主动轮询的 Antigravity 增强版全栈用量与配额看板：支持 5h/周配额进度、本地缓存剩余额度折线与耗尽预测、TPS/TTFT/缓存命中率、上下文窗口与多模型占比、子代理树与轮次时间线、逐请求日志与 API 美元估算、客户端来源分布、只读本地安全审查与 MCP 交互页；覆盖桌面端、IDE、CLI 与中英切换。 |
| `hzltt9178__antigravity-quickdoc` | `antigravity-quickdoc` | `1.3.1` | [`hzltt9178/antigravity-quickdoc`](https://github.com/hzltt9178/antigravity-quickdoc) | `global-rules`, `sidecar-ui` | 面向 Antigravity 2.0 的纯离线、零补丁跨项目文档侧边栏：全面覆盖 Word、PPT、Excel、PDF、Markdown/KaTeX、代码与音视频预览，双击即可无损原位编辑并自动备份热刷新；内置隐藏大纲/缩略图抽屉、全格式 Ctrl+H 查找替换与 Ctrl+Click 智能跳转，划词叠加多段引用可一键直发当前对话，也支持一键唤起本机默认软件。 |
| `iilloo__antigravity-ssh-vault` | `ssh-vault` | `1.0.0` | [`iilloo/antigravity-ssh-vault`](https://github.com/iilloo/antigravity-ssh-vault) | `global-rules`, `sidecar-ui`, `mcp-stdio` | 跨平台（Windows / macOS / Linux）SSH 主机凭据保险箱与自动登录插件。AES-256-GCM 加密保存主机名、别名、IP、端口、账号、密码/私钥与跳板机，内置侧边栏可视化管理面板、MCP 服务与 CLI。 |
| `julietpersia-lmo__antigravity-file-menu` | `agy-file-menu` | `2.0.1` | [`julietpersia-lmo/antigravity-file-menu`](https://github.com/julietpersia-lmo/antigravity-file-menu) | `mcp-stdio`, `host-enhancement` (`cdp`) | 在 Antigravity 聊天与工作流中还原 Codex 桌面端右键菜单体验：支持首选编辑器行号直达、打开方式二级子菜单、在此目录打开终端、另存为、复制路径、在文件资源管理器中显示及外部网页链接右键操作。 |
| `koikoyuki__agy-gemini-companion` | `agy-gemini-companion` | `1.1.1` | [`Koikoyuki/agy-gemini-companion`](https://github.com/Koikoyuki/agy-gemini-companion) | `mcp-stdio`, `host-enhancement` (`cdp`) | 给 Claude Studio 插件加上了超有仪式感的入场动画，还带来了一只可爱的 Gemini 猫猫陪你！鼠标移到右上角会弹出「跳过动画」，移右下角还能让猫猫帮你切回 Antigravity 默认界面~ |
| `luistheabysswalker__agy-computer-use` | `agy-computer-use` (`PRIVILEGE_REVIEW`) | `0.3.27` | [`LuisTheAbysswalker/agy-computer-use`](https://github.com/LuisTheAbysswalker/agy-computer-use) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | 基于 cua-driver 的桌面操控旗舰插件：内置仿 Codex 60fps 原生悬浮 PiP（不抢焦点、自动弹出、智能捞回、静息半透明、1080p MP4 录屏、虚拟光标）、虚拟屏与 X-Ray 控件拾取，及可省 38%–71% Token 的精简 MCP 代理。 |
| `nizhiai2003__antigravity-gtasks` | `gtasks` | `0.1.1` | [`nizhiai2003/antigravity-gtasks`](https://github.com/nizhiai2003/antigravity-gtasks) | `mcp-stdio` | 零依赖 Google Tasks 插件（纯 Python 标准库 MCP + CLI + Skill）：1–2 秒一键并发批量创建、去重导入、批量修改与打勾原生 Google Tasks，直接同步显示为 Google 日历可勾选任务。 |
| `rein1t__agy-agent-team` | `agent-team` | `1.1.2` | [`rein1t/agy-agent-team`](https://github.com/rein1t/agy-agent-team) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 在 Google Antigravity 里组建一支 AI 开发团队。把编码、测试和复核分给不同成员，在同一块看板上查看任务进度、依赖关系和代码改动。支持原生成员，也可接入第三方模型。 |
| `rimesekai__antigravity-file-preview` | `file-preview` | `0.5.8` | [`rimesekai/antigravity-file-preview`](https://github.com/rimesekai/antigravity-file-preview) | `global-rules`, `sidecar-ui` | Antigravity 侧边栏高保真本地文件预览器，支持 PPTX、Word、Excel/CSV、>20MB 流式 PDF 与音视频（MP4/WebM/MP3/FLAC）、全格式图片及 HTML 沙箱预览。 |
| `scourgestorm1__codex-hub` | `codex-hub` | `0.2.2` | [`ScourgeStorm1/codex-hub`](https://github.com/ScourgeStorm1/codex-hub) | `global-rules`, `sidecar-ui`, `mcp-stdio` | 以 LLM + Harness 理念让 Antigravity 自主判断何时、如何协同本机无头 OpenAI codex-cli：按价值与 Token ROI 主动分工（异构去锚定审查、并行工作树开发、热缓存续聊与原地分叉），配 OS 级 SQLite 写锁与三栏可视化监工台。 |
| `sparkbubble__agy-soul` | `agy-soul` | `1.0.2` | [`SparkBubble/agy-soul`](https://github.com/SparkBubble/agy-soul) | `sidecar-ui`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Antigravity 原生灵魂人格插件：零依赖纯 Markdown 角色/用户卡、零 Token Soul Studio 侧栏面板、表里分层代码护盾与三层灵魂记忆手账。 |
| `vort3x-k__agy-stickers` | `agy-stickers` | `1.2.1` | [`Vort3x-k/agy-stickers`](https://github.com/Vort3x-k/agy-stickers) | `global-rules`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | 纯本地中英双向斗图与个人表情包 MCP App：AI 按语境 0 图片 Token/0 工具卡自动用你的表情回复，你用 Alt+E 弹窗或微信风打字语义联想发原速 GIF 回怼；拖入本地表情包文件夹自动四级去重 + 16 图合一 4×4 PNG 免 Key 识图，自带 4 张 CC0 示例、零改包 Sidecar+CDP / 可逆 ASAR 三档可选、doctor 自愈与 62 项 5 路 CI 测试。 |
| `wain1911__agy-notify` | `agy-notify` | `1.1.2` | [`wain1911/agy-notify`](https://github.com/wain1911/agy-notify) | `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Antigravity 桌面消息提醒、原生提示音与 Discord/Bark/Gotify/Webhook 通知转发插件。 |
| `weiplwei__ai-agent-studio` | `antigravity-studio` | `1.0.9` | [`weiplwei/ai-agent-studio`](https://github.com/weiplwei/ai-agent-studio) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | AI Agent Studio 反重力 Q版虚拟工作室：四层星光娃娃屋 2.5D 等距视角多智能体虚拟公司与原生侧栏面板，支持任务自动展开侧栏、CrossPet 角色立绘、真实会话/Hook 数据驱动、纪念品与摸鱼统计持久化、零私有推理泄露与零额外模型消耗。 |
| `xiaolan152__slash-translator` | `slash-translator` | `0.1.0` | [`xiaolan152/slash-translator`](https://github.com/xiaolan152/slash-translator) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | 将 Antigravity中/斜杠命令的用途提示统一翻译，支持面板置顶瞬切、菜单精简短标签、智能总结、无损备份与一键还原。 |
| `yuezhu114__agy-novel-forge` | `novel-forge` | `1.11.1` | [`yuezhu114/agy-novel-forge`](https://github.com/yuezhu114/agy-novel-forge) | `sidecar-ui`, `mcp-stdio` | Antigravity 中文长篇写作工程插件（移植自 dsh-novel-forge）：24 个 novel_* 硬门禁/账本/审计 MCP 工具 + Sidecar 侧栏工作台 + /novel 写作技能。 |
| `yuhuan-dev__antigravity-usage-monitor` | `usage-monitor` (`PRIVILEGE_REVIEW`) | `1.6.4` | [`yuhuan-dev/antigravity-usage-monitor`](https://github.com/yuhuan-dev/antigravity-usage-monitor) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | Antigravity 全客户端用量监控：实时 TPS/TTFT/费用、10 类上下文构成、四池额度追踪与租约预占、子代理/Swarm 隔离、历史趋势热力图与项目归因排行、调用明细异常筛选、xlsx 报表导出、跨端会话迁移、按模型上下文限制。覆盖 Desktop 顶栏胶囊与侧栏、IDE 胶囊、CLI statusLine 及独立 Web，不修改 app.asar，无 npm 依赖。 |
| `yukikaguraa__agy-archive-manager` | `archive-manager` | `2.6.1` | [`YukiKaguraA/agy-archive-manager`](https://github.com/YukiKaguraA/agy-archive-manager) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Google Antigravity 原生会话与归档管理插件：支持分类检索、完整记录免恢复预览、超长自动折叠、原地归档/恢复撤回与导出 Markdown。 |
| `yunjuanyunshu114-byte__antigravity-observer` | `gemini-neko-cockpit` (`TAG_MUTATION_BLOCKED`) | `1.4.0` | [`yunjuanyunshu114-byte/antigravity-observer`](https://github.com/yunjuanyunshu114-byte/antigravity-observer) | `sidecar-ui`, `host-enhancement` (`app-asar`) | Google Antigravity 2.0 应用内右下角 Gemini 猫娘桌面挂件与上下文 Token / 缓存命中率 / 模型额度实时观察台。 |
| `zou172866__agy-dart` | `agy-dart` (`PRIVILEGE_REVIEW`) | `1.20.2` | [`zou172866/Antigravity-agy-dart`](https://github.com/zou172866/Antigravity-agy-dart) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Antigravity 全合一低延迟加速、KV-Cache 保护、上下文窗口守卫与 Sidecar 卡死看门狗面板插件。 |
<!-- CATALOG-TABLE:END -->

---

## 提交你的插件

支持纯 Markdown 技能/规则、Sidebar 侧边栏、任意语言 MCP 服务以及 CDP / `app.asar` 宿主界面增强插件，无需发布到 npm。完整步骤与模板见 **[申请收录插件教程 (`docs/SUBMISSION_GUIDE.md`)](./docs/SUBMISSION_GUIDE.md)**。

### 三种收录方式

- **Track 1 官方认证目录（推荐）**：在 `data/plugins/` 新增 1 个 YAML 文件并提交 PR；合并后系统每 30 分钟自动同步新 SemVer Release，后续发版无需再提 PR。
- **Track 2 社区自动发现**：为公开仓库添加 `antigravity-plugin` Topic（或使用标准 `plugin.json` / `.antigravity-plugin/plugin.json` 布局），系统每 6 小时自动发现并索引。
- **Tier-0 社区提名**：无需写 YAML 或提 PR，直接填写 [提名 Issue 表单](./.github/ISSUE_TEMPLATE/nominate-plugin.yml) 即可自动校验并收录到 Track 2。

### Track 1 快速示例

新建 `data/plugins/<owner>__<repo>.yml`（Monorepo 子目录使用 `<owner>__<repo>--<subpath>.yml`）：

```yaml
url: https://github.com/author/my-agy-plugin
pluginRoot: .
category: productivity
description:
  zh: 插件简体中文功能简介（2–240 字）。
  en: Concise English summary of the plugin (2–300 chars).
```

- `plugin.json` 遵循官方 v1 15 字段规范，图标 `logo` 使用包内相对路径（`<= 2 MB`）。
- 推荐附带 `README.zh-CN.md` / `README.en.md`，市场详情页会自动按语言展示。
- 如附带预构建 Release `.tar.gz`/`.tgz` 资产，仓库仅需 `>= 1` 次非空提交（纯源码 Tag 提交需 `>= 3` 次）；新仓库满 24 小时后自动合入。

---

## 本地命令

需要 **Node.js >= 22.0.0**（零外部 npm 运行时依赖）。

```bash
npm run validate                                       # 校验 data/plugins/*.yml
npm run sync:readme                                    # 同步更新 README 收录表
npm run build                                          # 编译 dist/ 静态目录与图标
npm test                                               # 运行全部单元测试
node scripts/check-submission.mjs data/plugins/xxx.yml # 本地自检单个提交文件
```

---

## 相关文档与许可证

- [申请收录插件教程 (`docs/SUBMISSION_GUIDE.md`)](./docs/SUBMISSION_GUIDE.md) · [English Guide (`docs/SUBMISSION_GUIDE.en.md`)](./docs/SUBMISSION_GUIDE.en.md)
- [目录架构与 CI 规范 (`AGENTS.md`)](./AGENTS.md) · [跨仓库协议 (`../AGENTS.md`)](../AGENTS.md)
- 许可证：[MIT License](./LICENSE)
