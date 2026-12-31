# 用户管理模块 · 详细设计

| 项 | 内容 |
| --- | --- |
| 需求任务 | 用户管理模块 |
| 涉及菜单（菜单码） | 用户列表（USER_LIST）、角色分配（ROLE_ASSIGN）、权限配置（PERM_CONFIG） |
| 参考需求文档 | `docs/requirements/用户管理模块.md`（文档状态：已确认；最后确认：2026-12-31） |
| 参考概要设计（可选） | `docs/design/用户管理模块.md`（文档状态：已确认；最后确认：2026-12-31） |
| 输入模式 | 需求 + 概要 |
| 本期范围 / 优先级 | P0 本期（FR-USER-01~04、FR-ROLE-01、FR-PERM-01~03）；P1 可延后（FR-USER-05、FR-ROLE-02）；NFR-01~04 全局 |
| 接口契约状态 / 路径 | 待对齐；建议 `api/openapi.yaml`（未生成，本文件接口摘要作为临时基线，生成后以 OpenAPI / api-alignment 为准） |
| 文档状态 | 已确认 |
| 最后确认 | 2026-12-31 需求方 |
| 迁移版本 | v1.0 → v1.1（新增用户、角色、权限及关联表） |

## 1. 范围与输入基线

- 本任务覆盖：管理后台「用户管理」下的用户列表（USER_LIST）、角色分配（ROLE_ASSIGN）、权限配置（PERM_CONFIG）三个菜单。
- 功能范围：FR-USER-01~05、FR-ROLE-01~02、FR-PERM-01~03；非功能范围：NFR-01~04。
- 涉及角色：SUPER_ADMIN、USER_ADMIN、AUDITOR、USER。
- 关联页面 / 控件：用户列表页、角色分配页、权限配置页及其筛选/表格/表单弹窗/确认弹窗/权限点树。
- 范围外：登录 / SSO / 注册实现、角色 CRUD 与权限点页面维护、组织架构与部门级数据权限、短信/邮件通知。
- 依赖与假设（被证伪时转为待确认问题并记入变更记录）：现有认证模块提供登录态与当前用户上下文；角色与权限点由初始化 / 版本脚本维护；预置角色 SUPER_ADMIN、USER_ADMIN、AUDITOR、USER；接口响应沿用管理后台统一包装 `{ code, message, data, traceId }`。

## 2. 数据模型

### 2.1 表 / 集合

**`sys_user` 用户**

| 字段 | 类型 / 精度 | 默认值 | 可空 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | BIGINT | 自增 | 否 | 主键 |
| `username` | VARCHAR(50) | — | 否 | 登录账号，唯一，创建后不可改 |
| `password_hash` | VARCHAR(100) | — | 否 | BCrypt 哈希，永不返回 |
| `must_change_password` | TINYINT(1) | 0 | 否 | 重置密码后置 1 |
| `display_name` | VARCHAR(64) | — | 否 | 姓名 |
| `phone` | VARCHAR(20) | NULL | 是 | 手机号 |
| `email` | VARCHAR(128) | NULL | 是 | 邮箱 |
| `remark` | VARCHAR(255) | NULL | 是 | 备注 |
| `status` | TINYINT(1) | 1 | 否 | 1 启用 / 0 停用 |
| `version` | INT | 0 | 否 | 乐观锁版本号 |
| `created_at` | DATETIME(3) | CURRENT_TIMESTAMP | 否 | 创建时间 |
| `updated_at` | DATETIME(3) | CURRENT_TIMESTAMP ON UPDATE | 否 | 更新时间 |

**`sys_role` 角色**

| 字段 | 类型 / 精度 | 默认值 | 可空 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | BIGINT | 自增 | 否 | 主键 |
| `code` | VARCHAR(50) | — | 否 | 角色编码，唯一：SUPER_ADMIN / USER_ADMIN / AUDITOR / USER |
| `name` | VARCHAR(64) | — | 否 | 角色名称 |
| `built_in` | TINYINT(1) | 0 | 否 | 是否内置角色 |
| `permission_version` | INT | 0 | 否 | 权限版本号，权限变更时递增 |
| `created_at` / `updated_at` | DATETIME(3) | CURRENT_TIMESTAMP | 否 | 创建 / 更新时间 |

**`sys_permission` 权限点**

| 字段 | 类型 / 精度 | 默认值 | 可空 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | BIGINT | 自增 | 否 | 主键 |
| `parent_id` | BIGINT | 0 | 否 | 父权限点，0 为根 |
| `code` | VARCHAR(100) | — | 否 | 权限编码，唯一，如 `admin:user:list` |
| `name` | VARCHAR(64) | — | 否 | 权限点名称 |
| `type` | VARCHAR(16) | — | 否 | `menu` / `api` |
| `route` | VARCHAR(128) | NULL | 是 | 菜单路由或接口路径 |
| `sort_order` | INT | 0 | 否 | 排序 |
| `created_at` | DATETIME(3) | CURRENT_TIMESTAMP | 否 | 创建时间 |

**`sys_user_role` 用户角色关联**

