<div align="center">

# AGY Market Catalog (`agy-market-catalog`)

**Official Community Plugin Catalog & Automated Index for Google Antigravity**

[简体中文](./README.md) · **English** · [Submission Guide](./docs/SUBMISSION_GUIDE.en.md) · [AGY Market Client](https://github.com/azwosile/agy-market) · [Architecture & CI Spec](./AGENTS.md)

</div>

This repository is the official plugin registry for [AGY Market](https://github.com/azwosile/agy-market). GitHub Actions automatically validates submissions, syncs new releases, and publishes static indexes to GitHub Pages ([`index.json`](https://azwosile.github.io/agy-market-catalog/index.json) · [`unverified-index.json`](https://azwosile.github.io/agy-market-catalog/unverified-index.json)).

---

## Install AGY Market Client

```bash
# Cross-platform (recommended, requires Node.js >= 22.0.0)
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

## Verified Plugins (Track 1)

> Generated automatically by `scripts/sync-readme-tables.mjs`.

<!-- CATALOG-TABLE:START -->
| Catalog ID | Canonical Name | Version | GitHub Repository | Capability Badges | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `a16nights__antigravity-astral-quest` | `sweetquest` | `0.1.14` | [`A16Nights/antigravity-astral-quest`](https://github.com/A16Nights/antigravity-astral-quest) | `global-rules`, `sidecar-ui`, `mcp-stdio` | AstralQuest (Beta): zero-dependency Windows multi-game daily scheduler, visual workflow studio, and gacha Gantt calendar with 5-engine config editors, stall guards, WinRT OCR auto-skip, and PNG daily reports. |
| `a16nights__antigravity-azure-compass` | `agent-presets` | `1.8.4` | [`A16Nights/antigravity-azure-compass`](https://github.com/A16Nights/antigravity-azure-compass) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Azure Compass: Agent preset hub, live global AGENTS.md editor with snapshot rollback, and context-window monitor with auto /compact dispatch and external model anti-drift guards. |
| `a16nights__antigravity-azure-corridor` | `azure-corridor` (`TAG_MUTATION_BLOCKED`) | `1.2.3` | [`A16Nights/antigravity-azure-corridor`](https://github.com/A16Nights/antigravity-azure-corridor) | `sidecar-ui`, `mcp-stdio` | Azure Corridor: 100% native Antigravity 2.35+ ConversationService and workspace manager with FTS5 full-text search, two-way groups/tags/archive sync, and cross-workspace session transfer. |
| `a16nights__antigravity-azure-drop` | `azure-drop` | `1.1.3` | [`A16Nights/antigravity-azure-drop`](https://github.com/A16Nights/antigravity-azure-drop) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | Azure Drop: zero-patch Antigravity input enhancer via local CDP, offering drag/paste native file chips, lossless PNG screenshot capture with lightbox preview, and breadcrumb context menus. |
| `a16nights__antigravity-azure-lens` | `azure-lens` | `1.1.3` | [`A16Nights/antigravity-azure-lens`](https://github.com/A16Nights/antigravity-azure-lens) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Azure Lens (Beta): zero-dependency multi-account Gemini web co-pilot and native sidebar plugin with isolated browser profiles, silent MCP local file review, and Deep Research dispatch. |
| `a16nights__antigravity-azure-orbit` | `azure-orbit` | `1.1.8` | [`A16Nights/antigravity-azure-orbit`](https://github.com/A16Nights/antigravity-azure-orbit) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | Azure Orbit: mount external LLM APIs (DeepSeek, OpenAI, Anthropic, OpenRouter, Ollama) directly into Antigravity native model selector with hot-reload and 2.32+ to 2.35+ patch tools. |
| `a16nights__antigravity-azure-wand` | `azure-wand` | `1.8.0` | [`A16Nights/antigravity-azure-wand`](https://github.com/A16Nights/antigravity-azure-wand) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | Azure Wand: low-intrusion Windows desktop and web automation plugin with 26 UIA/OCR/CDP tools, a 15-state non-intrusive dynamic AI cursor, glass thought HUDs, and instant hotkeys. |
| `a16nights__antigravity-external-orchestrator` | `external-orchestrator` | `1.10.2` | [`A16Nights/antigravity-external-orchestrator`](https://github.com/A16Nights/antigravity-external-orchestrator) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | External Orchestrator: zero-dependency multi-provider LLM task router for Antigravity with custom worker profiles, fallback chains, circuit breakers, and a live sidecar console. |
| `a16nights__antigravity-lanxi-memory` | `lanxi-memory` | `2.12.1` | [`A16Nights/antigravity-lanxi-memory`](https://github.com/A16Nights/antigravity-lanxi-memory) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Lanxi Memory: local-first 5-layer Markdown cognitive graph with SQLite CJK FTS5 search, tidal forgetting curves, hard-protection guards, and the Tidal Starfield visual workbench. |
| `a16nights__antigravity-soul-md` | `soul-md` | `2.9.4` | [`A16Nights/antigravity-soul-md`](https://github.com/A16Nights/antigravity-soul-md) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Soul.md Studio: multi-persona card switcher, per-workspace persona binding, PreInvocation anti-drift identity anchors, and layered per-persona Markdown memory (core.md + topics/*.md). |
| `a16nights__antigravity-think-zh` | `think-zh` | `1.4.5` | [`A16Nights/antigravity-think-zh`](https://github.com/A16Nights/antigravity-think-zh) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Think-ZH: toggle model internal reasoning language between Simplified Chinese and default English with dual-channel static rules, smart PreInvocation hooks, and live directive preview. |
| `alwayslikehaimeng__agy-archive-manager` | `agy-archive-manager` | `1.0.4` | [`Alwayslikehaimeng/agy-archive-manager`](https://github.com/Alwayslikehaimeng/agy-archive-manager) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | Native archive manager embedded in Antigravity Settings (Local Extensions) with archived-day tracking, disk usage, batch unarchive/delete, and scheduled auto-cleanup. |
| `apollyonin__astra-theme-antigravity` | `ad-astra-studio` | `4.5.0` | [`Apollyonin/astra-theme-antigravity`](https://github.com/Apollyonin/astra-theme-antigravity) | `mcp-stdio`, `host-enhancement` (`app-asar`) | Ad Astra // LONE TRAIL NASA-Punk avionics theme & Flight Control Studio MCP App for Antigravity: four orbital phases, circadian schedules, density controls, custom epigraphs, and reversible app.asar host UI enhancement. |
| `apollyonin__billion-context-antigravity` | `billion-context` | `1.0.1` | [`Apollyonin/billion-context-antigravity`](https://github.com/Apollyonin/billion-context-antigravity) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | AI-assisted Antigravity port of ranxianglei/billion-context in Official Safe Mode: transcript-based context & cache telemetry, native /compact copy helper, and added fork-like Fresh Session Handoff. |
| `apollyonin__trajectory-lens-antigravity` | `trajectory-lens` | `1.1.0` | [`Apollyonin/trajectory-lens-antigravity`](https://github.com/Apollyonin/trajectory-lens-antigravity) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | AI-assisted Antigravity plugin re-implemented from DSH official trajectory features (Official Safe Mode): turn/step ledger, parallel execution DAG, subagent waterfall, token/cache analytics, compare, and offline export. |
| `asthestarsfalll__answer-card` | `answer-card` | `1.0.0` | [`Asthestarsfalll/answer-card`](https://github.com/Asthestarsfalll/answer-card) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | macOS always-on-top answer card for Antigravity, DSH and Zed: approve tool calls, answer agent questions and follow up on turn completion from a floating window. |
| `azwosile__agy-market` | `agy-market` | `2.2.2` | [`azwosile/agy-market`](https://github.com/azwosile/agy-market) | `sidecar-ui`, `host-enhancement` (`cdp`) | Community plugin marketplace Sidebar panel & CLI for Google Antigravity with SHA-256 archive verification, conflict checks, and one-click updates. |
| `azwosile__agy-wallpaper-prism` | `agy-wallpaper-prism` | `2.5.1` | [`azwosile/agy-wallpaper-prism`](https://github.com/azwosile/agy-wallpaper-prism) | `sidecar-ui`, `host-enhancement` (`cdp`) | Obsidian Prism glass skin and Wallpaper Engine studio for Antigravity with Floating Island layouts, dynamic accent tinting, and Ctrl+Alt+W controls. |
| `bzdhyp__agy-thought-zh` | `agy-thought-zh` | `3.2.0` | [`Bzdhyp/agy-thought-zh`](https://github.com/Bzdhyp/agy-thought-zh) | `sidecar-ui`, `host-enhancement` (`cdp`) | In-place Chinese translator for Google Antigravity thinking blocks, step checklists, and status labels, featuring a Rust/Node dual-engine sidecar, 5 M3 Expressive reveal animations, optional OpenAI-compatible LLM with Google fallback, and configurable thinking height. |
| `cishengfu__agy-ctx-guard` | `agy-ctx-guard` | `1.1.1` | [`cishengfu/agy-ctx-guard`](https://github.com/cishengfu/agy-ctx-guard) | `mcp-stdio`, `lifecycle-hooks` | Zero-intrusion, zero-eager-tool standalone runtime sentinel (65KB zero-dep panel) for Antigravity: dual-gauge context watermark alerts, read-only SQLite multi-session & decision inbox, objective exit-code receipts, and full baseline auditing (rules, skills, global MCP, and panel size alerts). |
| `cishengfu__agy-memory` | `agy-memory` | `0.10.0` | [`cishengfu/agy-memory`](https://github.com/cishengfu/agy-memory) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | KV-Cache-friendly cross-workspace long-term memory for Antigravity with compact short-ID roadmaps, compact recovery, [[wiki-linked]] topics, automatic >7d L3 works lossless compression & multi-device sync, idempotent redaction, guest isolation, and a 94KB zero-dep dashboard. |
| `cishengfu__agy-pocket` | `agy-pocket` | `0.5.0` | [`cishengfu/agy-pocket`](https://github.com/cishengfu/agy-pocket) | `mcp-stdio` | Zero-dependency USB offline-capable Antigravity migration and guest-mode cleanup suite (78KB zero-dep panel) with AES-256-GCM vault encryption, disk-free migration, client preference sync, recent L3 carry, diskless cloud pull, agy-porter ledger sync, and delta merge-back. |
| `cishengfu__agy-porter` | `agy-porter` | `0.2.0` | [`cishengfu/agy-porter`](https://github.com/cishengfu/agy-porter) | `global-rules`, `mcp-stdio` | Decoupled local media porter, multi-drive read-only archive adopter, and personal library ingest hub for Antigravity (45KB zero-dep panel + standalone headless worker) with uncapped max-quality Bilibili fetching (BBDown/yt-dlp) and atomic cross-drive archiving. |
| `cishengfu__agy-pulse` | `agy-pulse` | `0.4.6` | [`cishengfu/agy-pulse`](https://github.com/cishengfu/agy-pulse) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | Zero-token multi-source intelligence poller (GitHub, RSS, cookie-free Bilibili favorites/seasons/series, local Git, Gmail ingest) with a 109KB zero-dep sidebar feed, monthly cold archive, dual-mode chat, learning triage, and agy-porter two-way linkage. |
| `cishengfu__agy-scratchpad` | `agy-scratchpad` | `0.2.5` | [`cishengfu/agy-scratchpad`](https://github.com/cishengfu/agy-scratchpad) | `global-rules`, `mcp-stdio` | Zero-hook dual-pane Markdown scratchpad sidebar for Antigravity featuring a 61KB zero-dep panel, lock-free fingerprint polling, paginated archive, hidden shadow-pinned cheat sheets, and optional decoupled sync with agy-memory. |
| `cishengfu__farsight` | `farsight` | `0.1.4` | [`cishengfu/farsight`](https://github.com/cishengfu/farsight) | `global-rules` | Concise architectural foresight rules for Google Antigravity (only 492 chars baseline): align on end-state before slicing the smallest step, leave low-cost extension doors, state explicit deferrals, re-verify legacy limits, trace full causal chains, and guard against YAGNI. |
| `clearloveuzi7__agy-agency-agents` | `agy-agency-agents` | `1.8.9` | [`ClearloveUzi7/agy-agency-agents`](https://github.com/ClearloveUzi7/agy-agency-agents) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`) | Agency Agents workbench: 442 curated domain experts across 22 divisions with parallel/review/relay team orchestration, bring-your-own-key external model runners (OpenAI/Anthropic/Gemini), and a fast-pick plus full Sidebar workbench. |
| `clearloveuzi7__antigravity-auto-continue` | `auto-continue` | `0.10.0` | [`ClearloveUzi7/antigravity-auto-continue`](https://github.com/ClearloveUzi7/antigravity-auto-continue) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | Auto-resumes stalled Antigravity sessions after transient errors, truncated output, or thought-only turns. Dashboard, autonomous loop, backoff and loop guards, bilingual UI. |
| `clearloveuzi7__hagemi-crew` | `hagemi-crew` (`PRIVILEGE_REVIEW`) | `2.4.1` | [`ClearloveUzi7/hagemi-crew`](https://github.com/ClearloveUzi7/hagemi-crew) | `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | HaGemi Crew — All-in-one multi-model orchestration & token-saving studio for Google Antigravity with 4-tier collaboration, 442 experts, 4-ecosystem Skills market & project skill pool, host 5h quota card, prompt optimizer, live board, budget guard, and auto-continue. |
| `curelove__agy-anchor-wheel` | `agy-anchor-wheel` | `0.20.0` | [`Curelove/agy-anchor-wheel`](https://github.com/Curelove/agy-anchor-wheel) | `sidecar-ui`, `host-enhancement` (`cdp`) | Non-overwriting Antigravity side-pane enhancer with hold-release Bilateral Category Wheel, Tab vertical-ancestor tree, 0.25s fast previews, Obsidian backlinks, and auto-encoding repair. |
| `cxyy5688__agy-aurora-dock` | `agy-aurora-dock` | `0.3.1` | [`CXYY5688/agy-aurora-dock`](https://github.com/CXYY5688/agy-aurora-dock) | `sidecar-ui`, `host-enhancement` (`cdp`) | Zero-Enable Ephemeral CDP UI enhancement featuring a 120fps magnetic sidebar dock, 4 optical aura themes, 3D prism stop orb, and running star-orbit + live SQLite model badge. |
| `cxyy5688__agy-vcp-cards` | `agy-vcp-cards` | `0.4.1` | [`CXYY5688/agy-vcp-cards`](https://github.com/CXYY5688/agy-vcp-cards) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | Tactile VCP visual cards MCP App with 9 physical silhouettes, 16 styles, OKLCH palette engine, local calligraphy fonts, offline KaTeX/Mermaid, paper ornaments, and 2x PNG/anthology export. |
| `eosglyph__agy-claude-studio` | `agy-claude-studio` | `2.7.1` | [`eosglyph/agy-claude-studio`](https://github.com/eosglyph/agy-claude-studio) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Stunning at first glance, effortless everywhere—turn Antigravity into your ideal workspace: Claude aesthetics & multi-lang i18n, pixel crab, usage heatmaps & smooth motion, plus a persistent 3-column dock, periodic model picker, effort slider & alerts, zero client patches. |
| `ffainy__hakiaura` | `hakiaura` | `1.6.0` | [`ffainy/Hakiaura`](https://github.com/ffainy/Hakiaura) | `sidecar-ui`, `host-enhancement` (`cdp`) | Mossy deep-forest dark UI/UX suite for Antigravity desktop with frosted edge drawer, zoned CJK/Latin typography engine, zero-polling quota HUD, periodic-table model picker, pixel/chibi Hakimi mascot, and WebGL2 interactive home stage. |
| `ffainy__hakimem` | `hakimem` | `0.3.0` | [`ffainy/Hakimem`](https://github.com/ffainy/Hakimem) | `global-rules`, `mcp-stdio`, `lifecycle-hooks` | Zero-dependency cross-workspace long-term memory plugin for Antigravity built on Node.js 25 native node:sqlite, featuring global/workspace dual-DB isolation, 7-layer memory, keyword recall, deferred reflection, idle time sense, and /dream consolidation. |
| `helloworldgithub114__agy-cdp-keeper` | `agy-cdp-keeper` | `1.0.2` | [`HelloWorldGitHub114/agy-cdp-keeper`](https://github.com/HelloWorldGitHub114/agy-cdp-keeper) | `sidecar-ui`, `host-enhancement` (`app-asar`, `cdp`) | Automatically keeps Antigravity's local CDP debugging port enabled across updates via app.asar main-entry injection (works with any launcher), with optional upstream Chinese localization sync, active-conversation deferral, single-version fuse, and one-click restore. |
| `helloworldgithub114__agy-inline-translate` | `agy-inline-translate` | `1.0.2` | [`HelloWorldGitHub114/agy-inline-translate`](https://github.com/HelloWorldGitHub114/agy-inline-translate) | `sidecar-ui`, `host-enhancement` (`cdp`) | Inline real-time translator for Google Antigravity Desktop thinking traces, step plans, live focus status, new conversation titles, and Swarm boards — zero context tokens, zero app.asar patching, background thinking pre-translation, and per-module routing across keyless Bing/Google, DeepL/DeepLX, LibreTranslate, OpenAI-compatible, Gemini, and Anthropic APIs. |
| `helloworldgithub114__agy-smart-title` | `agy-smart-title` | `0.3.4` | [`HelloWorldGitHub114/agy-smart-title`](https://github.com/HelloWorldGitHub114/agy-smart-title) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Automatic, multilingual conversation title generation and follow-up updates for Antigravity via Main-Model MCP, Gemini API, or OpenAI-compatible APIs. |
| `helloworldgithub114__antigravity-dashboard` | `antigravity-dashboard` (`PRIVILEGE_REVIEW`) | `1.0.2` | [`HelloWorldGitHub114/antigravity-dashboard`](https://github.com/HelloWorldGitHub114/antigravity-dashboard) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`app-asar`, `cdp`) | Zero-polling enhanced full-stack Antigravity usage & quota dashboard: 5h/weekly quota tracking with local-cache trend chart & exhaustion forecast, live TPS/TTFT/cache hit rate, context window & model mix, subagent tree & timeline, per-request logs & API USD estimates, client source breakdown, read-only local safety audit, and MCP UI across Desktop, IDE, and CLI (EN/ZH). |
| `hzltt9178__antigravity-quickdoc` | `antigravity-quickdoc` | `1.3.1` | [`hzltt9178/antigravity-quickdoc`](https://github.com/hzltt9178/antigravity-quickdoc) | `global-rules`, `sidecar-ui` | Offline, zero-patch cross-project document sidecar for Antigravity 2.0 (Word, PPT, Excel, PDF, Markdown/KaTeX, code & media). Double-click for lossless editing with auto-backup and live reload, plus outline drawers, Ctrl+H replace, Ctrl+Click jump, multi-quote chat send, and native open. |
| `iilloo__antigravity-ssh-vault` | `ssh-vault` | `1.0.0` | [`iilloo/antigravity-ssh-vault`](https://github.com/iilloo/antigravity-ssh-vault) | `global-rules`, `sidecar-ui`, `mcp-stdio` | Cross-platform (Windows / macOS / Linux) AES-256-GCM encrypted SSH host vault, MCP server, CLI, and Sidebar UI plugin for automatic SSH/SFTP login without repeating credentials. |
| `julietpersia-lmo__antigravity-file-menu` | `agy-file-menu` | `2.0.1` | [`julietpersia-lmo/antigravity-file-menu`](https://github.com/julietpersia-lmo/antigravity-file-menu) | `mcp-stdio`, `host-enhancement` (`cdp`) | Codex-style right-click context menu for Google Antigravity on Windows: jump to line in preferred editor, Open With submenu, open terminal in directory, Save As, copy path, reveal in File Explorer, and external web link actions. |
| `koikoyuki__agy-gemini-companion` | `agy-gemini-companion` | `1.1.1` | [`Koikoyuki/agy-gemini-companion`](https://github.com/Koikoyuki/agy-gemini-companion) | `mcp-stdio`, `host-enhancement` (`cdp`) | Brings a charming startup intro animation to Claude Studio, plus an adorable Gemini Cat to keep you company! Hover top-right to skip, or slide to bottom-right to play a cute animation and hop back to the default Antigravity UI~ |
| `luistheabysswalker__agy-computer-use` | `agy-computer-use` (`PRIVILEGE_REVIEW`) | `0.3.27` | [`LuisTheAbysswalker/agy-computer-use`](https://github.com/LuisTheAbysswalker/agy-computer-use) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | Desktop Computer Use plugin built on cua-driver: Codex-style 60fps native Floating PiP (auto-pop, zero focus hijack, Smart Rescue, ghost opacity, 1080p MP4 recording, virtual cursor), virtual displays, X-Ray AX Picker, host-themed Settings & lean MCP proxy (-38%–71% tokens). |
| `nizhiai2003__antigravity-gtasks` | `gtasks` | `0.1.1` | [`nizhiai2003/antigravity-gtasks`](https://github.com/nizhiai2003/antigravity-gtasks) | `mcp-stdio` | Zero-dependency Google Tasks plugin (pure Python stdlib MCP + CLI + Skill) for Antigravity — batch-create, deduplicate, bulk-update, and check off native Google Tasks synced directly into Google Calendar in seconds. |
| `rein1t__agy-agent-team` | `agent-team` | `1.2.0` | [`rein1t/agy-agent-team`](https://github.com/rein1t/agy-agent-team) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Build an AI development team in Google Antigravity. Assign coding, testing, and review tasks to native agents or optional third-party models. A shared board shows who’s working on what, which tasks are blocked, and what changed in the code. |
| `rimesekai__antigravity-file-preview` | `file-preview` | `0.5.8` | [`rimesekai/antigravity-file-preview`](https://github.com/rimesekai/antigravity-file-preview) | `global-rules`, `sidecar-ui` | High-fidelity Antigravity sidebar preview for PPTX, Word, Excel/CSV, >20MB HTTP Range streaming PDF & audio/video (MP4/WebM/MP3/FLAC), all image formats, and HTML. |
| `scourgestorm1__codex-hub` | `codex-hub` | `0.2.2` | [`ScourgeStorm1/codex-hub`](https://github.com/ScourgeStorm1/codex-hub) | `global-rules`, `sidecar-ui`, `mcp-stdio` | LLM + Harness plugin letting Antigravity autonomously decide when and how to collaborate with local headless OpenAI codex-cli by Token ROI — anti-anchoring code review, parallel worktrees, warm-cache resumes/forks, OS SQLite locks, and a live sidecar monitor. |
| `sparkbubble__agy-soul` | `agy-soul` | `1.0.3` | [`SparkBubble/agy-soul`](https://github.com/SparkBubble/agy-soul) | `sidecar-ui`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Native Antigravity persona & soul memory plugin: zero-dependency pure Markdown cards, zero-token Soul Studio sidebar, artifact purity shield, and 3-layer soul journal. |
| `vort3x-k__agy-stickers` | `agy-stickers` | `1.3.0` | [`Vort3x-k/agy-stickers`](https://github.com/Vort3x-k/agy-stickers) | `global-rules`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`app-asar`, `cdp`) | Local-first bilingual meme & GIF chat MCP App (EN/ZH): 0-token/0-tool-card AI replies with anti-repeat rotation and per-sticker frequency controls; full-speed GIFs via Alt+E or EN/ZH semantic type-to-suggest. Folder drag-drop, sticker-sheet splitter with draggable cuts, marquee multi-select, 4-stage dedup, Fast/Precision 16-in-1 no-key tagging, zero-patch Sidecar+CDP / reversible ASAR, doctor repair, 127 tests. |
| `wain1911__agy-notify` | `agy-notify` | `1.1.2` | [`wain1911/agy-notify`](https://github.com/wain1911/agy-notify) | `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Desktop alerts with Antigravity default sound, anti-disturb quiet rules, focus auto-dismiss, and Discord/Bark/Gotify/Webhook forwarding. |
| `weiplwei__ai-agent-studio` | `antigravity-studio` | `1.0.9` | [`weiplwei/ai-agent-studio`](https://github.com/weiplwei/ai-agent-studio) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | AI Agent Studio (Antigravity Edition): a 4-floor Starlight Dollhouse 2.5D isometric Q-version multi-agent virtual studio and native Sidecar panel with auto-opening side pane, full CrossPet sprites, real transcript/hook tracking, persistent souvenirs & lounge stats, zero thinking leakage, and zero extra model token cost. |
| `xiaolan152__slash-translator` | `slash-translator` | `0.1.0` | [`xiaolan152/slash-translator`](https://github.com/xiaolan152/slash-translator) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | Automatically translates Antigravity / slash command descriptions across plugins, skills, workflows, and built-in skills into multiple languages with a top-bar switcher, compact/summary modes, and byte-exact rollback. |
| `yuezhu114__agy-novel-forge` | `novel-forge` | `1.11.1` | [`yuezhu114/agy-novel-forge`](https://github.com/yuezhu114/agy-novel-forge) | `sidecar-ui`, `mcp-stdio` | Engineering guardrails for long-form Chinese fiction in Antigravity (ported from dsh-novel-forge), featuring 24 novel_* MCP tools, hard gates, ledgers, /novel skill, and a Sidecar workbench. |
| `yuhuan-dev__antigravity-usage-monitor` | `usage-monitor` (`PRIVILEGE_REVIEW`) | `1.6.4` | [`yuhuan-dev/antigravity-usage-monitor`](https://github.com/yuhuan-dev/antigravity-usage-monitor) | `sidecar-ui`, `mcp-stdio`, `host-enhancement` (`cdp`) | Full-stack Antigravity monitor: live TPS/TTFT/cost, 10-category context, four-pool quota with lease reservation, subagent/Swarm isolation, trend heatmaps, project rankings, anomaly filters, xlsx export, session migration and per-model context limits. Desktop/IDE capsule, CLI statusLine and web. |
| `yukikaguraa__agy-archive-manager` | `archive-manager` | `2.6.1` | [`YukiKaguraA/agy-archive-manager`](https://github.com/YukiKaguraA/agy-archive-manager) | `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks`, `host-enhancement` (`cdp`) | Native session & archive manager for Google Antigravity with full-text search, full-transcript preview, auto-collapse, instant archive/restore with undo, and Markdown export. |
| `yunjuanyunshu114-byte__antigravity-observer` | `gemini-neko-cockpit` (`TAG_MUTATION_BLOCKED`) | `1.4.0` | [`yunjuanyunshu114-byte/antigravity-observer`](https://github.com/yunjuanyunshu114-byte/antigravity-observer) | `sidecar-ui`, `host-enhancement` (`app-asar`) | In-app Gemini Neko companion widget and live context window, prompt-cache hit rate, and model quota observer cockpit for Antigravity 2.0. |
| `zou172866__agy-dart` | `agy-dart` (`PRIVILEGE_REVIEW`) | `1.20.2` | [`zou172866/Antigravity-agy-dart`](https://github.com/zou172866/Antigravity-agy-dart) | `global-rules`, `sidecar-ui`, `mcp-stdio`, `lifecycle-hooks` | All-in-one Antigravity latency accelerator, KV-cache protector, SQLite FTS5 context-window guard, and live Sidecar dashboard. |
<!-- CATALOG-TABLE:END -->

---

## Submit Your Plugin

Language-agnostic: pure Markdown skills/rules, Sidebar panels, MCP servers in any language, and CDP / `app.asar` host UI enhancements are all welcome—no npm publication required. See the **[Plugin Submission Guide (`docs/SUBMISSION_GUIDE.en.md`)](./docs/SUBMISSION_GUIDE.en.md)** for full templates and details.

### Three Ways to Get Listed

- **Track 1 Verified Catalog (Recommended)**: Add 1 YAML file under `data/plugins/` and open a PR. Once merged, new SemVer releases sync automatically every 30 minutes with zero future PRs.
- **Track 2 Community Auto-Discovery**: Add the `antigravity-plugin` GitHub topic (or use standard `plugin.json` / `.antigravity-plugin/plugin.json` layouts) to be indexed automatically every 6 hours.
- **Tier-0 Community Nomination**: Open a [Nomination Issue](./.github/ISSUE_TEMPLATE/nominate-plugin.yml) with the repository URL to validate and index directly into Track 2.

### Track 1 Quick Example

Create `data/plugins/<owner>__<repo>.yml` (or `<owner>__<repo>--<subpath>.yml` for monorepos):

```yaml
url: https://github.com/author/my-agy-plugin
pluginRoot: .
category: productivity
description:
  zh: 插件简体中文功能简介（2–240 字）。
  en: Concise English summary of the plugin (2–300 chars).
```

- `plugin.json` follows the official v1 15-field schema, with `logo` as a relative asset path (`<= 2 MB`).
- Include `README.zh-CN.md` / `README.en.md` for automatic bilingual documentation in the market drawer.
- Repositories with a prebuilt Release `.tar.gz`/`.tgz` asset require `>= 1` non-empty commit (source-only tags require `>= 3`); new repositories auto-merge once 24 hours old.

---

## Local Commands

Requires **Node.js >= 22.0.0** (zero runtime npm dependencies).

```bash
npm run validate                                       # Validate data/plugins/*.yml
npm run sync:readme                                    # Sync Track 1 README tables
npm run build                                          # Build dist/ catalog artifacts & icons
npm test                                               # Run all unit tests
node scripts/check-submission.mjs data/plugins/xxx.yml # Locally check a submission YAML
```

---

## Docs & License

- [Submission Guide (`docs/SUBMISSION_GUIDE.en.md`)](./docs/SUBMISSION_GUIDE.en.md) · [中文教程 (`docs/SUBMISSION_GUIDE.md`)](./docs/SUBMISSION_GUIDE.md)
- [Catalog Architecture & CI Spec (`AGENTS.md`)](./AGENTS.md) · [Cross-Repo Contracts (`../AGENTS.md`)](../AGENTS.md)
- License: [MIT License](./LICENSE)
