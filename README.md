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

## 已收录（10 个）

| 技能 | 来源 | 干什么 |
| --- | --- | --- |
| `requirement-analysis` | [5faith/design-spec-skills](https://github.com/5faith/design-spec-skills) | 需求分析：范围、编号需求、验收、开放问题 |
| `outline-design` | 同上 | 概要设计：页面、控件、字段、状态、校验 |
| `detailed-design` | 同上 | 详细设计：分层、数据模型、接口、时序 |
| `api-alignment` | 同上 | 前后端 API 对齐：OpenAPI 契约 + 字段/错误码表 |
| `dev-guidelines` | 同上 | 开发指导：最小代价修改、复用优先、常量与枚举，覆盖 JS/TS/Python/Go/Rust/Java |
| `modern-web-guidance` | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | 现代 Web 最佳实践检索（HTML/CSS/客户端 JS） |
| `skill-creator` | [anthropics/skills](https://github.com/anthropics/skills) | 创建/改造技能，含评测与描述调优 |
| `find-skills` | [vercel-labs/skills](https://github.com/vercel-labs/skills) | 帮 Agent 发现并安装别的技能 |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | UI/UX 设计知识库：样式、配色、字体、图表 |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 界面重设计、审查、打磨与 DESIGN.md 沉淀 |

## 入门教程

### 1. 先装上

```bash
npx skills add 5faith/5faith-skills -g   # 装完开一个新会话
```

装好后直接说要做的事，Agent 会自己挑技能；想指定就点名某个技能。

### 2. 照着说就行

1. **把想法谈成需求**：说「用 requirement-analysis 把『做一个积分商城』整理成需求文档」，产出 `docs/requirements/积分商城.md`，含角色、FR 编号、验收、开放问题。
2. **拆页面、字段、控件**：说「用 outline-design 按 `docs/requirements/积分商城.md` 写首页概要设计」，产出 `docs/design/积分商城.md`，含页面、路由、字段、控件、状态、校验。
3. **出技术方案**：说「用 detailed-design 根据需求与概要写详细设计」，产出 `docs/design/tech/积分商城.md`，含数据模型、接口、权限、时序、迁移。
4. **前后端对齐接口**：说「用 api-alignment 把积分、商品、下单这三组接口对齐成 OpenAPI」，产出 `api/openapi.json` 与字段、错误码表。
5. **改页面效果**：说「用 impeccable 把首页重做一遍，层次更清楚，加入场动效」，产出改后的页面和项目根 `DESIGN.md`。
6. **定配色、字体、图表**：说「用 ui-ux-pro-max 给这个后台推荐配色、字体组合和图表样式」，产出 `design-system/<项目>/MASTER.md`，只作取值参考。
7. **查某个东西现在怎么写**：说「查一下弹窗点外部关闭、长列表滚动的现代写法」，直接给方案，不生成文件。
8. **写代码、重构、修 bug**：说「按 dev-guidelines 精简这个模块，先复用已有工具函数」，直接改代码，不生成文档。
9. **补一个现有技能没有的能力**：说「帮我找一个处理 Excel 的技能并装上」。
10. **把一套流程固化成技能**：说「用 skill-creator 把刚才这套流程做成技能」。

提示词里的「积分商城」换成你的功能名，文件名会跟着变；已有文档时把路径给它，它会沿用里面的编号和术语。

### 3. 完整走一遍：做一个「积分商城」

1. 用 requirement-analysis 把「做一个积分商城」谈成需求文档，产出 `docs/requirements/积分商城.md`，含角色、FR 编号、验收、开放问题。
2. 用 outline-design 按这份需求写概要设计，产出 `docs/design/积分商城.md`，含页面、路由、字段、控件、状态、校验。
3. 用 detailed-design 根据上面两份出技术方案，产出 `docs/design/tech/积分商城.md`，含数据模型、接口、权限、时序、迁移。
4. 用 api-alignment 把方案里的接口对齐成 OpenAPI，产出 `api/openapi.json` 与字段、错误码对照表。
5. 用 impeccable 按既定方向实现页面并写出 `DESIGN.md`，产出页面代码和项目根 `DESIGN.md`。

每一步都引用前一步的文件路径，中途停下也能接着做；只做其中一步同样可以。

### 4. 新项目生成 `DESIGN.md`

`DESIGN.md` 由 `impeccable` 负责：`init` 只写 `PRODUCT.md`，`new-work` 创建 `DESIGN.md`，`document` 从已有代码反推。新项目按四步走：

1. 跑 `init`，记下产品事实：谁用、要办成什么、这次不做什么，产出 `PRODUCT.md`。
2. 需要先挑风格时，用 `ui-ux-pro-max --design-system` 出几套方向与配色字体，产出 `MASTER.md` 与 `preview.html`，只作取值参考。
3. 跑 `new-work`，建视觉世界并实现第一个页面，产出项目根 `DESIGN.md` 与 `.impeccable/` 配置。
4. 跑 `document` 校准，让文档与代码保持一致，更新 `DESIGN.md`。

可直接粘贴的四句话：

```text
用 impeccable init 建立 PRODUCT.md：项目是「<产品>」，用户是「<角色>」，这次要办成「<结果>」，不做的是「<边界>」。

用 impeccable shape 规划首页的 UX 与视觉方向，确认后实现首页。

实现结束后生成项目根 DESIGN.md：frontmatter 写 colors / typography / rounded 等 token，
正文按 Overview、Colors、Typography、Layout、Elevation & Depth、Shapes、Components、Do's and Don'ts 组织。

用 impeccable document 把当前实现与 DESIGN.md 对齐，列出不一致处并修正。
```

按手上的材料选起点：

1. 从零开始、还没有页面：走第 1 到第 3 步，`new-work` 会一并写出 `DESIGN.md`。
2. 已经写了几个页面、只缺文档：直接跑 `document`，从现有代码反推 token 与组件规则。
3. 只想先拿一份规范文件：让 `impeccable document` 按给定取值生成，暂不动页面。
4. 需要访谈定规范、状态矩阵、对比度校验脚本、`IMPLEMENTATION.md`：单独安装 `ui-design-guide`（见下方「注意」）。

两个提交提醒：`new-work` 会额外生成 `.impeccable/` 目录（`config.json`、`surfaces/`、`design.json`），随项目一起提交；若用过 `ui-ux-pro-max`，`MASTER.md` 只当取值参考，项目里的设计系统真源统一放 `DESIGN.md`。

### 5. 不知道用哪个技能？

1. 想法还很模糊，说不清要做成什么样：用 `requirement-analysis`。
2. 需求有了，不知道分几个页面、有哪些控件：用 `outline-design`。
3. 页面清楚了，不知道怎么实现、接口怎么定：用 `detailed-design`。
4. 接口字段前后端对不上：用 `api-alignment`。
5. 页面做出来了但不好看：用 `impeccable`。
6. 定不下配色、字体、图表风格：用 `ui-ux-pro-max`。
7. 不确定现代浏览器里该怎么写：用 `modern-web-guidance`。
8. 代码越写越乱，想把改动压小：用 `dev-guidelines`。
9. 缺一个能力，现有技能都不覆盖：用 `find-skills`。
10. 想把某套流程固化下来：用 `skill-creator`。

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
    └── ui-ux-pro-max/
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
