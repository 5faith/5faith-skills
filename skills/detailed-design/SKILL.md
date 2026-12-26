---
name: detailed-design
description: Turn a screen outline into layered architecture, data models, interfaces and the exact APIs each page calls, with key sequences. Use when the user asks for 详细设计, architecture or 接口设计. Do not use for requirements or layout specs.
---

# Detailed Design

目标：把界面或需求翻译成**可以直接开工的工程方案**：分层、数据模型、接口签名、页面依赖、时序、异常与迁移。输入可以是一段需求、一份页面清单或现有代码，不必先有概要设计。

## 流程

1. **先定结构**：分层（UI / 领域 / 数据 / 平台）、每层职责与引用方向，写明「只允许谁依赖谁」。
2. **数据模型**：表/集合、字段类型与默认值、索引、外键与删除策略；结构变更必须写迁移步骤与回滚/兼容说明。
3. **接口清单**：每个方法给签名、事务边界、失败返回、线程/IO 归属。只读与写入分开列。
4. **页面 → 接口映射**：逐页列出「页面状态由哪些接口/数据源派生」，避免实现时到处直连数据库。
5. **关键时序**：写 1~3 条最重要的链路（保存、删除、跨页联动），一步一个调用，标注事务范围。
6. **异常与降级**：网络/IO 失败、并发写、重复提交、数据不一致时的表现。
7. **落地顺序**：给出可独立验证的实施顺序（数据层 → 领域层 → 页面 → 联调），每步附验证方式。

## 质量闸门

- 每个接口都能回答「谁调、在哪个线程、失败返回什么」。
- 涉及状态的写操作写明事务与幂等（重跑一次会怎样）。
- 页面不直接读写存储层；跨页复用必须下沉到共享层，并写明放置位置。
- 迁移与旧数据兼容写清楚，禁止默认「删库重来」。

## 产物

用 `assets/detailed-design-template.md` 起稿，写到 `docs/design/tech/<模块>.md`。

完成后在回复里给出：涉及文件/层清单、新增或变更的接口数、迁移版本号、实施顺序。
