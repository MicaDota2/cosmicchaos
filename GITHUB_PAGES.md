# 部署到 GitHub Pages（新公开仓库 + omgdota.com 集成）

这个站点是纯静态网站：HTML + CSS + JS + 本地 JSON/CSV，无构建步骤、无外部 CDN、无后端。所有页内链接都是相对路径，可以部署在仓库子路径下。

## 1. 新公开仓库（推荐仓库名：`cosmicchaos`）

1. 在 `MicaDota2` 下新建公开仓库，例如 `cosmicchaos`。
2. 把 `midway-codex` **里面的全部内容**上传到该仓库根目录（`.nojekyll` 也要保留）。
3. 仓库 `Settings → Pages → Build and deployment → Source` 选 `Deploy from a branch`，`Branch` 选 `main`，目录 `/ (root)`，保存。
4. 默认地址通常是 `https://micadota2.github.io/cosmicchaos/`（以仓库 Pages 设置页显示的 URL 为准）。
5. 这份新仓库可作为公开源码仓库和独立镜像；**不要**在仓库里放 `CNAME` 指向 `omgdota.com` 或 `www.omgdota.com`，否则会和现有主页冲突。

## 2. 要得到精确地址 `https://www.omgdota.com/cosmicchaos`

GitHub Pages 的规则：只有绑定在 `<org>.github.io` 用户/组织站上的自定义域名，才会自动共享给同账号的项目站。`MicaDota2/homepage` 是独立的项目站点并绑定了 `www.omgdota.com`，新仓库不会自动获得 `www.omgdota.com/cosmicchaos` 这个子路径。

要得到精确的 `https://www.omgdota.com/cosmicchaos`，最稳的做法：

1. 把 `midway-codex` 文件夹整体复制到 `MicaDota2/homepage` 仓库根目录，并重命名为 `cosmicchaos`（即形成 `homepage/cosmicchaos/index.html`）。
2. 用 `homepage-integration/_includes/header.html` 和 `footer.html` 覆盖 `homepage` 仓库里的同名文件（它们只是在导航/页脚加入了 `/cosmicchaos/` 链接）。
3. 推送 `homepage` 仓库，等 GitHub Pages 重建完成。
4. 访问 `https://www.omgdota.com/cosmicchaos/`。
5. 新公开仓库继续保留一份相同内容，作为独立公开源码仓库/备份。

站点内的链接都是相对路径，放在 `/cosmicchaos/` 子目录下不会断。指南报告已改为静态 `.html`，避免 Jekyll 把 `.md` 转成 `.html` 后链接失效。

## 3. 备选：使用独立子域名（不用把文件复制进 homepage）

如果希望新仓库完全独立、不放进 `homepage` 仓库，可以给新仓库绑定子域名：

1. 在新仓库根目录添加文件 `CNAME`，内容为 `cosmicchaos.omgdota.com`。
2. 在 DNS 服务商添加记录：`cosmicchaos` 的 CNAME 指向 GitHub Pages 提供的目标（与现有 `www` 记录相同，即 `micateamdota2.github.io`，或仓库 Pages 设置页显示的 `<owner>.github.io`）。
3. GitHub Pages 设置里填写自定义域名 `cosmicchaos.omgdota.com` 并开启 HTTPS。
4. 在 `homepage` 的导航/页脚链接到 `https://cosmicchaos.omgdota.com/`。

说明：这是子域名，不是 `www.omgdota.com/cosmicchaos` 子路径，但独立仓库最干净。

## 4. 常见问题

- **为什么点击新仓库链接会出现 404？** 确认仓库已开启 Pages，且仓库根目录直接有 `index.html`（不是 `midway-codex/index.html` 多套一层）。
- **为什么数据 JSON/CSV 打不开？** 确认 `.nojekyll` 已上传到新仓库根目录。
- **放到 homepage 子目录后哪些文件会出问题？** 已避免：指南文档已改为 HTML；`_manifest.json`/`_validation.json` 是内部审计文件，不是站点页面依赖。
- **需要构建吗？** 不需要。