| 字段 | 类型 / 精度 | 默认值 | 可空 | 说明 |
| --- | --- | --- | --- | --- |
| `user_id` | BIGINT | — | 否 | 联合主键；关联 `sys_user.id` |
| `role_id` | BIGINT | — | 否 | 联合主键；关联 `sys_role.id` |
| `created_at` | DATETIME(3) | CURRENT_TIMESTAMP | 否 | 关联时间 |

**`sys_role_permission` 角色权限关联**

| 字段 | 类型 / 精度 | 默认值 | 可空 | 说明 |
| --- | --- | --- | --- | --- |
| `role_id` | BIGINT | — | 否 | 联合主键；关联 `sys_role.id` |
| `permission_id` | BIGINT | — | 否 | 联合主键；关联 `sys_permission.id` |
| `created_at` | DATETIME(3) | CURRENT_TIMESTAMP | 否 | 关联时间 |

### 2.2 约束、索引、删除策略、保留 / 归档

- 主键：各表 `id`；关联表 `(user_id, role_id)`、`(role_id, permission_id)` 联合主键。
- 唯一约束：`sys_user.username`、`sys_role.code`、`sys_permission.code` 唯一。
- 索引：`sys_user(status, created_at)`、`sys_user(display_name)`、`sys_user_role(role_id)`、`sys_role_permission(permission_id)`、`sys_permission(parent_id, sort_order)`。
- 外键 / 级联：`sys_user_role.user_id` 指向 `sys_user.id`、`role_id` 指向 `sys_role.id`；`sys_role_permission` 同理，删除关联表记录时采用级联清理（同一事务内删除关联）；用户和角色不提供物理删除接口，只做停用/禁用。
- 删除策略：`sys_user` 停用不物理删除；`sys_role` / `sys_permission` 本迭代无删除接口；`sys_user_role` 为全量替换时删除旧关联后插入新关联；`sys_role_permission` 同理。
- 保留 / 归档 / 清理：禁用用户与角色保留历史数据；权限变更通过审计日志保留（默认不少于 90 天，按平台审计策略）；不自动清理权限点。

### 2.3 迁移步骤、回填与校验标准、旧数据兼容、回滚

- 迁移步骤：按依赖顺序创建 `sys_user`、`sys_role`、`sys_permission`、`sys_user_role`、`sys_role_permission` → 创建索引与外键 → 执行种子脚本写入四个预置角色和权限点 → 创建首个 SUPER_ADMIN 并绑定 SUPER_ADMIN 角色 → 校验 → 上线后按需将存量用户默认绑定 USER 角色（若存量用户表存在）。
- 回填与校验标准：每个预置角色存在且 `built_in=1`；每个菜单/API 权限点编码唯一且与接口路径一一对应；SUPER_ADMIN 的 `sys_role_permission` 记录数等于权限点总数；旧用户迁移数量与源表一致且缺失角色时补绑 USER；所有用户至少有一个角色；至少有一个启用 SUPER_ADMIN。
- 旧数据兼容：新增表不改旧表字段；初始化管理员通过配置 `BOOTSTRAP_SUPER_ADMIN_USERNAME` 绑定首个 SUPER_ADMIN，不自动重置旧密码；存量无角色用户迁移时补绑 USER；旧登录接口保持原响应结构。
- 回滚：迁移脚本只做增量创建，不 DROP 新表；应用回滚保留新增数据；种子脚本记录版本，可按版本停止后续初始化；回滚后旧登录与旧功能不受影响。

## 3. 接口与契约

统一返回结构：`{ "code": 0, "message": "ok", "data": ..., "traceId": "..." }`；分页 `data` 为 `{ page, pageSize, total, list }`。权限校验失败统一返回 `40300`。

> 字段契约以 `api-alignment` / OpenAPI 为准，引用路径：`api/openapi.yaml`（待生成；本文件只列接口摘要和错误码，生成后以契约字段为准并回写本文件）。
> 契约状态 / 版本 / 兼容与废弃策略：待对齐；当前按本文件接口摘要作为 v1 临时基线；兼容现有管理后台响应结构，无废弃接口；契约生成后字段差异以 OpenAPI 为准。

| 错误码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 40001 | 参数校验失败 |
| 40100 | 未登录 / 登录已失效 |
| 40300 | 无权限 / 权限未配置 |
| 40401 | 用户不存在 |
| 40402 | 角色不存在 |
| 40900 | 账号已存在 |
| 40901 | 手机号或邮箱已存在（预留） |
| 40902 | 版本冲突，请刷新后重试 |
| 40903 | 越权或保护规则触发（不能操作自己 / 最后一个超级管理员 / 内置角色） |
| 50000 | 服务内部错误（记录 traceId） |

### 3.1 读接口

