---
name: ui-design-guide
description: Author and enforce a project DESIGN.md that fixes type scale, semantic colors, palette, spacing grid, radii and component sizes. Use when the user asks for 页面设计规范, DESIGN.md or UI consistency rules. Do not use for feature specs.
---

# UI Design Guide

目标：产出一份**能被引用、能被检查**的 `DESIGN.md`，让项目里的页面共用同一套字号、字色、间距、圆角与组件尺寸。可以单独使用，不需要先有需求或设计文档。

## 流程

1. **先盘点现状**：读现有主题/样式定义与 2~3 个代表页面，把已经在用的值收敛成 token，不要凭空发明一套。
2. **按类别定值**：字体阶梯（不超过 6 档）、语义字色（主/次/弱/强调/正负）、色板（品牌色、状态色、背景层）、间距栅格（统一基数，如 4dp）、圆角、组件尺寸（行高、按钮、图标、弹层圆角）。
3. **写规则而不只写值**：每个 token 给出「什么时候用、禁止怎么用」，配 1 条 Do / 1 条 Don't 示例。
4. **可访问性**：写明系统字号缩放上限、最小点击区、对比度下限；色彩不作为唯一信息载体。
5. **落地检查**：给出检查清单与 grep 级别的方法（例如「页面文件里不允许出现裸 `#RRGGBB`、裸 `sp` 值」），便于后续审查。

## 质量闸门

- 每个视觉决策都能在 `DESIGN.md` 里找到对应 token，页面代码只引用 token。
- 同一语义只有一种颜色（禁止「差不多」的第二个灰）。
- 表格里给的是具体数值与单位，不写「大一点」「浅一点」。
- 暗色方案要么给出映射规则，要么明确写明暂不支持。

## 产物

用 `assets/DESIGN.md` 起稿，放到项目根目录，命名为 `DESIGN.md`。已有的项目只在缺失类别上补齐，不重写既有 token 名。

完成后在回复里给出：token 数量、被替换的旧值清单、检查命令。
