# OpenAPI 契约格式规范

适用范围：`api/openapi.json`。本文件是**格式层面的规范来源**；工作流见 `SKILL.md`，字段对照见 `api-alignment-template.md`。

## 1. 版本与兼容

- 规范版本：**OpenAPI 3.1.0**，JSON Schema 2020-12 语义（可用 `"type": ["string", "null"]`）。
- 文件形态：单文件 JSON；按模块拆分时用 `bundle` 合并成一个产物。
- 工具基线：Redocly lint、openapi-typescript、oasdiff、Prism、springdoc、NestJS Swagger、FastAPI、utoipa 均以 3.1 读取本文件。

## 2. 编码与排版

| 项 | 约定 |
| --- | --- |
| 编码 | UTF-8，无 BOM |
| 缩进 | 2 空格，制表符留空 |
| 换行 | LF，文件结尾带换行 |
| 键顺序 | `openapi` → `info` → `servers` → `tags` → `security` → `paths` → `components` |
| 生成方式 | 由框架生成器导出或手写；入库前过 `prettier --write`，保证排版一致 |

## 3. 顶层必备字段

| 字段 | 要求 |
| --- | --- |
| `openapi` | `3.1.0` |
| `info.title` / `info.version` | 必填；`version` 与契约版本一致 |
| `paths` | 至少一个路径；键以 `/v<主版本>/` 开头 |
| `tags` | 每个模块一条，`name` 与路径段一致，`description` 写中文模块名 |
| `security` | 全局默认 Bearer；匿名接口在操作级写 `security: []` |
| `components.securitySchemes` | 与 `security` 对应，至少一个 |

## 4. 命名

| 对象 | 规则 | 示例 |
| --- | --- | --- |
| `operationId` | 小驼峰，全局唯一 | `listUsers`、`createOrder` |
| `tags[].name` | 小写复数，与路径首段一致 | `users` |
| schema 名 | 大驼峰 | `User`、`UserList`、`Error` |
| 属性名 | 小驼峰 | `createdAt`、`pageSize` |
| 路径 | `/v1/<复数>`，详情 `/v1/<复数>/{id}` | `/v1/users/{id}` |

## 5. 类型约定

| 场景 | 写法 |
| --- | --- |
| 业务 ID、`*Id` 字段 | `{"type": "string"}` |
| `int64` | `{"type": "string", "format": "int64"}` |
| 金额、小数 | `{"type": "string", "format": "decimal"}`，配 `pattern` 约束位数 |
| 日期时间 | `{"type": "string", "format": "date-time"}`，UTC、ISO 8601 |
| 可空 | `{"type": ["string", "null"]}`（3.1 写法） |
| 可空对象 | `{"anyOf": [{"$ref": "…"}, {"type": "null"}]}` |
| 枚举 | `enum` 至少一个值，值唯一，`description` 写未知值兜底 |
| 必填 | 放在 `required` 数组，未列出即「可不传」 |
| 数组 | 显式写 `items` |

「必传但可为空」用 `required` + 可空类型；「可不传」用缺省 `required`。两种语义在字段表里分开标注。

## 6. 错误封套

错误响应遵循 RFC 9457（Problem Details），媒体类型 `application/problem+json`：

```json
{
  "Problem": {
    "type": "object",
    "required": ["type", "title", "status"],
    "properties": {
      "type": { "type": "string", "format": "uri-reference" },
      "title": { "type": "string" },
      "status": { "type": "integer" },
      "detail": { "type": "string" },
      "instance": { "type": "string", "format": "uri-reference" },
      "code": { "type": "string" },
      "traceId": { "type": "string" }
    }
  }
}
```

- `type` 是稳定的错误标识（错误文档 URL），`title` 供人读，`status` 与 HTTP 状态一致，`detail` 给上下文，`instance` 指向本次请求。
- 业务错误码放 `code`，或直接由 `type` 承载；两种选一种，全项目统一。
- 4xx / 5xx 统一 `application/problem+json` 并 `$ref` 到 `Problem`；错误响应用 `components.responses` 复用。

## 7. 分页、排序与幂等

| 能力 | 约定 |
| --- | --- |
| 分页 | `page`（≥1）+ `pageSize`（1–100），响应 `items` / `total` / `nextCursor` |
| 排序 | `sort=<field>,-<field>`，前缀 `-` 表示倒序 |
| 幂等 | 写接口带 `Idempotency-Key` 请求头，重复提交返回首次结果 |

## 8. 扩展字段

- 项目自定义约定统一用 `x-` 前缀，并在本文件下方登记用途。
- 扩展字段承载「工具链忽略、团队需要」的信息（如 `x-owner`、`x-sla`）。
- 当前登记：`x-unknown-value`（枚举未知值兜底说明，可选）。

## 9. 校验分级

| 级别 | 命令 | 拦截内容 |
| --- | --- | --- |
| 项目约定 | `npx @stoplight/spectral-cli lint -r .spectral.yaml api/openapi.json` | ID 与 `*Id` / `*_id` 用字符串、`int64`/`decimal`/`date-time` 写法、可空用 type 数组、枚举非空唯一、错误响应用 `application/problem+json` 并引用 `Problem`、路径带版本前缀、tag 已声明、`operationId` 唯一、ref 可解析 |
| 规范合规 | `npx @redocly/cli lint api/openapi.json` | OpenAPI 3.1 规范本身 |
| 排版 | `npx prettier --check api/openapi.json` | 2 空格、LF、结尾换行 |
| 破坏性变更 | `oasdiff breaking api/base.json api/openapi.json --fail-on ERR` | 删字段、改类型、收紧必填 |
| 类型生成 | `npx openapi-typescript api/openapi.json -o src/api/schema.d.ts` + `tsc --noEmit` | 前端属性类可编译 |

五级串起来即是提交前检查：`spectral` → `redocly lint` → `prettier --check` → `oasdiff` → 类型生成。验收标准：五级全过、`git diff --exit-code api/openapi.json` 无输出、`schema.d.ts` 编译通过。

规则集来源：把 `assets/spectral.yaml` 复制到项目根目录为 `.spectral.yaml`；`spectral:oas` 覆盖规范与结构问题，自定义规则只补项目约定。

## 10. 生成与更新

各语言的导出命令见 `SKILL.md`「服务端生成与适配」。空项目按 §3–§7 手写最小 spec，入库前跑 `npx prettier --write api/openapi.json`。

新增接口的提交内容：handler/DTO 代码 + `api/openapi.json` + `src/api/schema.d.ts`。CI 用 `npm run api:check` 拦截「代码改了、契约没更新」的情况。

### Java / Spring Boot 的导出

Maven 用测试导出（不监听端口，适合 CI）：

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK)
@AutoConfigureMockMvc
class OpenApiDumpTest {
    @Autowired MockMvc mockMvc;

    @Test
    void dump() throws Exception {
        String json = mockMvc.perform(get("/v3/api-docs"))
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        Files.writeString(Path.of("api/openapi.json"), json);
    }
}
```

```bash
mvn -Dtest=OpenApiDumpTest test
```

Gradle 用 springdoc 的 Gradle 插件：`openApi { outputDir = file("api") }` 后跑 `./gradlew generateOpenApiDocs`。

Maven 也可以用 `springdoc-openapi-maven-plugin`，把 `generate` 绑到 `integration-test`，跑 `mvn verify` 导出；这条路径会短暂启动应用，需要 `spring-boot-maven-plugin` 的 `start` / `stop`。