| 接口与签名 | 请求响应摘要 | 数据来源 | 权限 / 数据范围 | 缓存 / 线程上下文 | 失败返回 / 错误码 |
| --- | --- | --- | --- | --- | --- |
| `GET /api/admin/users`（分页） | 请求：`page, pageSize, keyword, status, roleId`；响应：用户列表（不含 `password_hash`，AUDITOR 手机号/邮箱脱敏 + 分页信息） | `sys_user` + `sys_user_role` + `sys_role` | 用户列表菜单权限；`data_scope=ALL`；AUDITOR 脱敏 | 无缓存 | 40001 / 40100 / 40300 / 50000 |
| `GET /api/admin/users/{id}`（详情） | 响应：用户详情、角色标签（AUDITOR 脱敏） | `sys_user` + `sys_user_role` + `sys_role` | 用户列表菜单权限；`data_scope=ALL`；AUDITOR 脱敏 | 无缓存 | 40100 / 40300 / 40401 / 50000 |
| `GET /api/admin/roles`（角色列表） | 响应：角色列表（`id, code, name`） | `sys_role` | 用户列表或角色分配菜单权限 | 可短缓存 60s，变更后清理 | 40100 / 40300 / 50000 |
| `GET /api/admin/permissions`（权限点树） | 响应：权限点树（`id, parentId, code, name, type, route`） | `sys_permission` | 权限配置菜单权限；仅 SUPER_ADMIN | 可缓存 5min，版本变化清理 | 40100 / 40300 / 50000 |
| `GET /api/admin/roles/{roleId}/permissions`（角色权限查询） | 响应：角色信息 + 权限点 ID 列表 + `permissionVersion` | `sys_role` + `sys_role_permission` | 权限配置菜单权限；仅 SUPER_ADMIN | 无缓存，读库 | 40100 / 40300 / 40402 / 50000 |

### 3.2 写接口

| 接口与签名 | 请求响应摘要 | 数据来源 | 权限 / 数据范围 | 缓存 / 线程上下文 | 事务边界 / 幂等 / 并发锁 | 失败返回 |
| --- | --- | --- | --- | --- | --- | --- |
| `POST /api/admin/users`（创建用户） | 请求：`username, displayName, password, phone?, email?, remark?`；响应：新用户 ID | `sys_user` + `sys_user_role` | 用户新建权限；仅 SUPER_ADMIN / USER_ADMIN；ALL | 无缓存 | 事务：用户 + 默认 USER 角色绑定；幂等：`username` 唯一；无锁 | 40001 / 40300 / 40900 / 40902 / 50000 |
| `PUT /api/admin/users/{id}`（编辑用户） | 请求：`displayName, phone?, email?, remark?, version`；响应：更新后的用户摘要 | `sys_user` | 用户编辑权限；不可操作 SUPER_ADMIN 用户（USER_ADMIN）；ALL | 用户详情无缓存 | 事务：单表；幂等：`version` 乐观锁 | 40001 / 40100 / 40300 / 40401 / 40902 / 50000 |
| `PATCH /api/admin/users/{id}/status`（启停） | 请求：`status`；响应：更新后的状态 | `sys_user` | 用户启停权限；SUPER_ADMIN / USER_ADMIN；ALL | 清理用户权限/会话缓存（尽力） | 事务：单表；保护：不能停用自己、最后一个启用 SUPER_ADMIN、USER_ADMIN 不可操作 SUPER_ADMIN 用户 | 40100 / 40300 / 40401 / 40903 / 50000 |
| `POST /api/admin/users/{id}/reset-password`（重置密码） | 请求：`newPassword`；响应：无业务数据 | `sys_user` | 用户重置密码权限；SUPER_ADMIN / USER_ADMIN；不可操作 SUPER_ADMIN 用户（USER_ADMIN）；ALL | 清理该用户会话与权限缓存 | 事务：单表 + BCrypt 哈希；幂等：不要求，重复提交等效重新设置 | 40001 / 40100 / 40300 / 40401 / 40903 / 50000 |
| `PUT /api/admin/users/{id}/roles`（分配角色） | 请求：`roleIds`（至少 1 个）、`version`；响应：分配后的角色列表 | `sys_user_role` + `sys_role` | 角色分配权限；SUPER_ADMIN / USER_ADMIN；USER_ADMIN 不可操作 SUPER_ADMIN 用户或角色，不可修改自己的角色；ALL | 清理目标用户权限缓存 | 事务：删除旧关联 + 插入新关联；幂等：全量替换；乐观锁 `sys_user.version` | 40001 / 40100 / 40300 / 40401 / 40902 / 40903 / 50000 |
| `PUT /api/admin/roles/{roleId}/permissions`（配置角色权限） | 请求：`permissionIds`、`permissionVersion`；响应：`permissionVersion` | `sys_role_permission` + `sys_role.permission_version` | 权限配置权限；仅 SUPER_ADMIN；ALL | 清理角色权限缓存 | 事务：全量替换 + `permission_version+1`；幂等：全量替换，版本冲突保护；SUPER_ADMIN 角色不可修改 | 40001 / 40100 / 40300 / 40402 / 40902 / 40903 / 50000 |

### 3.3 外部 / 异步接口

| 接口与方式 | 用途 / 触发 | 协议 / 版本 | 请求 / 响应摘要 | 重试 / 超时 / 失败处理 |
| --- | --- | --- | --- | --- |
| 现有认证模块会话失效 | 停用用户、重置密码后使现有会话失效 | 进程内调用 / 平台会话服务 | 入参 `userId`；无业务响应 | 尽力立即清理；失败记录告警，鉴权按用户状态兜底 |
| 平台审计日志（如有） | 用户/角色/权限变更记录 | 平台审计接口 / 本地日志 | 操作人、动作、目标、结果、traceId | 不阻断主流程；失败告警并记录补偿；保留期按平台策略（暂定 90 天） |

