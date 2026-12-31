---
name: api-alignment
description: Align frontend and backend on one OpenAPI JSON contract, derive frontend types from it, and produce an API alignment doc with fields, error codes and change gates. Use when the user asks for 接口对齐, API 约定, OpenAPI, 生成 API JSON or 前端接口类型. Do not use for UI design.
---

# API Alignment

目标：让前后端在**同一份契约**上开工——以 **OpenAPI 3.1** `api/openapi.json` 为唯一真源，前端类型与对齐表都由它派生；接口、字段、错误码、分页、鉴权一次说清，变更规则写进闸门。输入只要接口清单或现有 spec，可独立使用。

## 流程

1. **定契约载体**：默认 OpenAPI 3.1 JSON 单文件 `api/openapi.json`（`components` 复用 schema）。已有代码时用框架生成器导出，空项目按 `assets/openapi-conventions.md` 手写一份最小 spec（`info` + 一条路径 + `Error`）；校验规则集见 `assets/spectral.yaml`。
2. **抽对齐表**：由 spec 生成「接口 × 字段」表，逐行标注前端落点（页面/方法）、前端属性名与后端实现（`语言:文件#方法`）；尚未实现的行保留并标「未实现」。
3. **补 spec 装不下的约定**：命名风格、金额与时间格式、分页排序、错误封套、幂等键、`null` 与「不传」的区别、鉴权范围、超时重试。集中写在文档头部，各接口引用。
4. **定变更闸门**：spec 走 PR；CI 跑 lint + 破坏性比对。破坏性变更（删字段、改类型、改含义、收紧必填）保留旧字段一轮（`deprecated` + 双写），旧字段下线走下一个版本。
5. **生成前端属性类**：`npx openapi-typescript api/openapi.json -o src/api/schema.d.ts`；需要请求 hooks 用 `orval`。生成物放独立目录并标注「自动生成」。
6. **配后端响应校验**：Node 用 zod / TypeBox，Python 用 pydantic，Java 用 Bean Validation，Rust 用 `serde` + `validator`。校验贴 DTO 层，形状取自同一份 JSON。
7. **联调验收**：先用 mock 跑通前端，再用契约测试校验后端真实响应，最后逐条勾掉验收清单。

## 生成与同步（默认由代码生成）

| 时机 | 做法 | 命令 |
| --- | --- | --- |
| 首次（空项目） | 按 `assets/openapi-conventions.md` §3–§7 手写最小 spec，再按模块补字段 | 见该文件 §10 |
| 首次（已有代码） | 用框架生成器导出，与代码一起入库 | 见下表 |
| 本地开发 | watch 路由与 DTO，改动即重写 spec 与前端类型 | `npx chokidar "src/**/*.ts" -c "npm run api:gen"` |
| 提交前 / CI | 重新生成并要求无 diff，再跑约定校验、规范校验与破坏性比对 | `npm run api:check` |

`package.json` 脚本（Node 侧示例，其他语言把 `api:gen` 换成下表命令）：

```json
{
  "scripts": {
    "api:gen": "tsoa spec -o api/openapi.json && openapi-typescript api/openapi.json -o src/api/schema.d.ts",
    "api:watch": "chokidar \"src/**/*.ts\" -c \"npm run api:gen\"",
    "api:check": "spectral lint -r .spectral.yaml api/openapi.json && redocly lint api/openapi.json && prettier --check api/openapi.json && git diff --exit-code api/openapi.json src/api/schema.d.ts"
  }
}
```

## 服务端生成与适配

| 语言 / 框架 | 生成 spec | 响应校验 | 类型细节（写进 spec） |
| --- | --- | --- | --- |
| Express / Koa + TS | `npx tsoa spec -o api/openapi.json` | zod / TypeBox | 大整数、金额用 `string`，日期用 ISO 8601 |
| 任意 Node 路由 | `npx swagger-jsdoc -d swagger.config.js "src/**/*.ts" -o api/openapi.json` | zod / TypeBox | 同上 |
| NestJS | `npx nestia swagger` 或 `npx tsx scripts/dump-openapi.ts` | zod / TypeBox | 无 CLI 时用 `SwaggerModule.createDocument` 写文件 |
| Python / FastAPI | `python -c "import json; from app.main import app; print(json.dumps(app.openapi(), ensure_ascii=False, indent=2))" > api/openapi.json` | pydantic | `Decimal` 输出 `string`，`datetime` 带时区 |
| Python / Django REST | `python manage.py spectacular --file api/openapi.json` | serializer 校验 | 同上，`Decimal` 转字符串 |
| Java / Spring Boot | 先看构建文件：`pom.xml` → Maven，`build.gradle(.kts)` → Gradle；命令与测试类见 `openapi-conventions.md` §10 | Bean Validation | `Long` 超 2^53 用 `string`，`LocalDateTime` 带时区 |
| Rust / utoipa | `cargo run --bin dump-openapi > api/openapi.json` | `serde` + `validator` | `i64` 同上，枚举用 `serde(rename_all)` 对齐大小写 |

