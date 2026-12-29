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

## 已收录（14 个）

| 技能 | 来源 | 干什么 |
| --- | --- | --- |
| `requirement-analysis` | [5faith/design-spec-skills](https://github.com/5faith/design-spec-skills) | 需求分析：范围、编号需求、验收、开放问题 |
| `outline-design` | 同上 | 概要设计：页面、控件、字段、状态、校验 |
| `detailed-design` | 同上 | 详细设计：分层、数据模型、接口、时序 |
| `ui-design-guide` | 同上 | 页面设计规范 `DESIGN.md`：字号、色板、间距 |
| `api-alignment` | 同上 | 前后端 API 对齐：OpenAPI 契约 + 字段/错误码表 |
| `modern-web-guidance` | [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | 现代 Web 最佳实践检索（HTML/CSS/客户端 JS） |
| `chrome-extensions` | 同上 | Chrome 扩展（Manifest V3）开发与上架 |
| `skill-creator` | 同上 | 创建/改造技能，含评测与描述调优 |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Web 界面规范审查（可访问性、UX） |
| `find-skills` | [vercel-labs/skills](https://github.com/vercel-labs/skills) | 帮 Agent 发现并安装别的技能 |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | UI/UX 设计知识库：样式、配色、字体、图表 |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 界面重设计、审查、打磨与 DESIGN.md 沉淀 |
| `karpathy-guidelines` | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 编码行为准则：先思考、简洁优先、精准修改、目标驱动 |
| `dev-guidelines` | 本仓原创 | 开发指导：最小代价修改、复用优先、禁止魔法值，覆盖 JS/TS/Python/Go/Rust/Java |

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
├── sources.json                    # 上游清单：repo + 要哪些技能（"*" = 全部）
├── synced.json                      # 上次同步产出的技能名，用于清理上游已下线的
├── scripts/sync.mjs                 # 同步脚本（调 npx skills add --copy）
├── .github/workflows/sync-skills.yml
└── skills/                          # 生成目录，不要手改
    ├── api-alignment/SKILL.md
    ├── ui-ux-pro-max/...
    └── ...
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
