# 5faith-skills

把常用的网上技能汇总到一个仓库，一条命令装全部，不用逐个记上游地址。

## 安装

```bash
# 装到全局，所有项目可用
npx skills add 5faith/5faith-skills -g

# 装到当前项目
npx skills add 5faith/5faith-skills

# 只挑几个
npx skills add 5faith/5faith-skills --skill ui-ux-pro-max --skill impeccable -y

# 先看都有什么
npx skills add 5faith/5faith-skills --list
```

## 已收录（11 个）

| 技能 | 来源 | 干什么 |
| --- | --- | --- |
| `requirement-analysis` | [5faith/design-spec-skills](https://github.com/5faith/design-spec-skills) | 需求分析：范围、编号需求、验收、开放问题 |
| `outline-design` | 同上 | 概要设计：页面、控件、字段、状态、校验 |
| `detailed-design` | 同上 | 详细设计：分层、数据模型、接口、时序 |
| `api-alignment` | 同上 | 前后端 API 对齐：OpenAPI 契约 + 字段/错误码表 |
| `dev-guidelines` | 同上 | 开发指导：最小代价修改、复用优先、常量与枚举，覆盖 JS/TS/Python/Go/Rust/Java |
| `modern-web-guidance` | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | 现代 Web 最佳实践检索（HTML/CSS/客户端 JS） |
| `skill-creator` | [anthropics/skills](https://github.com/anthropics/skills) | 创建/改造技能，含评测与描述调优 |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Web 界面规范审查（可访问性、UX） |
| `find-skills` | [vercel-labs/skills](https://github.com/vercel-labs/skills) | 帮 Agent 发现并安装别的技能 |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | UI/UX 设计知识库：样式、配色、字体、图表 |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 界面重设计、审查、打磨与 DESIGN.md 沉淀 |

## 入门教程

### 基础使用

安装技能后，直接在对话里说明任务或点名技能即可。例如：

```text
用 outline-design 帮我写「订单列表页」的概要设计
```

#### 设计类技能一条龙

按下面的顺序从想法走到代码，每一步的产物就是下一步的输入，不需要一次全用：

| 步骤 | 技能 | 示例提示 | 产物 |
| --- | --- | --- | --- |
| 1. 理清需求 | `requirement-analysis` | 用 requirement-analysis 把「做一个积分商城」整理成需求文档 | 需求文档：范围、编号 FR、验收标准、开放问题 |
| 2. 定页面与控件 | `outline-design` | 用 outline-design 按需求文档写商城首页概要设计 | 页面清单、控件清单、字段、状态与校验、交互流程 |
| 3. 定工程方案 | `detailed-design` | 用 detailed-design 根据概要设计写详细设计 | 分层架构、数据模型、接口签名、页面依赖、关键时序 |
| 4. 定视觉与界面效果 | `impeccable` | 用 impeccable 给这个项目定视觉方向并写出 DESIGN.md | 项目根目录 `DESIGN.md`：token + 颜色/字体/布局/组件规则，界面改造 |
| 5. 对齐接口 | `api-alignment` | 用 api-alignment 对齐前后端接口并生成文档 | OpenAPI 契约 + 字段表 + 错误码表 + 变更确认点 |

只想做其中一步也可以单独调用任意技能；已有需求文档、页面或代码时，直接把文件路径告诉 Agent。

#### 新项目生成 `DESIGN.md`

`DESIGN.md` 由 `impeccable` 负责：`init` 只写 `PRODUCT.md`，`new-work` 创建 `DESIGN.md`，`document` 从已有代码反推。新项目按下面四步走：

| 步骤 | 做什么 | 产物 |
| --- | --- | --- |
| 1 | `init` 记产品事实：谁用、要办成什么、这次不做什么 | `PRODUCT.md` |
| 2 | 需要先挑风格时，用 `ui-ux-pro-max --design-system` 出几套方向与配色字体 | `MASTER.md` + `preview.html`（仅作取值参考） |
| 3 | `new-work` 建视觉世界并实现第一个页面 | 项目根 `DESIGN.md` + `.impeccable/` 配置 |
| 4 | `document` 校准，让文档与代码保持一致 | 更新后的 `DESIGN.md` |

```text
用 impeccable init 建立 PRODUCT.md：项目是「<产品>」，用户是「<角色>」，这次要办成「<结果>」，不做的是「<边界>」。

用 impeccable shape 规划首页的 UX 与视觉方向，确认后实现首页。

实现结束后生成项目根 DESIGN.md：frontmatter 写 colors / typography / rounded 等 token，
正文按 Overview、Colors、Typography、Layout、Elevation & Depth、Shapes、Components、Do's and Don'ts 组织。

用 impeccable document 把当前实现与 DESIGN.md 对齐，列出不一致处并修正。
```

按手上有的材料选起点：

| 手上有什么 | 从哪开始 |
| --- | --- |
| 从零开始，还没有页面 | 步骤 1 → 3，`new-work` 会一并写出 `DESIGN.md` |
| 已经写了几个页面，只缺文档 | 直接 `document`，从现有代码反推 token 与组件规则 |
| 只想先拿一份规范文件 | 让 `impeccable document` 按给定取值生成，暂不动页面 |
| 需要访谈定规范、状态矩阵、对比度校验脚本、`IMPLEMENTATION.md` | 单独安装 `ui-design-guide`（见下方「注意」） |

两个提交提醒：`new-work` 会额外生成 `.impeccable/` 目录（`config.json`、`surfaces/`、`design.json`），随项目一起提交；若用过 `ui-ux-pro-max`，`MASTER.md` 只当取值参考，项目里的设计系统真源统一放 `DESIGN.md`。

#### 其他技能

| 场景 | 技能 | 示例提示 |
| --- | --- | --- |
| 查现代 Web 写法 | `modern-web-guidance` | 查一下现代 CSS 水平居中容器的最新做法 |
| 审查 UI 可访问性与 UX | `web-design-guidelines` | review 这个页面的可访问性和 UX 问题 |
| 找设计方向/配色/字体/图表参考 | `ui-ux-pro-max` | 给这个 SaaS 仪表盘推荐配色、字体和图表风格 |
| 界面重设计、打磨、补 DESIGN.md | `impeccable` | 用 impeccable 优化这个落地页的层次和视觉表现 |
| 找不到合适技能时 | `find-skills` | 帮我找一个处理 PDF 的技能并安装 |
| 制作或优化技能 | `skill-creator` | 用 skill-creator 把这段流程做成一个新技能 |
| 写代码/重构/修 bug | `dev-guidelines` | 按开发指导精简这个模块，先复用现有工具函数 |

## 更新

```bash
node scripts/sync.mjs      # 需要 Node 22+，会重新拉取全部上游并覆盖 skills/
git add -A && git commit -m "同步上游技能" && git push
```

仓库自带 `.github/workflows/sync-skills.yml`，每周一自动跑同步并提交；不想要自动提交就删掉该文件。

本地已安装过的，重跑一次安装命令即可覆盖到新版本。

## 结构

```
5faith-skills/
├── README.md
├── sources.json                       # 上游清单：repo + 要哪些技能（"*" = 全部）
├── synced.json                        # 上次同步产出的技能名，用于清理上游已下线的
├── .gitattributes
├── .github/
│   └── workflows/sync-skills.yml      # 每周自动同步上游
├── scripts/
│   └── sync.mjs                       # 同步脚本（调 npx skills add --copy）
└── skills/                            # 技能目录，由同步生成
    ├── api-alignment/
    ├── detailed-design/
    ├── dev-guidelines/
    ├── find-skills/
    ├── impeccable/
    ├── modern-web-guidance/
    ├── outline-design/
    ├── requirement-analysis/
    ├── skill-creator/
    ├── ui-ux-pro-max/
    └── web-design-guidelines/
```

## 加一个技能

1. 在 `sources.json` 里加一行：`{ "repo": "<owner>/<repo>", "skills": ["<skill>"] }`（整仓都要就写 `"*"`）。
2. `node scripts/sync.mjs`。
3. 提交并推送。

## 注意

- **`skills/` 是生成目录**：手改会在下次同步时被覆盖。要长期改上游内容，请 fork 上游后在 `sources.json` 指向自己的 fork。
- **同名技能会冲突**：CLI 只保留先找到的一个；需要共存时安装加 `--rename`。
- **上游改名或挪目录**：同步会报错或该技能消失，按输出改 `sources.json`。
- **版权归各上游**：本仓只做汇总，各技能许可见对应上游仓库。
- **设计规范技能单独维护**：访谈式的 `ui-design-guide`（产出 `DESIGN.md` / `IMPLEMENTATION.md`）在 [5faith/design-spec-skills](https://github.com/5faith/design-spec-skills) 维护，本仓不收录；需要时 `npx skills add 5faith/design-spec-skills -g`。
