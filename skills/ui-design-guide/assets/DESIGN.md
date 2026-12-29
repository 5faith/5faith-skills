---
version: alpha
name: <项目名>-design
description: <一句话描述整体视觉基调，例如「克制的浅色效率工具，强调信息密度与单一强调色」>

# 唯一取值源：正文只引用 {colors.x} / {typography.x} / {rounded.x} / {spacing.x} / {components.x}，不写裸数值。
# 单位按平台统一选择：Web 用 px，Android 用 dp（字号用 sp），iOS 用 pt；以下 <unit> 按平台替换，整份文件不得混用。
colors:
  primary: ""
  primary-focus: ""
  ink: ""
  sub: ""
  hint: ""
  accent: ""
  positive: ""
  negative: ""
  brand: ""
  brand-on: ""
  surface: ""
  background: ""
  divider: ""
  hairline: ""
  on-dark: ""
  muted-on-dark: ""

typography:
  display:
    fontFamily: ""
    fontSize: "28<字号单位>"
    fontWeight: 700
    lineHeight: "32<字号单位>"
  title:
    fontFamily: ""
    fontSize: "18<字号单位>"
    fontWeight: 600
    lineHeight: "24<字号单位>"
  section:
    fontFamily: ""
    fontSize: "14<字号单位>"
    fontWeight: 600
    lineHeight: "20<字号单位>"
  body:
    fontFamily: ""
    fontSize: "14<字号单位>"
    fontWeight: 400
    lineHeight: "20<字号单位>"
  caption:
    fontFamily: ""
    fontSize: "12<字号单位>"
    fontWeight: 400
    lineHeight: "16<字号单位>"
  micro:
    fontFamily: ""
    fontSize: "10<字号单位>"
    fontWeight: 400
    lineHeight: "14<字号单位>"

rounded:
  xs: "4<单位>"
  sm: "6<单位>"
  md: "8<单位>"
  lg: "12<单位>"
  sheet: "24<单位>"
  full: "9999<单位>"

spacing:
  base: "4<单位>"
  xs: "4<单位>"
  sm: "8<单位>"
  md: "12<单位>"
  lg: "16<单位>"
  xl: "20<单位>"
  xxl: "24<单位>"
  none: "0<单位>"

components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-on}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "48<单位>"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "48<单位>"
  button-icon:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    size: "44<单位>"
  list-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    minHeight: "56<单位>"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    height: "44<单位>"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.xl}"
---
# <项目名> · Design System

> 本文件是唯一的视觉取值来源。页面只引用这里的 token，不写裸数值。
> 单位按项目平台选择：Web 用 px，Android 用 dp（字号用 sp），iOS 用 pt；写作时替换模板中的 `<unit>` / `<字号单位>`，整份文件保持统一。
> 结构参考 https://github.com/VoltAgent/awesome-design-md （YAML token + 分类说明 + Do/Don't + 已知缺口）。

## Overview 概览

<2~3 句说明整体视觉风格、信息密度与关键特征；列出 3~5 条 Key Characteristics。>

- 关键特征 1：<例如 单一强调色 + 大面积留白>
- 关键特征 2：<...>
- 关键特征 3：<...>

## 1. 色彩 Colors

### 语义色
| Token | 取值 | 用途 | 禁止 |
| --- | --- | --- | --- |
| `{colors.ink}` |  | 主文案、金额 | 用于说明文字 |
| `{colors.sub}` |  | 副标题 | 与 ink 混用表达同一层级 |
| `{colors.hint}` |  | 占位、时间戳 | 正文 |
| `{colors.accent}` |  | 强调 | 大面积文字 |
| `{colors.positive}` |  | 收入、通过 | 支出 |
| `{colors.negative}` |  | 支出、错误、删除 | 收入 |

### 品牌与背景
| Token | 取值 | 用途 |
| --- | --- | --- |
| `{colors.brand}` |  | 页头、主按钮 |
| `{colors.brand-on}` |  | brand 上的文字 |
| `{colors.surface}` |  | 卡片、弹层、输入框 |
| `{colors.background}` |  | 页面底色 |
| `{colors.divider}` |  | 发丝线、分隔 |
| `{colors.hairline}` |  | 描边 |

- 图表系列色：固定顺序写入 `{colors.chart1..n}`，不随数据变化。
- 渐变与阴影：<如无，写明「不使用装饰性渐变」；如有，列出唯一用途。>

## 2. 字体 Typography

### 字体族
- 正文 / 界面：`<fontFamily>`
- 数字：等宽数字字体，避免金额跳动。

### 层级
| Token | 字号 | 字重 | 行高 | 用途 |
| --- | --- | --- | --- | --- |
| `{typography.display}` | 28<字号单位> | 700 | 32<字号单位> | 卡片主数值 |
| `{typography.title}` | 18<字号单位> | 600 | 24<字号单位> | 页面标题 |
| `{typography.section}` | 14<字号单位> | 600 | 20<字号单位> | 分区标题 |
| `{typography.body}` | 14<字号单位> | 400 | 20<字号单位> | 列表主文案 |
| `{typography.caption}` | 12<字号单位> | 400 | 16<字号单位> | 副标题、辅助说明 |
| `{typography.micro}` | 10<字号单位> | 400 | 14<字号单位> | 角标、chip |

### 排版原则
- <例如：标题与正文只差一档，靠字重建立层级；不新增第 7 档字号。>

## 3. 布局 Layout