## 4. 页面 / 菜单 / 角色映射

| 页面 / 控件 / 状态 或 菜单 / FR | 角色 / 范围 | 接口 / 数据源 | 派生 / 触发方式 | 刷新 / 失败表现 |
| --- | --- | --- | --- | --- |
| 用户列表页 / 筛选区 | SUPER_ADMIN、USER_ADMIN、AUDITOR；ALL | `GET /api/admin/users`（keyword/status/roleId/page/pageSize） | 点击查询或回车触发；参数来自筛选区 | 查询成功刷新表格与分页；失败保留筛选条件并提示重试；AUDITOR 字段由后端脱敏 |
| 用户列表页 / 用户表格与分页器 | SUPER_ADMIN、USER_ADMIN、AUDITOR；ALL | 同上 | 页面加载/查询/分页触发；角色标签来自用户列表响应 | 成功展示列表；空数据显示空态；加载中骨架/loading |
| 用户列表页 / 新建用户按钮与表单弹窗 | SUPER_ADMIN、USER_ADMIN；ALL | `POST /api/admin/users` | 提交弹窗表单触发；成功后关闭弹窗并刷新列表 | 失败保留输入并按错误码提示（40900 账号已存在等） |
| 用户列表页 / 详情与编辑弹窗 | SUPER_ADMIN、USER_ADMIN、AUDITOR；ALL | `GET /api/admin/users/{id}`、`PUT /api/admin/users/{id}` | 点击详情/编辑触发；编辑提交带 `version` | 版本冲突 40902 提示刷新重试；AUDITOR 只读且脱敏 |
| 用户列表页 / 启停按钮与确认弹窗 | SUPER_ADMIN、USER_ADMIN；ALL | `PATCH /api/admin/users/{id}/status` | 确认弹窗确认触发；成功后刷新列表状态 | 失败保持原状态并提示保护规则（40903） |
| 用户列表页 / 重置密码按钮与弹窗 | SUPER_ADMIN、USER_ADMIN；ALL | `POST /api/admin/users/{id}/reset-password` | 提交新密码触发；成功后关闭弹窗并提示 | 失败保留输入并提示密码策略/越权 |
| 角色分配页 / 用户信息区与角色多选列表 | SUPER_ADMIN、USER_ADMIN；ALL | `GET /api/admin/users/{id}`、`GET /api/admin/roles`、`PUT /api/admin/users/{id}/roles` | 页面加载读取 `userId`；保存全量提交 `roleIds + version` | 成功后返回/刷新；失败保持勾选并提示；加载失败可重试 |
| 权限配置页 / 角色选择器与权限点树 | SUPER_ADMIN；ALL | `GET /api/admin/permissions`、`GET /api/admin/roles`、`GET /api/admin/roles/{roleId}/permissions` | 页面加载/选择角色触发；树节点来自权限点树，勾选来自角色权限查询 | 成功后展示树与回显；失败显示错误并重试；SUPER_ADMIN 只读 |
| 权限配置页 / 保存按钮 | SUPER_ADMIN；ALL | `PUT /api/admin/roles/{roleId}/permissions` | 点击保存提交 `permissionIds + permissionVersion` | 成功刷新 `permissionVersion`；失败保留勾选并提示冲突/保护规则 |
| 角色权限 / 无权限访问状态 | 所有角色；ALL | 鉴权中间件 / 接口返回 40300 | 请求时校验菜单与接口权限；无权限页面不展示菜单/按钮 | 40300 展示无权限提示；前端隐藏不等于后端放行 |

## 5. 权限与数据范围落地

### 5.1 权限点与接口关系

| 权限点编码 | 名称 | 类型 | 对应接口 / 菜单 |
| --- | --- | --- | --- |
| `admin:user:list` | 用户列表查询 | api | `GET /api/admin/users`、`GET /api/admin/users/{id}` |
| `admin:user:create` | 新建用户 | api | `POST /api/admin/users` |
| `admin:user:edit` | 编辑用户 | api | `PUT /api/admin/users/{id}` |
| `admin:user:status` | 启用/停用用户 | api | `PATCH /api/admin/users/{id}/status` |
| `admin:user:reset-password` | 重置密码 | api | `POST /api/admin/users/{id}/reset-password` |
| `admin:role:assign` | 角色分配 | api | `GET /api/admin/roles`、`PUT /api/admin/users/{id}/roles` |
| `admin:permission:tree` | 权限点树查看 | api | `GET /api/admin/permissions` |
| `admin:permission:role:view` | 角色权限查看 | api | `GET /api/admin/roles/{roleId}/permissions` |
| `admin:permission:role:edit` | 角色权限配置 | api | `PUT /api/admin/roles/{roleId}/permissions` |
| `menu:user:list` | 用户列表菜单 | menu | `/admin/users` |
| `menu:role:assign` | 角色分配菜单 | menu | `/admin/roles/assign` |
| `menu:permission:config` | 权限配置菜单 | menu | `/admin/permissions` |

