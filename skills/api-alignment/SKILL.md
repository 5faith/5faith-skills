---
name: api-alignment
description: Align frontend and backend on one OpenAPI contract and produce an API alignment doc with fields, error codes and change gates. Use when the user asks for 接口对齐, API 约定 or OpenAPI. Do not use for UI design.
---

# API Alignment

目标：让前后端在**同一份契约**上开工——接口、字段、错误码、枚举、分页、鉴权一次说清，并把「谁能改、改了谁要跟」写进变更闸门。可单独使用，不需要先有需求或设计文档。

## 流程

1. **定契约载体**：默认 OpenAPI 3.1 单文件 `api/openapi.yaml`（`components` 复用 schema）。代码优先的团队从框架导出 spec（Spring Boot `springdoc-openapi`、NestJS `@nestjs/swagger`、FastAPI 自带 `/openapi.json`），导出后**入库**并在 CI 校验，别让 spec 只活在运行时。
2. **抽对齐表**：由 spec 生成「接口 × 字段」表，逐行标注前端落点（页面/方法）与后端实现（handler/服务）。对不上的写「未实现」，不删行。
3. **补 spec 装不下的约定**：命名风格、金额与时间格式、分页排序、错误封套、幂等键、`null` 与「不传」的区别、鉴权范围、超时重试。这些集中写进文档头部，不散落在各接口里。
4. **定变更闸门**：spec 只能走 PR；CI 跑 lint + 破坏性比对；破坏性变更（删字段、改类型、改含义、收紧必填）必须保留旧字段一轮（`deprecated` + 双写），不允许直接替换。
5. **生成两端代码**：前端由 spec 生成类型/客户端，后端由 spec 生成服务契约或至少做响应校验。生成物放独立目录、不手改。
6. **联调验收**：先用 mock 跑通前端，再用契约测试校验后端真实响应，最后逐条勾掉验收清单。

## 工具（Node 22+，全部 `npx`，不必全局安装）

| 用途 | 命令 | 说明 |
| --- | --- | --- |
| 校验 / 打包 spec | `npx @redocly/cli lint api/openapi.yaml`、`npx @redocly/cli bundle` | 默认 ruleset 够用；要自定义规则换 `npx @stoplight/spectral-cli lint -r spectral:oas` |
| 破坏性变更比对 | `oasdiff breaking api/base.yaml api/openapi.yaml --fail-on ERR` | 最适合当 CI 闸门；替代品 `openapi-diff` |
| 前端类型 | `npx openapi-typescript api/openapi.yaml -o src/api/schema.d.ts` | 配 `openapi-fetch`；要 react-query hooks 用 `orval` |
| Android / Kotlin 客户端 | `npx @openapitools/openapi-generator-cli generate -i api/openapi.yaml -g kotlin --library=jvm-retrofit2 -o build/generated-api` | 服务端 stub 用 `-g spring`，Flutter 用 `-g dart-dio` |
| Mock 服务 | `npx @stoplight/prism-cli mock api/openapi.yaml` | 前端先开工；`proxy` 模式可校验真实后端响应 |
| 文档预览 | `npx @redocly/cli preview-docs api/openapi.yaml` | 或 Scalar、Swagger UI |
| 契约测试 | `schemathesis run api/openapi.yaml --base-url <测试环境>` | Python 侧；轻量场景用 Prism `proxy` |

默认组合（够用且好维护）：**OpenAPI 3.1 单文件 + Redocly lint + oasdiff 闸门 + openapi-typescript（Web）/ openapi-generator kotlin（Android）+ Prism mock**。对齐文件本身用 Markdown，不从 spec 直接导出整篇文档——需要人工确认的列（前端落点、负责人、状态、待定问题）spec 表达不了。

## 质量闸门

- 每个接口都有：方法、路径、请求字段、响应字段、错误码、鉴权要求、幂等语义。
- 字段三件套齐全：类型、必填与否、为空/缺省的语义（`null` 与「不传」区别要写）。
- 错误码全局唯一且可判别，不能只有 `500` + `message`。
- 金额、时间、ID、枚举四类字段写明格式与单位（整数分还是字符串、是否 UTC、未知枚举值怎么处理）。
- 破坏性变更走废弃期；`oasdiff` 报 ERR 时 CI 必须红。
- 文档每条接口能对应到代码位置；未实现标清楚，不留空白格。

## 产物

用 `assets/api-alignment-template.md` 起稿，写到 `docs/api/<模块>-api.md`；spec 放 `api/openapi.yaml`（可按模块拆分后 `bundle` 合并）。

完成后在回复里给出：spec 路径、对齐的接口数、仍待定的问题、本次是否有破坏性变更（附 `oasdiff` 结论）。
