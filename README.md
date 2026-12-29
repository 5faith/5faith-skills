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

## 已收录（12 个）

| 技能 | 来源 | 干什么 |
| --- | --- | --- |
| `requirement-analysis` | [5faith/design-spec-skills](https://github.com/5faith/design-spec-skills) | 需求分析：范围、编号需求、验收、开放问题 |
| `outline-design` | 同上 | 概要设计：页面、控件、字段、状态、校验 |
| `detailed-design` | 同上 | 详细设计：分层、数据模型、接口、时序 |
| `ui-design-guide` | 同上 | 页面设计规范 `DESIGN.md`：字号、色板、间距 |
| `api-alignment` | 同上 | 前后端 API 对齐：OpenAPI 契约 + 字段/错误码表 |
| `modern-web-guidance` | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | 现代 Web 最佳实践检索（HTML/CSS/客户端 JS） |
| `skill-creator` | [anthropics/skills](https://github.com/anthropics/skills) | 创建/改造技能，含评测与描述调优 |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Web 界面规范审查（可访问性、UX） |
| `find-skills` | [vercel-labs/skills](https://github.com/vercel-labs/skills) | 帮 Agent 发现并安装别的技能 |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | UI/UX 设计知识库：样式、配色、字体、图表 |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 界面重设计、审查、打磨与 DESIGN.md 沉淀 |
| `dev-guidelines` | 本仓原创 | 开发指导：最小代价修改、复用优先、禁止魔法值，覆盖 JS/TS/Python/Go/Rust/Java |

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
| 4. 定视觉规范 | `ui-design-guide` | 用 ui-design-guide 给这个项目写 DESIGN.md | 项目根目录 `DESIGN.md`：YAML token + 颜色/字体/布局/组件规则 |
| 5. 对齐接口 | `api-alignment` | 用 api-alignment 对齐前后端接口并生成文档 | OpenAPI 契约 + 字段表 + 错误码表 + 变更确认点 |

只想做其中一步也可以单独调用任意技能；已有需求文档、页面或代码时，直接把文件路径告诉 Agent。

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

### 进阶用法

有额外能力的技能可按需使用：

| 技能 | 进阶用法 |
| --- | --- |
| `requirement-analysis` | 模块多时按模块拆需求文档并补一份总纲；FR 编号交付后不复用，删需求留空号，方便后续持续引用。 |
| `outline-design` | 没有需求文档时可按目标或参考截图直接拆页面；有需求时用「需求 → 控件」矩阵反向核对未覆盖的 FR。 |
| `detailed-design` | 输入可以是需求、页面清单或现有代码，不必先有概要设计；包含迁移与回滚、实施顺序，适合老项目改动。 |
| `ui-design-guide` | 已有项目只补齐缺失类别、不重命名既有 token；模板含 YAML token、`{token}` 引用和 Known Gaps，并输出检查命令用于持续审查。 |
| `api-alignment` | 支持代码优先团队从 Spring/NestJS/FastAPI 导出 OpenAPI 后入库；配套 npx 工具链做 lint、破坏性比对（oasdiff）、类型生成、mock 与契约测试。 |
| `modern-web-guidance` | 可对全仓运行 `legacy-scan <path>` 做遗留写法扫描与现代化；可指定浏览器支持策略决定是否保留 fallback；离线可用 `npx --offline`。 |
| `web-design-guidelines` | 可把文件或 glob 模式作为参数批量审查；规则来自技能内置快照，不联网拉取。 |
| `ui-ux-pro-max` | `--design-system` 生成整套设计系统；`--persist` 写入 MASTER.md 与页面覆盖，`--tokens dtcg` / `--tokens css` 导出 token，`--preview` 生成预览；`--variance/--motion/--density` 调风格，`--rtl` 支持 RTL，`--domain/--stack` 精准检索。 |
| `impeccable` | 命令式玩法：`shape` 先规划、`critique` 评分审查、`audit` 检查可访问性/性能、`polish` 打磨、`bolder`/`quieter` 调风格、`animate`/`adapt` 处理动效与适配、`document`/`extract` 沉淀 DESIGN.md 与 token。 |
| `find-skills` | `npx skills find <query> --owner <owner>` 限定作者搜索；按安装量、来源信誉、GitHub stars 和安全审计筛选后再安装；默认项目级，显式要全局才用 `-g`。 |
| `skill-creator` | 支持创建/改造技能、跑测试用例与 baseline 对比、盲测比较、描述触发优化，以及用 scripts 做评测与打包。 |
| `dev-guidelines` | 既可直接指导实现，也可当 code review 清单：检查是否越界改动、是否复用现有实现、是否新增魔法值、是否补了必要测试。 |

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
└── skills/                            # 技能目录；除 dev-guidelines 外由同步生成
    ├── api-alignment/
    ├── detailed-design/
    ├── dev-guidelines/                # 本仓原创，直接维护 SKILL.md
    ├── find-skills/
    ├── impeccable/
    ├── modern-web-guidance/
    ├── outline-design/
    ├── requirement-analysis/
    ├── skill-creator/
    ├── ui-design-guide/
    ├── ui-ux-pro-max/
    └── web-design-guidelines/
```

## 加一个技能

1. 在 `sources.json` 里加一行：`{ "repo": "<owner>/<repo>", "skills": ["<skill>"] }`（整仓都要就写 `"*"`）。
2. `node scripts/sync.mjs`。
3. 提交并推送。

## 注意

- **`skills/` 除 `dev-guidelines` 外是生成目录**：手改会在下次同步时被覆盖。要长期改上游内容，请 fork 上游后在 `sources.json` 指向自己的 fork；`dev-guidelines` 直接维护 `skills/dev-guidelines/SKILL.md`。
- **同名技能会冲突**：CLI 只保留先找到的一个；需要共存时安装加 `--rename`。
- **上游改名或挪目录**：同步会报错或该技能消失，按输出改 `sources.json`。
- **版权归各上游**：本仓只做汇总，各技能许可见对应上游仓库。
