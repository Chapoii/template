# 部署指南

模板默认交付到 **GitHub Pages**（静态托管），构建产物为纯静态文件，可平滑迁移到任意静态托管平台（Netlify、Vercel、Cloudflare Pages、对象存储 + CDN）。

## 1. 环境变量

| 变量             | 默认           | 说明                                               |
| ---------------- | -------------- | -------------------------------------------------- |
| `VITE_BASE`      | `/`            | 部署基路径。GitHub Pages 项目站点必须为 `/<repo>/` |
| `VITE_APP_TITLE` | `Mugen · 无限` | 页面标题后缀，路由切换时追加页面名                 |

- 本地可通过 `.env.local`（已 gitignore）覆盖，参考 `.env.example`。
- 构建时读取环境变量，**改完必须重新构建**。
- 读取实现：`vite.config.ts` 的 `loadEnv` + `base`；标题实现：`src/router/index.ts`。

## 2. 本地验证

```bash
# 根路径
pnpm build
pnpm preview            # http://localhost:4173

# 模拟 GitHub Pages 子路径
# macOS / Linux
VITE_BASE=/template/ pnpm build && pnpm preview
# Windows PowerShell
$env:VITE_BASE='/template/'; pnpm build; pnpm preview
```

打开 `http://localhost:4173/template/` 检查：

- 静态资源（JS/CSS/favicon）均能加载，无 404；
- 深链接刷新（如 `/template/design-system`）仍渲染应用；
- 切换主题、移动端菜单正常。

## 3. GitHub Pages 首次配置

1. 将仓库推送到 GitHub。
2. 进入 **Settings → Pages**，把 **Build and deployment → Source** 设为 **GitHub Actions**。
3. 推送到 `main`，或手动运行 **Deploy to GitHub Pages** 工作流。
4. 等待 `build` 与 `deploy` 两个 job 成功，访问输出中的 `page_url`。

工作流关键点（`.github/workflows/deploy-pages.yml`）：

```yaml
- run: pnpm build
  env:
    VITE_BASE: /${{ github.event.repository.name }}/
```

> 若仓库名即用户站点（`<user>.github.io`），基路径应为 `/`，请将该行改为 `VITE_BASE: /`。

### 3.1 SPA 深链接回退

GitHub Pages 对不存在的路径返回 `404.html`。`scripts/postbuild.mjs` 会把 `index.html` 复制为 `404.html`，因此任意深链接都会加载应用，再由 Vue Router 渲染对应页面。

同时写入 `.nojekyll`，防止 Pages 用 Jekyll 处理产物（下划线开头的资源会被忽略）。

### 3.2 缓存说明

- `dist/assets/*` 带内容哈希，可长期缓存（Pages 默认行为）。
- `index.html` 不做长缓存，保证新版本可及时生效。
- 若接入 CDN，建议：`/assets/*` → `max-age=31536000, immutable`；`/index.html`、`/404.html` → `no-cache`。

## 4. 自定义域名

1. 在仓库 **Settings → Pages → Custom domain** 填写域名，GitHub 会生成 `CNAME` 提交。
2. 将该文件放入 `public/CNAME`（内容为域名，无协议、无斜杠），保证每次构建都带上。
3. DNS 配置：
   - 根域名：`A` 记录指向 GitHub Pages 的四个 IP（以官方文档为准）；
   - 子域名：`CNAME` 指向 `<user>.github.io`。
4. 将 `VITE_BASE` 改为 `/`，重新构建部署。
5. 在 Pages 设置中启用 **Enforce HTTPS**。

## 5. 其他托管平台

| 平台             | 配置要点                                                                        |
| ---------------- | ------------------------------------------------------------------------------- |
| Netlify / Vercel | 构建命令 `pnpm build`，发布目录 `dist`，`VITE_BASE=/`；SPA 回退到 `index.html`  |
| Cloudflare Pages | 同上；注意 Node 版本选择 22                                                     |
| 对象存储 + CDN   | 上传 `dist` 内容；配置 404 回退到 `index.html`；`VITE_BASE` 与 CDN 路径前缀一致 |

部署到子目录（如 `https://example.com/site/`）时，`VITE_BASE` 必须与该前缀一致，否则资源 404。

## 6. CI/CD 工作流

| 工作流             | 触发              | 说明                                                     |
| ------------------ | ----------------- | -------------------------------------------------------- |
| `ci.yml`           | PR、push `main`   | 质量门禁 + E2E；产物 `dist`、`coverage`、Playwright 报告 |
| `deploy-pages.yml` | push `main`、手动 | 构建并发布 Pages，`concurrency: pages` 保证不并发发布    |
| `release.yml`      | 标签 `v*.*.*`     | 构建、打包 `mugen-dist.zip`、创建 Release                |

常用操作：

- **重跑部署**：Actions → Deploy to GitHub Pages → 选择历史成功运行 → Re-run all jobs。
- **只更内容**：推送 `main` 自动部署；无需手动 build。
- **发布版本**：`pnpm version minor && git push --follow-tags`。
- **依赖更新**：Dependabot 每周一提 PR，合并后自动部署。

## 7. 排错

| 现象                     | 原因                                              | 处理                                                            |
| ------------------------ | ------------------------------------------------- | --------------------------------------------------------------- |
| 页面白屏，控制台资源 404 | `VITE_BASE` 与实际路径不一致                      | 项目站点设 `/<repo>/`，自定义域名设 `/`                         |
| 深链接刷新 404           | 缺少 `404.html` 回退                              | 确认 `pnpm build` 执行了 postbuild；检查产物是否存在 `404.html` |
| 样式全部丢失             | CSS 路径被错误重写或 CDN 前缀不匹配               | 检查 `base` 与 CDN 路径前缀                                     |
| 部署 job 报权限错误      | Pages 未设为 GitHub Actions 或缺少 `pages: write` | 检查 Settings → Pages 与工作流 `permissions`                    |
| 部署成功但仍是旧版本     | 浏览器/CDN 缓存                                   | 强制刷新；确认 `index.html` 未被长缓存                          |
| 字体与设计稿不一致       | 使用系统字体栈，不同平台字形不同                  | 如需统一，引入自托管 woff2（见 `vi.md` 第 4 节）                |
| E2E 在 CI 失败但本地通过 | 未先构建，或端口占用                              | 先 `pnpm build`；CI 使用 `--strictPort` 与固定 4173 端口        |
| 主题闪烁                 | 首屏内联脚本失效（隐私模式禁用 localStorage）     | 已做 try/catch 兜底；确认 `index.html` 脚本未被 CSP 拦截        |

## 8. 安全与合规

- 模板不含后端与鉴权；如需登录，接入 BaaS 或自有 API，不要在静态产物中放密钥。
- 所有 `VITE_*` 变量都会进入客户端产物，**不要**用于存放密钥。
- 外链统一 `rel="noopener noreferrer"`；避免 `v-html`（ESLint 已禁止）。
- 若配置 CSP，需允许内联首屏主题脚本，或将其改为带 nonce/hash 的外部脚本。

## 9. 发布检查清单

- [ ] `pnpm verify` 通过
- [ ] 以目标 `VITE_BASE` 构建并本地预览通过
- [ ] 首页 / 设计系统 / 404 / 深链接均正常
- [ ] 明暗主题与移动端视口正常
- [ ] favicon、页面标题、meta 描述正确
- [ ] 自定义域名（如有）已启用 HTTPS
- [ ] 回滚方式已确认