### 5.2 角色权限矩阵

| 角色 | 用户列表 | 新建/编辑/启停/重置密码 | 角色分配 | 权限配置 |
| --- | --- | --- | --- | --- |
| SUPER_ADMIN | 全部权限（固定全量） | 允许 | 允许（受保护规则） | 允许（SUPER_ADMIN 角色只读） |
| USER_ADMIN | 查询、详情、新建、编辑、启停、重置密码、分配非 SUPER_ADMIN 角色 | 允许（不可操作 SUPER_ADMIN 用户） | 允许（不可分配/移除 SUPER_ADMIN 角色、不可改自己角色） | 无 |
| AUDITOR | 只读查询、详情（手机号/邮箱脱敏） | 无 | 无 | 无 |
| USER | 无 | 无 | 无 | 无 |

### 5.3 规则

- 接口鉴权：每次请求校验登录态与当前用户权限点；接口权限失败返回 `40300`，不返回敏感资源内容；菜单权限与按钮显隐只做体验优化，服务端接口强制校验。
- 数据范围：`data_scope` 仅 `ALL`；`SELF` 预留，过滤规则 `created_by = current_user_id`，越权返回 `40401` 或 `40300`；本迭代用户管理角色为 `ALL`。
- 保护规则：不能停用自己；不能移除自己 SUPER_ADMIN 角色；至少保留一个启用 SUPER_ADMIN；USER_ADMIN 不可操作 SUPER_ADMIN 用户及角色；SUPER_ADMIN 权限点集合固定为全部权限且角色权限接口对 `SUPER_ADMIN` 返回 `40903`。
- 认证方式 / 会话失效：管理接口由现有认证模块校验登录态（Token / 会话），未登录返回 `40100`；停用用户或重置密码提交后清理该用户会话与权限缓存；鉴权失败不泄露资源是否存在。
- 租户 / 组织隔离（如适用）：本次不适用；不做租户/部门级行级隔离，数据范围仅 ALL / SELF。
- 敏感字段脱敏与审计：密码只存 BCrypt 哈希且永不返回；AUDITOR 视图手机号、邮箱脱敏；日志与审计事件禁止记录密码/完整敏感信息；审计事件覆盖用户创建/编辑/启停/重置密码、角色分配/移除、角色权限变更；审计失败告警并记录补偿，保留期按平台默认策略（暂定 90 天）。

## 6. 关键时序

### 6.1 用户创建
1. `POST /api/admin/users` 校验登录态、菜单/接口权限、必填与密码策略、账号唯一。
2. 开启事务：插入 `sys_user`（BCrypt 哈希，默认启用）→ 校验 USER 角色存在 → 插入 `sys_user_role(user, USER)`。
3. 提交事务，返回新用户 ID。
4. 记录审计日志（创建人、目标用户、结果、traceId；不记录密码）。
5. 失败：校验直接返回对应错误码；事务回滚并返回 `40900`（账号重复）/ `50000`；审计失败告警但不回滚业务事务。

### 6.2 用户停用 / 重置密码
1. 校验登录态、接口权限、目标用户存在；不能操作自己、不能操作 SUPER_ADMIN（USER_ADMIN）；停用/移除最后一个 SUPER_ADMIN 拒绝 `40903`。
2. 事务：更新 `sys_user.status=0` 或更新 `password_hash`、`must_change_password=1`。
3. 提交事务后清理该用户会话与权限缓存（失败记录告警，后续鉴权读取用户状态兜底）。
4. 记录审计日志。
5. 返回结果；失败时事务回滚，保持原状态与旧登录态。

### 6.3 角色分配
1. 校验操作人权限、至少 1 个角色、角色存在；USER_ADMIN 不得分配/移除 SUPER_ADMIN 角色，不得修改自己角色；至少保留一个启用 SUPER_ADMIN。
2. 乐观锁校验 `sys_user.version`；冲突返回 `40902`。
3. 事务：删除 `sys_user_role` 旧关联 → 插入新关联 → `sys_user.version+1`。
4. 提交后清理目标用户权限缓存；返回新角色列表。
5. 失败回滚、保留原角色；审计记录操作前后角色。

### 6.4 角色权限配置
1. 校验 SUPER_ADMIN、角色存在、角色非 SUPER_ADMIN 内置；`permissionVersion` 乐观锁校验。
2. 事务：全量替换 `sys_role_permission` → `sys_role.permission_version+1`。
3. 提交后清理该角色权限缓存；返回新版本。
4. 失败回滚、保留旧权限并返回 `40902` / `40903`；审计记录前后权限差异。

- 一致性策略（强一致 / 最终一致、事务隔离、重试 / 死信 / 补偿）：数据库事务保证用户、角色、权限关系强一致；权限与角色缓存采用「提交后清理 + TTL / 查库兜底」，为最终一致；停用/重置密码的会话失效尽力立即生效，鉴权按用户状态兜底；审计事件写入不阻断主流程，失败后记录告警并补偿；无消息队列 / 死信 / 外部异步链路。

