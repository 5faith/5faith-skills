---
name: requirement-analysis
description: Turn a rough product idea into a confirmed requirements doc with scope, numbered FRs, acceptance checks and open questions. Use when the user asks for 需求分析, a PRD or a requirements draft. Do not use for UI or code design.
---

# Requirement Analysis

目标：把「一句话想法」变成一份**可验收、可编号、可独立复核**的需求文档。可以单独使用，不需要先有任何设计文档或代码。

## 流程

1. **先对齐目标**：用一两个问题确认「谁、在什么场景、解决什么问题」，以及这次不做什么。能自行从仓库/上下文推断的不要问。
2. **定范围**：写清「范围内 / 范围外」。范围外要写出被拒绝的相邻功能，避免后续反复。
3. **编号需求**：每条需求一个稳定编号（如 `FR-BUDGET-01`），一行一句话，包含主谓宾与限制条件（上限、默认值、空态）。编号一旦交付不再改号，删了就留空号。
4. **写验收**：每条需求配一个可观测的验收点（页面出现什么、库里多几行、接口返回什么）。验收不写「体验良好」这类不可判定的表述。
5. **列开放问题**：拿不到结论的写进「开放问题」，并给默认处理方式；不要让未决项藏在正文里。
6. **确认**：把范围、编号清单、开放问题交用户确认后再继续。

## 质量闸门

- 每条需求都能回答「怎么验收」；答不出来说明需求还太虚。
- 术语统一：同一个东西全程用同一个词（如「账户」不混用「资产卡」）。
- 状态字段（已实现 / 未实现 / 部分实现）与代码现状一致，不一致要标注差异。
- 涉及持久化的需求，写明数据保留与删除语义（删除是物理删还是置空）。

## 产物

用 `assets/requirement-template.md` 起稿，写到项目的 `docs/requirements/<模块>.md`；模块多时再补一份总纲（范围、术语表），总纲同样可单独交付。

完成后在回复里给出：文档路径、需求条数、仍未定的开放问题清单。