- 间距基数 `{spacing.base}`（4<单位>），只允许整数倍，禁止 5 / 7 / 13 这类非基数间距。
- 常用值：`{spacing.xs}` / `{spacing.sm}` / `{spacing.md}` / `{spacing.lg}` / `{spacing.xl}` / `{spacing.xxl}`。
- 页边距：<值>；列表行左右内边距：<值>；卡片内边距：`{spacing.lg}`；控件间距：`{spacing.md}`。
- 留白原则：<说明哪些区域必须留白、哪些区域允许紧凑。>

## 4. 层次与阴影 Elevation & Depth

| 层级 | 表现 | 用途 |
| --- | --- | --- |
| Flat | 无阴影、无描边 | 页面主体、列表 |
| Hairline | 1<单位> `{colors.hairline}` | 卡片分组 |
| Elevated | <阴影 token> | 弹层、浮层 |

- 阴影原则：<如全站仅一层阴影，说明只用于什么。>

## 5. 形状 Shapes

| Token | 取值 | 用途 |
| --- | --- | --- |
| `{rounded.xs}` | 4<单位> | chip、角标 |
| `{rounded.sm}` | 6<单位> | 输入框 |
| `{rounded.md}` | 8<单位> | 图标底、按钮 |
| `{rounded.lg}` | 12<单位> | 底部按钮、卡片 |
| `{rounded.sheet}` | 24<单位> | 底部弹层顶部圆角 |

## 6. 组件 Components

每个组件写清「用哪些 token + 尺寸 + 状态」，状态只写默认 / 按下 / 禁用 / 加载，不写 hover。

### 按钮
- 主按钮：`{components.button-primary}` — 背景 `{colors.brand}`，文字 `{colors.brand-on}`，高 48<单位>，圆角 `{rounded.lg}`。
- 次按钮：`{components.button-secondary}` — <差异说明>。
- 图标按钮：`{components.button-icon}` — 点击区 ≥ 44<单位>，必须提供无障碍标签。

### 列表与卡片
- 列表行：`{components.list-row}` — 高 ≥ 56<单位>；主文案 `{typography.body}`，副文案 `{typography.caption}`；「为空怎么显示、超长怎么截断」：<规则>。
- 卡片：`{components.card}` — <内边距、分隔方式、是否可点击>。

### 输入与表单
- 输入框：`{components.input}` — 高度、圆角、占位文案 `{colors.hint}`、错误态 `{colors.negative}`。
- 校验：触发时机（即时 / 失焦 / 提交）与错误文案规则：<规则>。

### 弹层与菜单
- 底部弹层：`{components.sheet}` — 顶部圆角 `{rounded.sheet}`，内边距 `{spacing.xl}`，关闭方式：<遮罩 / 返回键 / 取消按钮>，关闭后草稿：<保留 / 丢弃>。
- 页头：高 48<单位> + 状态栏，标题居中。

## 7. 动效 Motion

- 只做状态过渡（展开 / 收起 / 切换），时长 150~250ms，避免装饰性动画。
- 列表增删用默认动画，不自定义位移曲线。

## 8. Do's and Don'ts

### Do
- 页面代码只引用 token，不写裸 `#RRGGBB`、裸字号、裸间距。
- 同一语义只保留一个取值，出现「相似但不同」先合并。
- <补充 2~3 条项目特有规则。>

### Don't
- 禁止出现「差不多」的第二个灰色或第二个品牌色。
- 禁止用颜色单独承载语义（红 / 绿之外必须有符号或文案）。
- <补充 2~3 条项目特有禁区。>

## 9. 响应式与适配 Responsive Behavior

- 断点 / 折叠策略：<说明宽度或屏幕变化时布局怎么变>。
- 系统字号缩放上限：<如 1.3>，超过后截断说明文字而不是撑破布局。
- 最小点击区：44×44<单位>，图标按钮一律满足。

## 10. 暗色 Dark Mode

- <策略：映射 / 跟随系统 / 暂不支持>
- 深色下禁止纯黑底 + 纯白字；对比度 ≥ 4.5:1。

## 11. 可访问性 Accessibility

- 所有图标按钮提供无障碍标签（Web 用 `aria-label`，Android 用 `contentDescription`，iOS 用 `accessibilityLabel`）。
- 文本与背景对比度 ≥ 4.5:1（大字号 ≥ 3:1）。
- 动态内容变化需要可被读屏感知。

## 12. 迭代指南 Iteration Guide

1. 一次只改一个组件，直接引用它的 token 名（如 `{components.button-primary}`）。
2. 组件变体（按下 / 禁用 / 加载）单独写键或状态说明，不用内联 hex。
3. 新增 token 先改本文件，再改代码；一次提交只引入一组新 token。
4. 只写能从现有页面观察到的状态；观察不到的写入 Known Gaps。

## 13. 已知缺口 Known Gaps

- <未覆盖的状态或页面，例如「表单校验错误态尚未设计」。>

## 14. 检查清单

- [ ] 页面内没有裸色值 / 裸字号 / 裸间距
- [ ] 所有间距是基数的整数倍
- [ ] 图标按钮点击区 ≥ 44×44<单位>
- [ ] 金额与数字使用等宽数字字体
- [ ] 空态 / 错误态都有文案，且颜色取自语义 token
- [ ] 正文中引用的 token 都在 frontmatter 中定义
- [ ] 全文件单位统一且符合项目平台