## 7. 异常、降级与可观测性

| 异常场景 | 处理 / 降级 / 补偿 |
| --- | --- |
| 数据库不可用 / 超时 | 返回 `50000` 与 `traceId`；不返回堆栈；核心写操作事务回滚；监控告警 |
| IO 失败 / 外部接口失败 | 返回明确错误码；幂等请求可重试；审计/会话失效失败记录告警并补偿 |
| 重复提交 | 写接口使用唯一约束 / 乐观锁 / 版本冲突保护；前端按钮提交中禁用并可重试 |
| 并发写冲突 | `sys_user.version` / `permission_version` 乐观锁；返回 `40902`；无自动重试，提示刷新后重试 |
| 并发写冲突 / 数据不一致 | 同事务更新主表与关联表；失败回滚；缓存清理失败靠 TTL / 查库兜底；审计补偿任务异步补齐 |
| 外部 / 异步失败 | 会话失效失败不阻断停用/重置密码，鉴权读用户状态兜底；审计失败告警；无死信/消息队列 |

- **日志与审计**：关键操作记录操作人、动作、菜单码、FR 编号、目标、结果、traceId；密码、Token、完整手机号/邮箱不落明文日志；权限/角色/用户变更记录审计事件，失败告警并记录补偿。
- **指标与告警**：用户列表查询耗时、权限树加载耗时、写接口 5xx 率、权限校验失败次数、缓存清理失败次数；5xx 率或延迟阈值触发告警并保留 traceId 便于排查。

## 8. NFR 落地

- 容量 / 性能假设：管理后台峰值约 20 QPS；用户规模 10 万（年增长 ≤20%）；角色 ≤50；权限点 ≤500；用户查询读写比约 8:2；分页 pageSize ≤100；权限点树 / 角色权限加载 ≤500 节点。假设为设计基线，实际压测后回写 NFR 指标。

| 需求编号 | 类别 | 技术措施 | 验证方式 |
| --- | --- | --- | --- |
| NFR-01 | 性能 | 用户列表索引 `(status, created_at)`、分页上限 100、按 `roleId` 先查 `sys_user_role` 再批量查用户、禁止 N+1；权限树整树查询 + 缓存；写接口仅单表/两表事务 | JMeter 100 并发 / 10 万用户列表查询 P95 < 1s；权限树加载 P95 < 1s；EXPLAIN 与慢 SQL 检查 |
| NFR-02 | 数据量 | 用户分页查询 limit；角色/权限点全量内存组装；权限缓存 + TTL 兜底；批量操作避免逐条查询 | 造数 10 万用户、50 角色、500 权限点验证分页、权限树/角色权限加载耗时与资源占用 |
| NFR-03 | 兼容 | 增量迁移，不改旧表字段；响应包装与现有管理后台一致；旧登录流保持兼容；种子脚本版本化 | 旧登录接口回归；迁移前后数据量核对；接口兼容性用例 |
| NFR-04 | 安全 | 密码 BCrypt 不可逆存储且永不返回；管理接口鉴权 + 数据范围过滤；停用/重置密码会话失效；日志与审计脱敏，不写密码/Token；权限缓存清理 | 安全用例：越权、横向越权、重复提交、密码泄露检查、停用后 Token 失效、最后超管保护、日志脱敏抽检 |

## 9. 需求覆盖矩阵

