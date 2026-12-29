---
name: dev-guidelines
description: Apply pragmatic coding rules for minimal changes, reuse, and no magic values across JS, TS, Python, Go, Rust, Java. Use for 开发指导, coding guidelines, or code review. Not for UI design.
---

# 开发指导

目标：用尽可能少的新代码完整解决问题，优先复用现有实现，以最小代价修改，并用可验证的结果收尾。适用于 JS、TS、Python、Go、Rust、Java 等语言的编写、审查与重构。

## 写之前

- 读任务和涉及代码，列出改动要触达的范围：调用方、测试、fixture、配置、导出；检查是否可能破坏、删除或暴露数据。范围之外不加功能。
- 不确定就停下来问；先说明假设、不同解释和权衡，有更简单方案就直接提出。
- 多步任务先给简短计划，每步带可验证检查：

```
1. [步骤] → 验证: [检查]
2. [步骤] → 验证: [检查]
```

- 把任务转成可验证目标（如「加校验 → 先写非法输入测试再修到通过」）；成功标准越具体，越能独立完成。

## 复用优先

- 先在代码库里搜现成的 helper、组件、service、模式，沿用周边写法，不重复造轮子。
- 优先标准库或平台能力；项目已有组件优先于原生控件；已安装的依赖直接用，不为几行代码新增依赖。
- 修 bug 先通过搜索或代码检索找到全部调用方，在共享代码的根因处修一次，不在每个调用点打补丁。
- 移动或合并代码时，保留原有的错误处理与校验逻辑。

## 最小代价修改

- 取第一个能完整工作的方案：能不做就不做 → 复用 → 标准库/已装依赖 → 最小实现。
- 选最短的可工作 diff；但需要解码的一行不算短。删除优于新增，复用优于复制。
- 不重构没坏的代码，不改相邻代码、注释或格式，不顺手删已有的死代码（只在回复里提）。
- 不加没人要求的抽象、封装、配置项、类型转换、样板或「以后可能用」的代码。
- 保持代码库原有的层级、接口与约定；只清理自己改动造成的孤儿 import、变量或函数。
- 已知有局限的捷径留一行注释：`shortcut: <限制>, <何时升级>`。
- 注释只解释代码看不出的「为什么」，一行写完。

## 禁止魔法值

- 有业务含义的数字、字符串、状态、错误码提取为常量或枚举，命名表达意图；同一含义只定义一处。
- 例外：测试或一次性脚本中一眼能懂的无语义字面量。
- 各语言示例：

| 语言 | 常量 | 枚举 / 状态 |
| --- | --- | --- |
| JS | `const MAX_RETRIES = 3` | `const OrderStatus = Object.freeze({ Pending: 'pending', Paid: 'paid' })` |
| TS | `const MAX_RETRIES = 3` | `enum OrderStatus { Pending = 'pending', Paid = 'paid' }` |
| Python | `MAX_RETRIES = 3` | `class OrderStatus(str, Enum): PENDING = "pending"` |
| Go | `const maxRetries = 3` | `type OrderStatus string` + `const (OrderPending OrderStatus = "pending")`，连续整数用 `iota` |
| Rust | `const MAX_RETRIES: u32 = 3;` | `enum OrderStatus { Pending, Paid }` |
| Java | `static final int MAX_RETRIES = 3;` | `enum OrderStatus { PENDING, PAID }` |

## 验证与收尾

- 非平凡逻辑（分支、循环、解析、金额、安全或新脚本）补一个小测试或 assert 自检；琐碎改动可不加。测试框架沿用项目现有的。
- Bug 修复先写能复现的测试，再改到通过；重构前后都要保证测试通过。
- 不能为了省代码删掉：信任边界的校验、防数据丢失的错误处理、安全、可访问性、真实硬件校准、用户明确要求的功能。
- 改完说明改动与原因、实际跑过的验证、未做或未检查项及风险（1~2 行）。
- 发现但未处理的无关问题，只指出，不顺手改。
