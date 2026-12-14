# 提交与分支规范

本仓库采用 **Conventional Commits 1.0.0** 与主干开发（trunk-based）。提交信息由 `commitlint` 在 `commit-msg` 钩子校验，PR 合并后用于生成变更记录。

## 1. 提交信息结构

```text
<type>(<scope>): <subject>

[可选正文：为什么改，而不只是改了什么]

[可选脚注：BREAKING CHANGE / Closes #123]
```

- `type`：必填，见下表。
- `scope`：可选，推荐填写，见第 3 节；不确定时省略，不要臆造。
- `subject`：必填，祈使句或名词短语，中文可用，**不超过 72 字符**，结尾不加句号。
- 正文与脚注之间空一行；正文每行 ≤ 120 字符。

## 2. 允许的类型

| type       | 含义                           | 版本影响   |
| ---------- | ------------------------------ | ---------- |
| `feat`     | 新增功能或页面                 | minor      |
| `fix`      | 修复缺陷                       | patch      |
| `docs`     | 仅文档变更                     | 无         |
| `style`    | 样式、令牌、格式化（不改逻辑） | 无         |
| `refactor` | 重构（不新增功能、不修缺陷）   | 无         |
| `perf`     | 性能优化                       | patch      |
| `test`     | 新增或调整测试                 | 无         |
| `build`    | 构建系统、依赖升级             | 无 / patch |
| `ci`       | CI/CD 配置与脚本               | 无         |
| `chore`    | 杂项（不影响源码与测试）       | 无         |
| `revert`   | 回滚既有提交                   | 视情况     |

## 3. 推荐 scope

`app`（应用入口与整体）· `router` · `store` · `ui`（基础组件）· `brand`（品牌资产）· `styles`（令牌与全局样式）· `docs` · `ci` · `deps` · `config` · `test` · `release`

## 4. 示例

```text
feat(ui): 新增 AppSwitch 组件与单元测试
fix(router): 404 页面在子路径部署下丢失样式
style(brand): 调整墨笔渐变的浓淡层次
docs(workflow): 补充 PRD 验收标准模板
build(deps): 升级 Vite 至 8.4.2
ci: 为 E2E 任务缓存 Playwright 浏览器
refactor(store): 将主题逻辑收敛到 setup store
```

反例与原因：

```text
update code                 # 缺少 type 与信息量
feat: 修改了一些东西。        # 无意义描述 + 结尾句号
FEAT(UI): Add Switch        # type 必须小写
feat(ui): add switch.       # 结尾句号（commitlint 拒绝）
```

## 5. 破坏性变更

- 在 type/scope 后加 `!`：`feat(ui)!: 重命名 Button 的 kind 属性为 variant`
- 或在脚注中声明：

```text
feat(ui): 统一组件尺寸命名为 sm/md/lg

BREAKING CHANGE: 移除 size="small|medium|large"，请改用 sm/md/lg。
```

破坏性变更必须同时更新文档与迁移说明，并在 PR 描述中标注。

## 6. 分支模型

| 分支        | 用途                     | 命名                                  |
| ----------- | ------------------------ | ------------------------------------- |
| `main`      | 唯一长期分支，始终可部署 | `main`                                |
| 功能        | 新页面、新组件           | `feat/<slug>`                         |
| 修复        | 缺陷修复                 | `fix/<slug>`                          |
| 文档 / 杂项 | 文档、依赖、配置         | `docs/<slug>`、`chore/<slug>`         |
| 紧急修复    | 线上问题                 | `hotfix/<slug>`，合入后立即打补丁版本 |

- slug 使用小写英文与连字符：`feat/design-system-page`。
- 禁止直接向 `main` 推送；通过 PR 合并（建议 squash merge，保持线性历史）。
- 分支存活时间尽量短；合并后删除远端分支。

## 7. PR 规范

- **标题**与 squash 后的提交信息保持一致，遵循同一套 type/scope 规则。
- **描述**使用仓库的 PR 模板：变更说明、类型、验收方式、自查清单、关联 Issue。
- 一个 PR 只解决一个问题；超过 400 行有效改动时考虑拆分。
- 合并前必须：CI 全绿、至少一位评审通过、无未解决评论。
- 涉及视觉变更时附明暗主题截图；涉及流程时更新文档链接。

## 8. 本地钩子

| 钩子       | 命令                                     | 失败即阻止 |
| ---------- | ---------------------------------------- | ---------- |
| pre-commit | `lint-staged`（ESLint --fix + Prettier） | 是         |
| commit-msg | `commitlint --edit`                      | 是         |
| pre-push   | `vue-tsc --noEmit`                       | 是         |

跳过钩子（`--no-verify`）仅限紧急情况，且必须在 PR 中说明原因并补跑 `pnpm verify`。

## 9. 版本与发布

- 版本号遵循 SemVer，来源为 `package.json`。
- 发布：`pnpm version patch|minor|major` → `git push --follow-tags`，推送 `v*.*.*` 标签触发 `release.yml`，自动生成 Release Notes 与构建产物压缩包。
- 变更记录由 Conventional Commits 推导，因此提交信息质量直接影响发布说明。

## 10. 常见问题

**可以用中文写 subject 吗？** 可以，保持简洁、无句号；type 与 scope 仍使用英文小写。

**一个提交包含多个关注点怎么办？** 拆分提交：例如「新增组件」与「更新文档」分开，便于回滚与生成 release notes。

**scope 不在枚举里会被拒绝吗？** 不会，`scope-enum` 配置为 warning（不阻断）；但请优先使用推荐值。

**如何关联 Issue？** 在正文或脚注写 `Closes #123`，PR 合并时自动关闭。