> 只填项目用到的语言，其余标 `N/A`；对齐的是 JSON 形状，类名各自决定。
>
> 动手前先看仓库根目录：`pom.xml` 用 Maven，`build.gradle` / `build.gradle.kts` 用 Gradle，两者都在时先问清以哪个为准，再把结论记进 README。
>
> 统一用 CLI 或构建任务导出，产物直接落到 `api/openapi.json`；运行时端点用于联调时对照真实响应。
>
> 无注解的存量项目：AI 读路由、DTO、错误处理起草 `api/openapi.json`，人工确认字段与错误码后过 Spectral 校验，再逐步补注解转成 CLI 导出。

生成后按 `openapi-conventions.md` §9 跑校验；新增接口的流程是：写 handler/DTO → 跑 `api:gen` → 提交 spec 与类型产物，CI 用 `api:check` 拦截漏生成。

## 前端属性类

- 类型由 `api/openapi.json` 生成（`src/api/schema.d.ts`），页面 import 生成类型，手写类型只用于 UI 局部状态。
- `field?: string` 表示可不传，`field: string | null` 表示必传可为空。
- 枚举生成 union 或 `as const`，未知值在 UI 层兜底。
- 命名差异在生成器配置里转换，spec 保持一份；改契约后重新生成并编译。

## 工具

校验分级的命令见 `assets/openapi-conventions.md` §9，本节列其余常用工具：

| 用途 | 命令 |
| --- | --- |
| 前端类型 | `npx openapi-typescript api/openapi.json -o src/api/schema.d.ts`（hooks 用 `orval`） |
| Mock 与契约测试 | `npx @stoplight/prism-cli mock api/openapi.json`、`schemathesis run api/openapi.json --base-url <测试环境>` |
| 多端客户端 | `npx @openapitools/openapi-generator-cli generate -i api/openapi.json -g kotlin --library=jvm-retrofit2 -o build/generated-api`（Flutter 用 `-g dart-dio`） |
| 文档预览 | `npx @redocly/cli preview-docs api/openapi.json` |

默认组合：**OpenAPI 3.1 单文件 + Spectral 约定 + Redocly 规范 + oasdiff 闸门 + openapi-typescript + Prism mock**。对齐文件用 Markdown 承载人工确认列，接口细节以 JSON 为准。

## 质量闸门

- `api/openapi.json` 入库，通过 Spectral 与 Redocly，作为唯一真源；前端类型由它生成。
- 每个接口写清：方法、路径、请求与响应字段、错误码、鉴权、幂等语义。
- 字段三件套齐全：类型、必填与否、`null` 与「不传」的语义。
- 字段表带前端属性名与 TS 类型；错误码全局唯一、可判别，`code` 可读。
- 生成命令固化在 `package.json` 或 `Makefile`，提交前 `api:check` 无 diff，代码与生成物同批提交。
- 破坏性变更走废弃期，`oasdiff` 报 ERR 时 CI 红；每条接口对应 `语言:文件#方法`，生成物标来源命令。

## 产物

- 契约：`api/openapi.json`（已有代码由框架导出，空项目手写最小 spec；按模块拆分时 `bundle` 合并）
- 格式规范：`assets/openapi-conventions.md`（版本、命名、类型、错误封套、校验分级）
- 校验规则集：`assets/spectral.yaml`（复制到项目根目录为 `.spectral.yaml`）
- 对齐文档：`docs/api/<模块>-api.md`（模板 `assets/api-alignment-template.md`）
- 前端类型：`src/api/schema.d.ts`；NestJS 无 CLI 时用 `scripts/dump-openapi.ts`

完成后在回复里给出：spec 路径与接口数、前端类型生成结果（命令 + 是否编译通过）、仍待定的问题、本次是否有破坏性变更（附 `oasdiff` 结论）。
