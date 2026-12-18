# 部署到 GitHub Pages（独立公开仓库）

这个攻略站是一个纯静态网站，所有站内链接均为相对路径，可独立部署到新仓库，不依赖 `MicaDota2/homepage`，修改它不会影响主站。

## 推荐方案：新仓库 + 独立子域名

1. 新建公开仓库，例如 `MicaDota2/cosmicchaos`。
2. 把 `midway-codex` **里面的全部内容**上传到新仓库根目录（保留 `.nojekyll`）。
3. `Settings → Pages → Build and deployment → Source` 选 `Deploy from a branch`，`Branch` 选 `main`，目录 `/ (root)`。
4. 如果要绑定 `https://cosmicchaos.omgdota.com/`：
   - 把仓库根目录的 `CNAME.example` 重命名为 `CNAME`（内容已是 `cosmicchaos.omgdota.com`）；
   - 在 DNS 服务商添加 `cosmicchaos` 的 CNAME 记录，目标与现有 `www` 记录相同（当前 DNS 显示为 `micateamdota2.github.io`，以 GitHub Pages 设置页为准）；
   - 在仓库 Pages 设置中确认自定义域名为 `cosmicchaos.omgdota.com`，并开启 Enforce HTTPS。
5. 或者先不绑子域名，直接使用 GitHub Pages 默认地址（通常是 `https://micadota2.github.io/cosmicchaos/`，以 Pages 设置页为准）。
6. 主站 `homepage` 只加一个外链即可，不需要复制任何攻略文件。导航/页脚补丁在工作区 `homepage-integration/`。

## 关于 `https://www.omgdota.com/cosmicchaos`（组织级域名继承）

GitHub 官方文档规定：如果自定义域名是绑定在**用户站或组织站**（`<owner>.github.io` / 组织级 Pages 设置）上的，那么同一账号/组织下、没有单独配置自定义域名的项目站，会自动继承该域名，访问格式为 `https://<自定义域名>/<仓库名>/`。

因此，如果 `MicaDota2` 的组织级 Pages 自定义域名确实配置为 `omgdota.com`，那么：

- `homepage` 因为自己有 `CNAME`（`omgdota.com`），继续占用根域名 `/`；
- `cosmicchaos` 不配置自己的自定义域名，理论上会自动出现在 `https://omgdota.com/cosmicchaos/`（`www` 会跳转到主域名）。

但当前实测（仓库已部署到 `https://micadota2.github.io/cosmicchaos/`）访问 `https://www.omgdota.com/cosmicchaos/` 会 301 到 `https://omgdota.com/cosmicchaos/`，再返回首页站的自定义 404 页面（`页面不存在 | 云母刀刀社`），说明请求目前仍落在 `homepage` 站点，而不是 `cosmicchaos` 项目站。GitHub Pages 是纯静态托管，没有“按路径把另一个仓库代理进来”的 URL 例外/重写规则；`homepage` 的 404 只能人工跳转或改由反向代理处理。

请核对：
1. 组织级绑定的到底是 `omgdota.com` 还是 `www.omgdota.com`；`homepage` 的 `CNAME` 现在是 apex `omgdota.com`，会自动把 `www` 301 到 apex。两处 canonical 域名要统一，避免和组织级域名冲突。
2. 官方要求组织站的 CNAME 目标指向当前 `<organization>.github.io`（`micadota2.github.io`），现有 `www` CNAME 指向的是旧名 `micateamdota2.github.io`。
3. `cosmicchaos` 的 Pages 设置不要填自定义域名，不要放 CNAME；改完设置后重新触发一次 Pages 构建。

如果组织级继承最终不可用，则保持完全独立仓库的备选是：

- 独立子域名：`https://cosmicchaos.omgdota.com/`（推荐备选）
- 或 GitHub Pages 默认地址：`https://micadota2.github.io/cosmicchaos/`

## 部署前检查

- 新仓库根目录必须直接有 `index.html`，不要多套一层 `midway-codex/`。
- 保留 `.nojekyll`，否则 GitHub Pages 的 Jekyll 可能忽略 `_manifest.json` 等下划线文件。
- 新仓库不要放指向 `omgdota.com` 或 `www.omgdota.com` 的 CNAME，避免和主站冲突。
- 攻略站所有内部链接都是相对路径，JSON/CSV 数据链接也是相对路径。
- 首页大炮 DPS 计算器把数据内嵌在 `assets/attack-dps.js`，不依赖 `fetch()`，在 GitHub Pages 上直接可用。

## 不需要构建

无需 npm、Python 或任何构建命令，直接上传静态文件即可。