| 需求编号 | 优先级 | 角色 / 范围 | 概要落点（页面 / 控件） | 设计落点（接口 / 表 / 任务） | 无接口 / 无数据落点说明 | 验证 / 验收方式 |
| --- | --- | --- | --- | --- | --- | --- |
| FR-USER-01 | P0 | SUPER_ADMIN、USER_ADMIN、AUDITOR；ALL | 用户列表页 / 筛选区、用户表格、分页器 | GET `/api/admin/users`；sys_user、sys_user_role、sys_role；索引 `(status, created_at)` | — | 接口分页/筛选/数据范围测试；UI 列表展示与分页验收 |
| FR-USER-02 | P0 | SUPER_ADMIN、USER_ADMIN；ALL | 用户列表页 / 新建用户按钮、用户表单弹窗（新建） | POST `/api/admin/users`；sys_user、sys_user_role；默认 USER 角色 | — | 创建接口、账号唯一冲突、默认 USER 角色测试；UI 弹窗校验验收 |
| FR-USER-03 | P0 | SUPER_ADMIN、USER_ADMIN；ALL | 用户列表页 / 操作列「详情」「编辑」、用户表单弹窗（编辑/详情） | GET `/api/admin/users/{id}` + PUT `/api/admin/users/{id}`；sys_user.version 乐观锁 | — | 详情/编辑接口、乐观锁冲突测试；UI 编辑/详情验收 |
| FR-USER-04 | P0 | SUPER_ADMIN、USER_ADMIN；ALL | 用户列表页 / 启用停用按钮、启停确认弹窗、状态标签 | PATCH `/api/admin/users/{id}/status`；sys_user；会话失效 | — | 启停接口、自停用/最后超级管理员保护、会话失效测试；UI 状态刷新验收 |
| FR-USER-05 | P1 | SUPER_ADMIN、USER_ADMIN；ALL | 用户列表页 / 重置密码按钮、重置密码弹窗 | POST `/api/admin/users/{id}/reset-password`；sys_user；会话失效 | — | 密码策略、must_change_password、会话失效测试；UI 重置弹窗验收 |
| FR-ROLE-01 | P0 | SUPER_ADMIN、USER_ADMIN；ALL | 角色分配页 / 用户信息区、角色多选列表、保存按钮 | GET `/api/admin/roles` + PUT `/api/admin/users/{id}/roles`；sys_user_role、sys_role | — | 角色分配接口、至少 1 个角色、USER_ADMIN 越权与版本冲突测试；UI 保存验收 |
| FR-ROLE-02 | P1 | SUPER_ADMIN、USER_ADMIN、AUDITOR；ALL | 用户列表页 / 角色标签；角色分配页 / 当前角色回显；用户详情弹窗 | GET `/api/admin/users`、GET `/api/admin/users/{id}`；sys_user_role、sys_role | — | 列表/详情/角色分配回显测试与 UI 验收 |
| FR-PERM-01 | P0 | SUPER_ADMIN；ALL | 权限配置页 / 权限点树 | GET `/api/admin/permissions`；sys_permission；初始化权限点 | — | 权限点树初始化、树结构、无权限 40300 测试；UI 树展示验收 |
| FR-PERM-02 | P0 | SUPER_ADMIN；ALL | 权限配置页 / 角色选择器、权限点树回显 | GET `/api/admin/roles/{roleId}/permissions`；sys_role_permission | — | 角色权限查询、SUPER_ADMIN 只读、40402 测试；UI 回显验收 |
| FR-PERM-03 | P0 | SUPER_ADMIN；ALL | 权限配置页 / 权限点树、保存按钮 | PUT `/api/admin/roles/{roleId}/permissions`；sys_role_permission、sys_role.permission_version；缓存清理 | — | 角色权限保存、permission_version 递增、缓存清理后生效、内置角色保护测试；UI 保存验收 |
| NFR-01 | — | 全局 | 用户列表页 / 分页器、加载态 | §8 索引、分页、批量查询与压测验证；GET `/api/admin/users` | — | JMeter 100 并发 / 10 万用户 P95 压测；EXPLAIN 与慢 SQL 检查 |
| NFR-02 | — | 全局 | 用户列表页 / 分页器、筛选区 | §8 数据规模与索引、权限点树/角色缓存 | — | 10 万用户造数验证分页、权限树加载耗时与资源占用 |
| NFR-03 | — | 全局 | — | 增量迁移脚本、旧登录兼容、响应结构保持一致 | 非界面需求：由 §8 兼容措施与回归承接 | 旧登录接口回归、迁移前后用户数量一致、兼容性接口用例 |
| NFR-04 | — | 全局 | 各页面 / 菜单与按钮权限显隐、AUDITOR 脱敏字段、无权限页 | §5 权限与数据范围、§7 日志审计、BCrypt、会话失效、脱敏 | 接口鉴权、会话失效、审计由 §5、§7 承接 | 安全用例：越权、横向越权、重复提交、密码泄露检查、停用后 Token 失效、最后超管保护、日志脱敏抽检 |

## 10. 实施与发布

1. 数据层：创建 `sys_user`、`sys_role`、`sys_permission`、`sys_user_role`、`sys_role_permission` 及索引；按顺序执行种子脚本与首个 SUPER_ADMIN 初始化脚本。
2. 领域/服务层：实现用户查询/创建/编辑/启停/重置密码、角色分配、角色权限查询/配置服务；统一权限校验与数据范围过滤、保护规则、审计记录。
3. 接口层：实现 §3 读/写接口，统一响应包装与错误码、分页、权限校验、参数校验；清理权限/会话缓存。
4. 前端层：按 `docs/design/用户管理模块.md` 实现用户列表页、角色分配页、权限配置页及控件/状态/校验/权限显隐。
5. 迁移与开关：执行增量建表 + 种子/管理员脚本，校验表结构、索引、预置角色/权限点、SUPER_ADMIN 全量授权、旧用户数量一致；配置 `feature.user-management.enabled` 特性开关。
6. 验证后发布：先仅 SUPER_ADMIN 灰度验证用户列表、角色分配、权限配置与保护规则；通过角色权限配置放开 USER_ADMIN / AUDITOR；逐项验证 §9 覆盖矩阵的验证/验收方式。
7. 旧数据兼容：不修改旧表字段；旧登录与既有接口响应保持兼容；存量无角色用户按迁移方案补绑 USER 角色；不自动重置旧密码。

- **改动文件 / 模块清单（建议）**：
  - 数据迁移：`sys_user`、`sys_role`、`sys_permission`、`sys_user_role`、`sys_role_permission` 建表/种子脚本；
  - 领域：用户服务、角色服务、权限配置服务、权限校验/数据范围组件、审计组件；
  - 接口：`/api/admin/users`、`/api/admin/roles`、`/api/admin/permissions` 相关控制器/DTO/校验；
  - 前端：用户列表页、角色分配页、权限配置页、权限指令/菜单路由守卫；
  - 配置：`feature.user-management.enabled`、`BOOTSTRAP_SUPER_ADMIN_USERNAME`、密码策略、审计保留期配置。
- **特性开关 / 灰度 / 回滚**：
  - 先内部管理员灰度开放用户管理菜单与接口；验证通过后再给 USER_ADMIN / AUDITOR 授予菜单权限；
  - 开关关闭时相关菜单隐藏、接口返回 404/403（按平台规范），不影响旧功能；
  - 回滚优先回退应用版本、隐藏菜单、保留新增表与数据；禁止直接删除用户/角色/权限数据。
- **迁移 / 发布策略**：
  - 迁移前备份用户/角色/权限相关表；执行增量建表与初始化脚本，运行校验脚本确认表结构、索引、种子角色/权限点、SUPER_ADMIN 全量授权、旧用户数量一致；
  - 不做双写与停机切流（新增表与旧登录兼容），按应用版本发布；发布顺序：数据迁移 → 后端接口 → 前端菜单；先仅 SUPER_ADMIN 灰度，验证后通过角色权限配置放开 USER_ADMIN / AUDITOR；
  - 回滚触发条件：发布后 5xx > 1% 持续 5 分钟、关键接口不可用、权限异常阻断登录/管理；回滚应用版本并关闭 `feature.user-management.enabled`，保留新表与数据，不执行 DROP。
- **验收 / 回归**：
  - 需求验收：用户列表、角色分配、权限配置三个菜单逐条核对 FR-USER/ROLE/PERM 与 NFR 验收；
  - 接口/权限回归：新建用户默认 USER、分配/移除角色、配置权限后下一次请求生效、停用/重置密码会话失效、USER_ADMIN 不可操作 SUPER_ADMIN、最后一个超级管理员保护；
  - UI 回归：按 `docs/design/用户管理模块.md` 核对页面/控件/状态/校验与权限显隐。

## 11. 待确认问题

| 问题 | 来源（需求待确认 / 概要待确认 / 新发现） | 默认处理 | 影响 FR / NFR / 接口 / 表 / 页面或控件 | 待谁确认 | 状态 / 结论 |
| --- | --- | --- | --- | --- | --- |
| 初始管理员账号与密码如何初始化 | 新发现 | 上线前由运维按脚本创建首个 SUPER_ADMIN；不预置弱密码 | 全部 FR / NFR / 页面 / 控件 | 安全负责人 | 已确认：使用环境变量 `BOOTSTRAP_SUPER_ADMIN_USERNAME` 绑定；密码由运维初始化；不自动重置旧密码 |
| 重置密码是管理员输入还是系统生成 | 需求待确认 | 管理员输入新密码；强制下次登录修改 | FR-USER-05 / 用户列表页重置密码弹窗 | 需求方 | 已确认：管理员输入新密码，置 `must_change_password=1` |
| 角色是否可增删改 | 需求待确认 | 角色由初始化脚本维护，仅可分配 | FR-ROLE-01、FR-ROLE-02 / 角色分配页 | 需求方 | 已确认：本次不做角色 CRUD，仅分配角色 |
| 是否需要部门/租户级数据权限 | 需求待确认 | 使用角色级 ALL/SELF 数据范围，不按部门/租户隔离 | FR-USER-01 / 数据模型 / 用户列表页 | 需求方 | 已确认：仅 ALL/SELF，不做部门/租户隔离 |
| 新建用户默认角色与角色最少数量 | 需求待确认 | 默认绑定 USER；分配角色至少保留 1 个 | FR-USER-02、FR-ROLE-01 / 用户表单弹窗、角色分配页 | 需求方 | 已确认：默认 USER；至少 1 个；存量无角色用户迁移时补绑 USER |
| 审计是否独立建表及保留期 | 新发现 | 可先复用平台审计日志 | NFR-04 / 审计组件 / 用户列表页脱敏展示 | 架构/安全 | 已确认：不建独立审计表，复用平台审计日志；失败告警可补偿；保留期按平台策略（暂定 90 天） |
| 首个 SUPER_ADMIN 未配置时如何启动 | 新发现 | 启动检查并告警，不自动创建弱密码管理员 | FR-PERM-01、NFR-04 / 权限点树 / 初始化脚本 | 运维/安全 | 已确认：启动检查种子与配置，缺失则记录告警并禁止进入管理功能，需人工初始化 |
| 权限点树是否支持父子级联勾选 | 新发现 | 只展示层级，不做父子级联 | FR-PERM-03 / 权限配置页权限点树 | 需求方 | 已确认：父子仅展示不级联，权限点保存为全量替换 |

## 12. 变更记录

| 日期 | 变更人 | 变更内容 | 影响菜单 / FR / NFR / 接口 / 表 |
| --- | --- | --- | --- |
| 2026-12-31 | AI（样例） | 基于重构后的详细设计模板生成用户管理模块样例，包含本期范围、接口契约、权限审计、一致性、容量假设、覆盖矩阵与发布策略 | 用户管理全部菜单 / FR / NFR / 接口 / 表 / 页面控件 |
